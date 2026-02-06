import jsPDF from "jspdf";

export default function CierreTurnoPDF(datos, datos_extra, sale_tax) {
  let pdf = new jsPDF("p", "mm", [350, 100]);
  pdf.addFont("Roboto-Medium.ttf", "helvetica", "bold", 1000);
  console.log("datos:", datos);
  console.log("datos extra:", datos_extra);
  let t_promedio = datos.tp;
  pdf.setFontSize(12);
  pdf.text("REPORTE CIERRE", 2, 4);
  pdf.text("TT: " + datos.tt + "     TP: " + t_promedio.toFixed(2), 2, 10);
  pdf.text("Fecha: " + datos_extra.fecha, 2, 16);
  pdf.text(
    "Hr. Inicio: " +
      datos_extra.hora_inicio +
      " Hr. Cierre: " +
      datos_extra.hora_fin,
    2,
    22
  );
  pdf.text("Usuario: " + datos_extra.usuario, 2, 28);
  pdf.text("Sucursal: " + datos_extra.nombre_sucursal, 2, 34);
  pdf.text("Turno: " + datos_extra.turno, 2, 40);

  pdf.setFontSize(12);
  pdf.text("Cant", 2, 45);
  pdf.text("Descripcion", 18, 45);
  pdf.text("Total", 80, 45);
  let salto = 50;
  var total_fiscal = 0;
  datos.ventas_x_plato.forEach((element) => {
    let _cantidad = parseFloat(element.cantidad).toFixed(2);
    let _subtotal = parseFloat(element.subtotal).toFixed(2);
    total_fiscal = total_fiscal + parseFloat(element.subtotal);
    pdf.text(_cantidad.toString(), 2, salto);
    pdf.text(element.nombre.toString(), 18, salto);
    pdf.text(_subtotal.toString(), 80, salto);
    salto += 4;
  });

  salto += 2;
  pdf.text("Total: ", 2, salto);
  pdf.text(parseFloat(total_fiscal).toFixed(2), 80, salto);

  pdf.setFontSize(12);
  salto += 10;
  pdf.text("Cant", 2, salto);
  pdf.text("Descripcion", 18, salto);
  pdf.text("Total", 60, salto);
  salto += 6;

  var total_fiscal_tax = 0;
  datos.ventas_x_categoria.forEach((element) => {
    let _cantidad = parseFloat(element.cantidad).toFixed(2);
    let _subtotal = parseFloat(element.subtotal).toFixed(2);
    total_fiscal_tax += parseFloat(element.subtotal);
    pdf.text(_cantidad.toString(), 2, salto);
    pdf.text(element.nombre.toString(), 18, salto);
    pdf.text(_subtotal.toString(), 60, salto);
    salto += 4;
  });
  salto += 2;
  pdf.text("Total: ", 2, salto);
  pdf.text(parseFloat(total_fiscal_tax).toFixed(2), 80, salto);

  pdf.setFontSize(12);
  salto += 10;

  pdf.text("Ventas Anuladas", 2, salto);
  salto += 6;
  pdf.text("Cant", 2, salto);
  pdf.text("Descripcion", 18, salto);
  pdf.text("Total", 60, salto);
  salto += 6;
  var total_anulado = 0;
  datos.ventas_anuladas.forEach((element) => {
    let _cantidad = parseFloat(element.cantidad).toFixed(2);
    let _subtotal = parseFloat(element.subtotal).toFixed(2);
    total_anulado += parseFloat(element.subtotal);
    pdf.text(_cantidad.toString(), 2, salto);
    pdf.text(element.nombre.toString(), 18, salto);
    pdf.text(_subtotal.toString(), 60, salto);
    salto += 4;
  });

  salto += 2;
  pdf.text("Total: ", 2, salto);
  pdf.text(parseFloat(total_anulado).toFixed(2), 60, salto);

  pdf.setFontSize(12);
  salto += 10;
  pdf.text("Comida de Personal", 2, salto);
  salto += 6;
  pdf.text("Cant", 2, salto);
  pdf.text("Descripcion", 18, salto);
  pdf.text("Total", 60, salto);
  salto += 6;
  var total_comida_personal = 0;
  datos.comida_personal.forEach((element) => {
    let _cantidad = parseFloat(element.cantidad).toFixed(2);
    let _subtotal = parseFloat(element.subtotal).toFixed(2);
    total_comida_personal += parseFloat(element.subtotal);
    pdf.text(_cantidad.toString(), 2, salto);
    pdf.text(element.nombre.toString(), 18, salto);
    pdf.text(_subtotal.toString(), 60, salto);
    salto += 4;
  });

  salto += 4;
  pdf.text("Total: ", 2, salto);
  pdf.text(parseFloat(total_comida_personal).toFixed(2), 60, salto);
  salto += 10;
  pdf.text(
    "Efectivo: " + parseFloat(datos.ventas_efectivo).toFixed(2),
    2,
    salto
  );
  salto += 5;
  pdf.text(
    "QR + Linkser: " + parseFloat(datos.ventas_tarjeta).toFixed(2),
    2,
    salto
  );
  salto += 5;
  pdf.text(
    "Pedidos Ya Prepago: " +
      parseFloat(datos.ventas_pedidos_ya_prepago).toFixed(2),
    2,
    salto
  );
  salto += 5;
  pdf.text("Yango: " + parseFloat(datos.ventas_yango).toFixed(2), 2, salto);
  let ventas_totales =
    parseFloat(datos.ventas_efectivo) +
    parseFloat(datos.ventas_pedidos_ya_prepago) +
    parseFloat(datos.ventas_tarjeta) +
    parseFloat(datos.ventas_yango);
  let diferencia = ventas_totales - total_fiscal_tax;
  salto += 5;
  pdf.text("Diferencia: " + parseFloat(diferencia).toFixed(2), 2, salto);
  var string = pdf.output("datauristring");
  var embed = "<embed width='100%' height='100%' src='" + string + "'><embed/>";
  var x = window.open();
  x.document.open();
  x.document.write(embed);
  x.document.close();
}
