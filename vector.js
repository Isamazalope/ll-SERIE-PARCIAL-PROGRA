function guardarVector() {
  let vector = [];
  for (let i = 0; i < 10; i++) {
    let num = parseFloat(prompt(`Ingrese el número ${i + 1}:`));
    vector.push(num);
  }
  document.getElementById("resultadoVector").innerHTML = `
    Vector invertido: ${vector.reverse().join(", ")}
  `;
}
