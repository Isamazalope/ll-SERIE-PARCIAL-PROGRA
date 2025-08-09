function calcularEsfera() {
  const radio = parseFloat(document.getElementById("radioEsfera").value);
  const area = 4 * 3.1416 * Math.pow(radio, 2);
  document.getElementById("resultadoEsfera").innerHTML = `
    Área total: ${area.toFixed(2)}
  `;
}
