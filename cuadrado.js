function calcularCuadrado() {
  const l = parseFloat(document.getElementById("ladoCuadrado").value);
  const area = l * l;
  const perimetro = l * 4;
  document.getElementById("resultadoCuadrado").innerHTML = `
    Área: ${area} <br> Perímetro: ${perimetro}
  `;
}
