import jsPDF from "jspdf";
import html2canvas from "html2canvas";

let fecha_actual = new Date().toLocaleDateString();
let hora_actual = new Date().toLocaleTimeString();

export default function downloadValePDFP(datos) {
  console.log("datos: ", datos);
  var content_qr = document.getElementById("content_qr");

  html2canvas(content_qr).then(function (canvas) {
    var pdf = new jsPDF();

    // pdf.addFont("Roboto-Medium.ttf", "helvetica", "bold", 1000);

    let fecha = "";
    if (datos.fecha == null) {
      fecha = fecha_actual + " " + hora_actual;
    } else {
      fecha = datos.fecha;
    }

    pdf.setFontSize(10);
    pdf.text("Vale", 40, 4, "center");
    pdf.text("Orden : " + datos.orden, 2, 8);
    pdf.text("Sucursal : " + datos.local, 2, 12);
    pdf.text("Cliente : " + datos.cliente, 2, 16);
    pdf.text("CI : " + datos.nit_ci, 2, 20);
    pdf.text("Fecha : " + fecha, 2, 24);

    // pdf.addFont("Roboto-Medium.ttf", "helvetica", "bold", 1000);

    let salto = 30;
    pdf.text("Total Bs", 2, salto);
    let total = parseFloat(datos.total_venta).toFixed(2);
    pdf.text(total.toString(), 55, salto);
    salto += 10;

    pdf.text(
      "-----------------------------------------------------------------------------------------------",
      5,
      salto,
      "center"
    );
    salto += 4;
    pdf.text("Firma", 35, salto, "center");
    var string = pdf.output("datauristring");
    var embed =
      "<embed width='100%' height='100%' src='" + string + "'><embed/>";
    var x = window.open();
    x.document.open();
    x.document.write(embed);
    x.document.close();
  });
}




