function calcularTriangulo() {
  const base = parseFloat(document.getElementById("baseTri").value);
  const altura = parseFloat(document.getElementById("alturaTri").value);
  const area = (base * altura) / 2;
  document.getElementById("resultadoTriangulo").innerHTML = `
    Área: ${area}
  `;
}
