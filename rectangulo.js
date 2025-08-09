function calcularRectangulo() {
  const base = parseFloat(document.getElementById("baseRect").value);
  const altura = parseFloat(document.getElementById("alturaRect").value);
  const area = base * altura;
  const perimetro = 2 * (base + altura);
  document.getElementById("resultadoRectangulo").innerHTML = `
    Área: ${area} <br> Perímetro: ${perimetro}
  `;
}
