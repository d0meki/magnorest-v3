export const handleDecimalKey = (event: any) => {
  // Si se presiona el punto del teclado numérico (código 110) o el punto normal (código 190)
  if (event.key === "." || event.keyCode === 110 || event.keyCode === 190) {
    event.preventDefault();

    // Obtener el input actual
    const input = event.target;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const currentValue = input.value;

    // Si ya existe una coma, no agregar otra
    if (currentValue.includes(",")) {
      return;
    }

    // Insertar la coma en la posición del cursor
    const newValue =
      currentValue.substring(0, start) + "," + currentValue.substring(end);
    input.value = newValue;

    // Mover el cursor después de la coma
    input.setSelectionRange(start + 1, start + 1);

    // Disparar el evento input para que Vue detecte el cambio
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
};
