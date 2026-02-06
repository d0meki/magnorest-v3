import jsPDF from "jspdf";
import { ResponseComidaPersonal } from "@/interfaces/dataPersonal.interface";
import moment from "moment";

export default function downloadPDFPersonal(
  data: ResponseComidaPersonal
): void {
  const ventas = data.ventas;
  const detalles = data.venta_detalle;

  // Calcular altura dinámica basada en el número de items
  let largoFactura = 120; // Base height
  if (detalles) {
    largoFactura += detalles.length * 6; // Add space per item
  }
  largoFactura += 20; // Extra space for footer

  // Crear PDF con papel de 80mm de ancho
  const pdf = new jsPDF("p", "mm", [largoFactura, 80]);
  const width = pdf.internal.pageSize.getWidth();
  const centerX = width / 2;
  const leftMargin = 2;
  let salto = 5;

  // Fecha
  const fechaVenta = moment(ventas.fecha_venta).format("DD/MM/YYYY");
  const horaVenta = ventas.hora_venta
    ? moment(ventas.hora_venta, "HH:mm:ss").format("HH:mm")
    : moment().format("HH:mm");
  const fecha = `${fechaVenta} ${horaVenta}`;

  // --- TÍTULO PRINCIPAL ---
  pdf.setFontSize(11);
  pdf.setFont("helvetica", "bold");
  pdf.text("COMIDA PARA PERSONAL", centerX, salto, { align: "center" });
  salto += 6;

  // Separador
  pdf.setFontSize(8);
  pdf.setFont("courier", "normal");
  pdf.text("=".repeat(48), centerX, salto, { align: "center" });
  salto += 5;

  // --- INFORMACIÓN DE ORDEN ---
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("Sucursal:", leftMargin, salto);
  pdf.setFont("helvetica", "normal");
  pdf.text(ventas.sucursal, leftMargin + 20, salto);
  salto += 4;

  pdf.setFont("helvetica", "bold");
  pdf.text("Recoge:", leftMargin, salto);
  pdf.setFont("helvetica", "normal");
  pdf.text(ventas.nombre, leftMargin + 16, salto);
  salto += 4;

  pdf.setFont("helvetica", "bold");
  pdf.text("Fecha:", leftMargin, salto);
  pdf.setFont("helvetica", "normal");
  pdf.text(fecha, leftMargin + 14, salto);
  salto += 5;

  // Separador
  pdf.setFontSize(8);
  pdf.setFont("courier", "normal");
  pdf.text("=".repeat(48), centerX, salto, { align: "center" });
  salto += 5;

  // --- ENCABEZADO DE TABLA ---
  pdf.setFontSize(8);
  pdf.setFont("helvetica", "bold");
  pdf.text("Cant", leftMargin, salto);
  pdf.text("Concepto", leftMargin + 10, salto);
  pdf.text("P. Unit", width - 28, salto);
  pdf.text("Total", width - 2, salto, { align: "right" });
  salto += 4;

  // Línea separadora
  pdf.setFont("courier", "normal");
  pdf.text("-".repeat(48), centerX, salto, { align: "center" });
  salto += 4;

  // --- DETALLE DE ITEMS ---
  pdf.setFont("helvetica", "normal");
  if (detalles && detalles.length > 0) {
    detalles.forEach((element) => {
      const _cantidad = parseFloat(element.cantidad).toFixed(2);
      const _precio = parseFloat(element.precio).toFixed(2);
      const _subtotal = parseFloat(element.subtotal).toFixed(2);

      pdf.text(_cantidad, leftMargin, salto);

      // Nombre del plato (puede ocupar múltiples líneas si es muy largo)
      const nombrePlato = element.nombre;
      const splitNombre = pdf.splitTextToSize(nombrePlato, 35);
      pdf.text(splitNombre, leftMargin + 10, salto);

      pdf.text(_precio, width - 28, salto);
      pdf.text(_subtotal, width - 2, salto, { align: "right" });

      salto += splitNombre.length * 3 + 1;
    });
  }

  salto += 2;

  // Separador
  pdf.setFont("courier", "normal");
  pdf.text("=".repeat(48), centerX, salto, { align: "center" });
  salto += 5;

  // --- TOTAL ---
  pdf.setFontSize(10);
  pdf.setFont("helvetica", "bold");
  pdf.text("TOTAL Bs", leftMargin, salto);
  const total = parseFloat(ventas.total_venta).toFixed(2);
  pdf.text(total, width - 2, salto, { align: "right" });
  salto += 8;

  // Separador
  pdf.setFontSize(8);
  pdf.setFont("courier", "normal");
  pdf.text("=".repeat(48), centerX, salto, { align: "center" });
  salto += 6;

  // --- FIRMA ---
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("FIRMA", centerX, salto, { align: "center" });
  salto += 10;

  pdf.setFont("courier", "normal");
  pdf.text("_".repeat(30), centerX, salto, { align: "center" });

  // Mostrar PDF
  const string = pdf.output("datauristring");
  const embed =
    "<embed width='100%' height='100%' src='" + string + "'></embed>";
  const x = window.open();
  if (x) {
    x.document.open();
    x.document.write(embed);
    x.document.close();
  }
}
