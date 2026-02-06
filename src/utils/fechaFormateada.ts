export const fechaActualFormateada = (): string => {
  const fecha = new Date();

  const formatterFecha = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formatterHora = new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  let fechaTexto = formatterFecha.format(fecha);
  let horaTexto = formatterHora.format(fecha);

  // Capitalizar día y mes
  fechaTexto = fechaTexto.charAt(0).toUpperCase() + fechaTexto.slice(1);

  // Normalizar AM / PM
  horaTexto = horaTexto.replace("a. m.", "AM").replace("p. m.", "PM");

  // Ajustar "de" → "del"
  fechaTexto = fechaTexto.replace(" de ", " de ").replace(/(\d{4})$/, "del $1");

  return `${fechaTexto} ${horaTexto}`;
};
