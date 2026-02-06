import jsPDF from "jspdf";
import { CierreVentas } from "@/interfaces/cierreVentas.interface";

export const generateCierreTurnoPDF = (
  data: CierreVentas,
  usuario: string,
  sucursal: string,
) => {
  // Calcular altura dinámica
  let calculatedHeight = 60; // Base header
  const lineHeight = 4;
  const sectionHeaderHeight = 12;
  const footerHeight = 40;

  if (data.ventas_x_plato)
    calculatedHeight +=
      sectionHeaderHeight + data.ventas_x_plato.length * lineHeight + 6;
  if (data.ventas_x_categoria)
    calculatedHeight +=
      sectionHeaderHeight + data.ventas_x_categoria.length * lineHeight + 6;
  if (data.ventas_anuladas && data.ventas_anuladas.length > 0)
    calculatedHeight +=
      sectionHeaderHeight + data.ventas_anuladas.length * lineHeight + 6;
  if (data.comida_personal && data.comida_personal.length > 0)
    calculatedHeight +=
      sectionHeaderHeight + data.comida_personal.length * lineHeight + 6;

  calculatedHeight += footerHeight;

  // Configuración para papel de 80mm.
  const doc = new jsPDF({
    orientation: "p",
    unit: "mm",
    format: [80, calculatedHeight],
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);

  let y = 5;
  const marginLeft = 2;
  const colDescripcion = 15;
  const colTotal = 75; // Alineado a la derecha

  // Cabecera
  doc.text("REPORTE CIERRE", marginLeft, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    `TT: ${data.tt}     TP: ${data.tp?.toFixed(2) || "0.00"}`,
    marginLeft,
    y,
  );
  y += 5;
  doc.text(`Fecha: ${data.fecha}`, marginLeft, y);
  y += 5;
  doc.text(
    `Hr. Inicio: ${data.hora_inicio}  Hr. Cierre: ${data.hora_fin}`,
    marginLeft,
    y,
  );
  y += 5;
  doc.text(`Usuario: ${usuario}`, marginLeft, y);
  y += 5;
  doc.text(`Sucursal: ${sucursal}`, marginLeft, y);
  y += 5;
  doc.text(`Turno: ${data.turno}`, marginLeft, y);
  y += 5;

  const addSeparator = () => {
    doc.line(marginLeft, y, 78, y);
    y += 4;
  };

  addSeparator();

  // Ventas por Plato
  doc.setFont("helvetica", "bold");
  doc.text("Cant", marginLeft, y);
  doc.text("Descripcion", colDescripcion, y);
  // doc.text("Total", colTotal, y, { align: "right" });
  y += 5;
  doc.setFont("helvetica", "normal");

  let total_fiscal = 0;
  if (data.ventas_x_plato) {
    data.ventas_x_plato.forEach((element) => {
      const cantidad = parseFloat(element.cantidad).toFixed(2);
      const subtotal = parseFloat(element.subtotal);
      // const subtotalStr = subtotal.toFixed(2);
      total_fiscal += subtotal;

      doc.text(cantidad, marginLeft, y);

      // Truncar descripción si es muy larga
      const desc =
        element.nombre.length > 25
          ? element.nombre.substring(0, 25) + "..."
          : element.nombre;
      doc.text(desc, colDescripcion, y);

      // doc.text(subtotalStr, colTotal, y, { align: "right" });
      y += 4;
    });
  }

  // y += 2;
  // doc.setFont("helvetica", "bold");
  // doc.text("Total:", marginLeft, y);
  // doc.text(total_fiscal.toFixed(2), colTotal, y, { align: "right" });
  // y += 6;

  // Ventas por Categoría
  addSeparator();
  doc.setFont("helvetica", "bold");
  doc.text("Ventas por Categoria", marginLeft, y);
  y += 5;
  doc.text("Cant", marginLeft, y);
  doc.text("Descripcion", colDescripcion, y);
  // doc.text("Total", colTotal, y, { align: "right" });
  y += 5;
  doc.setFont("helvetica", "normal");

  let total_fiscal_tax = 0;
  if (data.ventas_x_categoria) {
    data.ventas_x_categoria.forEach((element) => {
      const cantidad = parseFloat(element.cantidad).toFixed(2);
      const subtotal = parseFloat(element.subtotal);
      // const subtotalStr = subtotal.toFixed(2);

      // El legacy code usaba total_fiscal_tax para la diferencia, y lo sumaba de ventas_x_categoria.
      // Aseguramos que sea consistente.
      total_fiscal_tax += subtotal;

      doc.text(cantidad, marginLeft, y);
      doc.text(element.nombre, colDescripcion, y);
      // doc.text(subtotalStr, colTotal, y, { align: "right" });
      y += 4;
    });
  }
  y += 2;
  /*  doc.setFont("helvetica", "bold");
  doc.text("Total:", marginLeft, y);
  doc.text(total_fiscal_tax.toFixed(2), colTotal, y, { align: "right" });
  y += 6;
 */
  // Ventas Anuladas
  if (data.ventas_anuladas && data.ventas_anuladas.length > 0) {
    addSeparator();
    doc.text("Ventas Anuladas", marginLeft, y);
    y += 5;
    doc.text("Cant", marginLeft, y);
    doc.text("Descripcion", colDescripcion, y);
    doc.text("Total", colTotal, y, { align: "right" });
    y += 5;
    doc.setFont("helvetica", "normal");

    let total_anulado = 0;
    data.ventas_anuladas.forEach((element) => {
      const cantidad = parseFloat(element.cantidad).toFixed(2);
      const subtotal = parseFloat(element.subtotal);
      total_anulado += subtotal;

      doc.text(cantidad, marginLeft, y);
      doc.text(element.nombre, colDescripcion, y);
      doc.text(subtotal.toFixed(2), colTotal, y, { align: "right" });
      y += 4;
    });
    y += 2;
    doc.setFont("helvetica", "bold");
    doc.text("Total:", marginLeft, y);
    doc.text(total_anulado.toFixed(2), colTotal, y, { align: "right" });
    y += 6;
  }

  // Comida Personal
  if (data.comida_personal && data.comida_personal.length > 0) {
    addSeparator();
    doc.setFont("helvetica", "bold");
    doc.text("Comida de Personal", marginLeft, y);
    y += 5;
    doc.text("Cant", marginLeft, y);
    doc.text("Descripcion", colDescripcion, y);
    doc.text("Total", colTotal, y, { align: "right" });
    y += 5;
    doc.setFont("helvetica", "normal");

    let total_comida_personal = 0;
    data.comida_personal.forEach((element) => {
      const cantidad = parseFloat(element.cantidad).toFixed(2);
      const subtotal = parseFloat(element.subtotal);
      total_comida_personal += subtotal;

      doc.text(cantidad, marginLeft, y);
      doc.text(element.nombre, colDescripcion, y);
      doc.text(subtotal.toFixed(2), colTotal, y, { align: "right" });
      y += 4;
    });
    y += 2;
    doc.setFont("helvetica", "bold");
    doc.text("Total:", marginLeft, y);
    doc.text(total_comida_personal.toFixed(2), colTotal, y, { align: "right" });
    y += 6;
  }

  // addSeparator();

  // // Totales Finales
  // const cierreCaja = data.cierre_caja || {
  //   efectivo: 0,
  //   linkser: 0,
  //   pedidosya: 0,
  //   prepago: 0,
  //   yango: 0,
  // };
  // const efectivo = cierreCaja.efectivo || 0;
  // const qr_linkser = cierreCaja.linkser || 0;
  // const pedidos_ya_prepago = cierreCaja.prepago || 0;
  // const yango = cierreCaja.yango || 0;

  // doc.text(`Efectivo: ${efectivo}`, marginLeft, y);
  // y += 5;
  // doc.text(`QR + Linkser: ${qr_linkser}`, marginLeft, y);
  // y += 5;
  // doc.text(`Pedidos Ya Prepago: ${pedidos_ya_prepago}`, marginLeft, y);
  // y += 5;
  // doc.text(`Yango: ${yango}`, marginLeft, y);
  // y += 5;

  // // Calculo consistente con el legacy: ventas totales (suma de metodos de pago) - total ventas por categoria (que se asume es la fiscal)

  // const ventas_totales =
  //   Number(efectivo) +
  //   Number(pedidos_ya_prepago) +
  //   Number(qr_linkser) +
  //   Number(yango);

  // const diferencia = ventas_totales - total_fiscal_tax;

  // doc.setFont("helvetica", "bold");
  // doc.text(`Diferencia: ${diferencia}`, marginLeft, y);

  // Output en nueva ventana
  const string = doc.output("datauristring");
  const embed = `<embed width='100%' height='100%' src='${string}'/>`;
  const x = window.open();
  if (x) {
    x.document.open();
    x.document.write(embed);
    x.document.close();
  }
};
