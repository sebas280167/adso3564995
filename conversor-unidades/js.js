const formulario = document.querySelector("form");
const campos = [...formulario.querySelectorAll("input")];
const unidades = [...formulario.querySelectorAll("select")];
const salida = formulario.querySelector("output");

function calcular() {
  const datos = campos.map(campo => campo.value.trim().replace(",", "."));
  if (datos.filter(dato => dato === "").length !== 1) {
    return "Ingresa exactamente dos valores y deja un campo vacío.";
  }
  const numeroDecimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  if (datos.some(dato => dato !== "" && !numeroDecimal.test(dato))) {
    return "Escribe solo números. Puedes usar coma o punto decimal.";
  }

  // Los factores convierten los datos a metros, metros por segundo y segundos.
  const valores = datos.map((dato, i) => Number(dato) * Number(unidades[i].value));
  if (!valores.every(Number.isFinite)) return "Los valores son demasiado grandes.";
  const [desplazamiento, velocidad, tiempo] = valores;
  if (tiempo < 0) return "El tiempo debe ser mayor o igual a cero.";
  const incognita = datos.indexOf("");
  let resultado;
  let formula;
  if (incognita === 0) {
    resultado = velocidad * tiempo;
    formula = "Δx = v × t";
  } else if (incognita === 1) {
    if (tiempo === 0) return "Con tiempo cero no se puede determinar la velocidad.";
    resultado = desplazamiento / tiempo;
    formula = "v = Δx ÷ t";
  } else {
    if (velocidad === 0) return "Con velocidad cero no se puede determinar el tiempo.";
    resultado = desplazamiento / velocidad;
    if (resultado < 0) return "Revisa los signos del desplazamiento y la velocidad. El tiempo calculado es negativo.";
    formula = "t = Δx ÷ v";
  }

  const unidad = unidades[incognita];
  const convertido = resultado / Number(unidad.value);
  if (!Number.isFinite(convertido)) return "El resultado supera el rango de cálculo.";
  const valor = (convertido || 0).toLocaleString("es-CO", { maximumSignificantDigits: 10 });
  const nombre = ["Desplazamiento", "Velocidad", "Tiempo"][incognita];
  return formula + "\n" + nombre + " = " + valor + " " + unidad.selectedOptions[0].text;
}

formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  salida.textContent = calcular();
});
formulario.addEventListener("input", () => { salida.textContent = ""; });
