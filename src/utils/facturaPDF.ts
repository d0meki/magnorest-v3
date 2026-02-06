import jsPDF from "jspdf";
import QRCode from "qrcode";
import moment from "moment";
import NumeroaLetras from "./NumeroaLetras";
import { ResponseFactura } from "@/interfaces/responseFactura";

const datos_empresa = {
  nombre: "DONESCO S.R.L.",
  celular: "78555410",
  nit: "166172023",
};

export default async function downloadPDF(
  data: ResponseFactura
): Promise<void> {
  const ventas = data.ventas;
  const detalles = data.venta_detalle;
  const leyenda = data.leyenda;
  const drawSeparator = () => {
    pdf.setFontSize(9);
    pdf.setFont("courier", "normal"); // fuente monoespaciada

    pdf.text("=".repeat(48), centerX, salto, { align: "center" });
    salto += 4;
  };
  // Fecha y hora
  const fechaVenta = moment(ventas.fecha_venta).format("DD/MM/YYYY");
  const horaVenta = ventas.hora_venta
    ? moment(ventas.hora_venta, "HH:mm:ss").format("HH:mm")
    : moment().format("HH:mm");

  // Calcular largo de factura dinámicamente
  let largoFactura = 210;
  largoFactura += detalles.length * 15; // Más espacio por item

  detalles.forEach((d) => {
    if (d.nombre.length > 50) largoFactura += 5;
  });

  largoFactura += 60; // Espacio para QR y pie

  const pdf = new jsPDF("p", "mm", [largoFactura, 80]);
  const width = pdf.internal.pageSize.getWidth();
  let salto = 5;
  const centerX = width / 2;
  const leftMargin = 2;

  // --- CABECERA ---
  pdf.setFontSize(10);
  pdf.setFont("helvetica", "bold");
  pdf.text("FACTURA", centerX, salto, { align: "center" });
  salto += 4;

  pdf.setFontSize(8);
  pdf.setFont("helvetica", "normal");
  pdf.text("CON DERECHO A CRÉDITO FISCAL", centerX, salto, { align: "center" });
  salto += 4;

  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text(datos_empresa.nombre, centerX, salto, { align: "center" });
  salto += 4;

  pdf.setFont("helvetica", "normal");
  pdf.text(ventas.sucursal_nombre, centerX, salto, { align: "center" });
  salto += 4;
  pdf.text(`No. Punto de Venta ${ventas.codigo_fiscal}`, centerX, salto, {
    align: "center",
  });
  salto += 4;
  pdf.text(ventas.direccion, centerX, salto, { align: "center" });
  salto += 4;
  pdf.text(`Tel: ${datos_empresa.celular}`, centerX, salto, {
    align: "center",
  });
  salto += 4;
  pdf.text("Santa Cruz de la Sierra", centerX, salto, { align: "center" });
  salto += 5;

  // Separador
  pdf.setFontSize(8);
  drawSeparator();

  // --- NIT Y FACTURA ---
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("NIT", centerX, salto, { align: "center" });
  salto += 4;
  pdf.text(datos_empresa.nit, centerX, salto, { align: "center" });
  salto += 5;

  pdf.setFont("helvetica", "normal");
  pdf.text("FACTURA N°", centerX, salto, { align: "center" });
  salto += 4;

  pdf.setFontSize(12);
  pdf.setFont("helvetica", "bold");
  pdf.text(`${ventas.numero_factura}`, centerX, salto, { align: "center" });
  salto += 6;

  // --- CÓDIGO DE AUTORIZACIÓN ---
  pdf.setFontSize(8);
  pdf.setFont("helvetica", "bold");
  pdf.text("COD. AUTORIZACIÓN", centerX, salto, { align: "center" });
  salto += 4;

  pdf.setFont("helvetica", "normal");
  const cuf = ventas.cuf || "";
  // Dividir CUF en líneas de aproximadamente 40 caracteres para mejor legibilidad
  const cufLines: string[] = [];
  const charsPerLine = 40;
  for (let i = 0; i < cuf.length; i += charsPerLine) {
    cufLines.push(cuf.substring(i, i + charsPerLine));
  }

  cufLines.forEach((line) => {
    pdf.text(line, centerX, salto, { align: "center" });
    salto += 3;
  });
  salto += 2;

  // Separador
  drawSeparator();

  // --- DATOS CLIENTE ---
  pdf.setFontSize(8);
  pdf.setFont("helvetica", "bold");
  pdf.text("NOMBRE/RAZÓN SOCIAL:", leftMargin, salto);
  salto += 3;

  pdf.setFont("helvetica", "normal");
  const splitNombre = pdf.splitTextToSize(ventas.nombre, width - 4);
  pdf.text(splitNombre, leftMargin, salto);
  salto += splitNombre.length * 3 + 1;

  pdf.setFont("helvetica", "bold");
  pdf.text("NIT/CI/CEX:", leftMargin, salto);
  pdf.setFont("helvetica", "normal");
  pdf.text(
    `${ventas.ci_nit}${ventas.complemento ? " - " + ventas.complemento : ""}`,
    leftMargin + 20,
    salto
  );
  salto += 3;

  pdf.setFont("helvetica", "bold");
  pdf.text("COD. CLIENTE:", leftMargin, salto);
  pdf.setFont("helvetica", "normal");
  pdf.text(`${ventas.idcliente}`, leftMargin + 20, salto);
  salto += 3;

  pdf.setFont("helvetica", "bold");
  pdf.text("FECHA DE EMISIÓN:", leftMargin, salto);
  pdf.setFont("helvetica", "normal");
  pdf.text(`${fechaVenta} ${horaVenta}`, leftMargin + 28, salto);
  salto += 4;

  // Separador
  drawSeparator();
  salto += 5;

  // --- DETALLE ---
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  pdf.text("DETALLE", centerX, salto, { align: "center" });
  salto += 5;

  pdf.setFontSize(7);
  pdf.setFont("helvetica", "normal");

  detalles.forEach((item) => {
    // Código y nombre del plato
    const nombrePlato = `${item.plato_id} - ${item.nombre}`;
    const splitItem = pdf.splitTextToSize(nombrePlato, width - 4);
    pdf.setFont("helvetica", "bold");
    pdf.text(splitItem, leftMargin, salto);
    salto += splitItem.length * 3;

    // Unidad de medida
    pdf.setFont("helvetica", "normal");
    pdf.text("Unidad de Medida: Unidad (Servicios)", leftMargin, salto);
    salto += 3;

    // Cálculo: cantidad X precio - descuento
    const cantidad = parseFloat(item.cantidad);
    const precio = parseFloat(item.precio);
    const desc = parseFloat(item.descuento);

    const lineaMath = `${cantidad.toFixed(2)} X ${precio.toFixed(
      2
    )} - ${desc.toFixed(2)}`;
    pdf.text(lineaMath, leftMargin, salto);

    // Subtotal alineado a la derecha
    const subTotalItem = cantidad * precio - desc;
    const subTotalStr = subTotalItem.toFixed(2);
    pdf.text(subTotalStr, width - 2, salto, { align: "right" });
    salto += 5;
  });

  // Separador
  drawSeparator();

  // --- TOTALES ---
  const totalVenta = parseFloat(ventas.total_venta);
  const totalDesc = parseFloat(ventas.total_descuento);
  const totalFinal = totalVenta - totalDesc;
  const giftCard = 0;
  const montoPagar = totalFinal;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);

  // Subtotal
  pdf.text("SUBTOTAL Bs", leftMargin, salto);
  pdf.text(totalVenta.toFixed(2), width - 2, salto, { align: "right" });
  salto += 3;

  // Descuento
  pdf.text("DESCUENTO Bs", leftMargin, salto);
  pdf.text(totalDesc.toFixed(2), width - 2, salto, { align: "right" });
  salto += 3;

  // Total
  pdf.text("TOTAL Bs", leftMargin, salto);
  pdf.text(totalFinal.toFixed(2), width - 2, salto, { align: "right" });
  salto += 3;

  // Gift Card
  pdf.setFont("helvetica", "normal");
  pdf.text("MONTO GIFT CARD Bs", leftMargin, salto);
  pdf.text(giftCard.toFixed(2), width - 2, salto, { align: "right" });
  salto += 3;

  // Monto a Pagar
  pdf.setFont("helvetica", "bold");
  pdf.text("MONTO A PAGAR Bs", leftMargin, salto);
  pdf.text(montoPagar.toFixed(2), width - 2, salto, { align: "right" });
  salto += 3;

  // Importe Base Crédito Fiscal
  pdf.text("IMPORTE BASE CREDITO FISCAL Bs", leftMargin, salto);
  pdf.text(montoPagar.toFixed(2), width - 2, salto, { align: "right" });
  salto += 5;

  // --- LITERAL ---
  pdf.setFontSize(7);
  pdf.setFont("helvetica", "normal");
  const literal = NumeroaLetras(montoPagar, {
    plural: "Bolivianos",
    singular: "Boliviano",
    centPlural: "centavos",
    centSingular: "centavo",
  });

  const splitLiteral = pdf.splitTextToSize(`Son: ${literal}`, width - 4);
  pdf.text(splitLiteral, leftMargin, salto);
  salto += splitLiteral.length * 3 + 2;

  // Separador
  pdf.setFontSize(8);
  pdf.text("=".repeat(48), centerX, salto, { align: "center" });
  salto += 4;

  // --- LEYENDAS Y PIE ---
  pdf.setFontSize(6);
  const leyendaFija = [
    '"ESTA FACTURA CONTRIBUYE AL DESARROLLO DEL PAIS.',
    "EL USO ILICITO DE ESTA SERA SANCIONADO PENALMENTE",
    'DE ACUERDO A LEY"',
  ];
  leyendaFija.forEach((l) => {
    pdf.text(l, centerX, salto, { align: "center" });
    salto += 2.5;
  });
  salto += 2;

  // Ley 453
  pdf.text(
    "Ley N° 453: La interrupción del servicio debe comunicarse con anterioridad",
    centerX,
    salto,
    { align: "center" }
  );
  salto += 2.5;
  pdf.text(
    "a las Autoridades que correspondan y a los usuarios afectados.",
    centerX,
    salto,
    { align: "center" }
  );
  salto += 3;

  // Leyenda dinámica
  if (leyenda && leyenda.descripcion_leyenda) {
    const splitLeyenda = pdf.splitTextToSize(
      leyenda.descripcion_leyenda,
      width - 6
    );
    pdf.text(splitLeyenda, centerX, salto, { align: "center" });
    salto += splitLeyenda.length * 2.5 + 2;
  }

  // Texto final (online/offline)
  const esOffline = ventas.evento_significativo_id != null;
  const txtFinal = esOffline
    ? [
        '"Este documento es la Representación Gráfica de un',
        "Documento Fiscal Digital emitido fuera de linea, verifique su",
        "envio con su proveedor o en la pagina web",
        'www.impuestos.gob.bo"',
      ]
    : [
        '"Este documento es la Representación Gráfica de un',
        "Documento Fiscal Digital emitido en una modalidad de",
        'facturación en línea"',
      ];

  txtFinal.forEach((t) => {
    pdf.text(t, centerX, salto, { align: "center" });
    salto += 2.5;
  });
  salto += 5;

  // --- QR ---
  try {
    if (ventas.qr) {
      const qrDataUrl = await QRCode.toDataURL(ventas.qr, {
        errorCorrectionLevel: "L",
      });
      const imgSize = 40; // Tamaño aumentado para coincidir con SIAT
      const xQR = (width - imgSize) / 2;
      pdf.addImage(qrDataUrl, "PNG", xQR, salto, imgSize, imgSize);
      salto += imgSize + 5;
    }
  } catch (err) {
    console.error("Error generando QR", err);
    pdf.text("[Error generando QR]", centerX, salto, { align: "center" });
    salto += 10;
  }

  // Número de visita (si sucursal 18)
  if (ventas.sucursal === 18 && ventas.contador_visitas) {
    pdf.setFontSize(8);
    pdf.text(`Numero de Visita: ${ventas.contador_visitas}`, centerX, salto, {
      align: "center",
    });
  }

  // Mostrar PDF
  const stringUri = pdf.output("datauristring");
  const embed = `<embed width='100%' height='100%' src='${stringUri}'></embed>`;
  const x = window.open();
  if (x) {
    x.document.open();
    x.document.write(embed);
    x.document.close();
  } else {
    console.error("No se pudo abrir la ventana del PDF. Bloqueador de popups?");
  }
}
