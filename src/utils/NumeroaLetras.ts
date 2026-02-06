interface CurrencyOptions {
  plural?: string;
  singular?: string;
  centPlural?: string;
  centSingular?: string;
}

function Unidades(num: number): string {
  switch (num) {
    case 1:
      return "UN";
    case 2:
      return "DOS";
    case 3:
      return "TRES";
    case 4:
      return "CUATRO";
    case 5:
      return "CINCO";
    case 6:
      return "SEIS";
    case 7:
      return "SIETE";
    case 8:
      return "OCHO";
    case 9:
      return "NUEVE";
  }
  return "";
}

function Decenas(num: number): string {
  const decena = Math.floor(num / 10);
  const unidad = num - decena * 10;
  switch (decena) {
    case 1:
      switch (unidad) {
        case 0:
          return "DIEZ";
        case 1:
          return "ONCE";
        case 2:
          return "DOCE";
        case 3:
          return "TRECE";
        case 4:
          return "CATORCE";
        case 5:
          return "QUINCE";
        default:
          return "DIECI" + Unidades(unidad);
      }
    case 2:
      switch (unidad) {
        case 0:
          return "VEINTE";
        default:
          return "VEINTI" + Unidades(unidad);
      }
    case 3:
      return DecenasY("TREINTA", unidad);
    case 4:
      return DecenasY("CUARENTA", unidad);
    case 5:
      return DecenasY("CINCUENTA", unidad);
    case 6:
      return DecenasY("SESENTA", unidad);
    case 7:
      return DecenasY("SETENTA", unidad);
    case 8:
      return DecenasY("OCHENTA", unidad);
    case 9:
      return DecenasY("NOVENTA", unidad);
    case 0:
      return Unidades(unidad);
  }
  return "";
}

function DecenasY(strSin: string, numUnidades: number): string {
  if (numUnidades > 0) return strSin + " Y " + Unidades(numUnidades);
  return strSin;
}

function Centenas(num: number): string {
  const centenas = Math.floor(num / 100);
  const decenas = num - centenas * 100;

  switch (centenas) {
    case 1:
      if (decenas > 0) return "CIENTO " + Decenas(decenas);
      return "CIEN";
    case 2:
      return "DOSCIENTOS " + Decenas(decenas);
    case 3:
      return "TRESCIENTOS " + Decenas(decenas);
    case 4:
      return "CUATROCIENTOS " + Decenas(decenas);
    case 5:
      return "QUINIENTOS " + Decenas(decenas);
    case 6:
      return "SEISCIENTOS " + Decenas(decenas);
    case 7:
      return "SETECIENTOS " + Decenas(decenas);
    case 8:
      return "OCHOCIENTOS " + Decenas(decenas);
    case 9:
      return "NOVECIENTOS " + Decenas(decenas);
  }

  return Decenas(decenas);
}

function Seccion(
  num: number,
  divisor: number,
  strSingular: string,
  strPlural: string
): string {
  const cientos = Math.floor(num / divisor);
  const resto = num - cientos * divisor;

  let letras = "";

  if (cientos > 0) {
    if (cientos > 1) letras = Centenas(cientos) + " " + strPlural;
    else letras = strSingular;
  }

  if (resto > 0) letras += "";

  return letras;
}

function Miles(num: number): string {
  const divisor = 1000;
  const cientos = Math.floor(num / divisor);
  const resto = num - cientos * divisor;

  const strMiles = Seccion(num, divisor, "UN MIL", "MIL");
  const strCentenas = Centenas(resto);

  if (strMiles === "") return strCentenas;

  return strMiles + " " + strCentenas;
}

function Millones(num: number): string {
  const divisor = 1000000;
  const cientos = Math.floor(num / divisor);
  const resto = num - cientos * divisor;

  const strMillones = Seccion(num, divisor, "UN MILLON DE", "MILLONES DE");
  const strMiles = Miles(resto);

  if (strMillones === "") return strMiles;

  return strMillones + " " + strMiles;
}

export default function NumeroALetras(
  num: number,
  currency: CurrencyOptions = {}
): string {
  const data = {
    numero: num,
    enteros: Math.floor(num),
    centavos: Math.round(num * 100) - Math.floor(num) * 100,
    letrasCentavos: "",
    letrasMonedaPlural: currency.plural || "BOLIVIANOS",
  };

  if (data.centavos > 0) {
    data.letrasCentavos =
      " " +
      (data.centavos === 1
        ? data.centavos + "/100 " + data.letrasMonedaPlural
        : data.centavos + "/100 " + data.letrasMonedaPlural); // Corrected logic from original code which seemed a bit redundant or specific
  } else {
    data.letrasCentavos = " 00/100 " + data.letrasMonedaPlural;
  }

  // Re-evaluating the centavos logic based on the original JS behavior
  // Original:
  // letrasCentavos initialized as " 00/100 "
  // IF centavos > 0:
  //    IF centavos == 1: returns val + "/100 " + currency.plural
  //    ELSE: returns " " + val + "/100 " ... wait the original code was weird.
  //    Original said: return ( " " + data.centavos + "/100 " ); WITHOUT currency plural in else?
  //    But then line 172 adds logic for currency plural.

  // Let's stick closer to a standard format commonly used in Bolivia/Invoice:
  // "XXX 00/100 BOLIVIANOS"

  // Refined Logic based on typical invoice requirements:
  // The 'currency.plural' is usually appended at the end of the whole string in the ELSE block of main return.

  let centavosStr = "";
  if (data.centavos === 0) {
    centavosStr = " 00/100";
  } else {
    centavosStr = ` ${data.centavos}/100`;
  }

  // The original code appended 'letrasMonedaPlural' inside the centavos part sometimes, or at the end.
  // Let's simplified: TEXTO + " " + CENTAVOS/100 + " " + MONEDA

  let letras = "";
  if (data.enteros === 0) {
    letras = "CERO";
  } else if (data.enteros === 1) {
    letras = Millones(data.enteros).trim();
    // Millones -> "UN MILLON DE" or Miles -> "UN MIL" or Centenas -> "UN" (Wait Unidades(1) is "UN")
    // Special case: if it returns "UN", we might want "UNO" or just "UN". In invoice context "UN BOLIVIANO" is correct.
  } else {
    letras = Millones(data.enteros);
  }

  // Cleaning up potential double spaces
  letras = letras.trim();

  // Final assembly
  // Format: "SON: VEINTE 50/100 BOLIVIANOS" (The 'SON:' is added in the PDF generator)
  // Here we return: "VEINTE 50/100 BOLIVIANOS"

  return `${letras}${centavosStr} ${data.letrasMonedaPlural}`;
}
