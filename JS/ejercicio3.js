function calcular() {
  let a = prompt("Introduce el primer número:");
  let b = prompt("Introduce el segundo número:");

  // Validación: repetir si no son números válidos
  a = parseFloat(a);
  b = parseFloat(b);

  if (isNaN(a) || isNaN(b)) {
    alert("Error: debes introducir valores numéricos válidos.");
    return calcular(); 
  }

  // Operaciones aritméticas
  let suma = a + b;
  let resta = a - b;
  let producto = a;
  producto *= b; 
  let cociente = a / b;
  let modulo = a % b;

  // Comparaciones
  let igual = a == b;
  let estrictamenteIgual = a === b;
  let distinto = a != b;
  let mayor = a > b;
  let menorOIgual = a <= b;

  // == compara valor; === compara valor y tipo.

  // Comprobar si ambos positivos
  let positivos = "";
  if (a > 0 && b > 0) {
    positivos = "Ambos valores son positivos.";
  } else {
    positivos = "Al menos uno no es positivo.";
  }


  let combinacion = "";
  if (a > 10 || b > 10) {
    combinacion = "Al menos uno es mayor que 10.";
  } else if (a > 5 && b > 5) {
    combinacion = "Ambos son mayores que 5.";
  } else {
    combinacion = "Ninguno supera los valores indicados.";
  }

  // Operador condicional ?:
  let etiqueta = a > b ? "El primero es mayor" : "El segundo es mayor o igual";

  // Mostrar resultados
  document.getElementById("resultados").innerHTML = `
    <h3>Operaciones</h3>
    <p>Suma: ${suma}</p>
    <p>Resta: ${resta}</p>
    <p>Producto: ${producto}</p>
    <p>Cociente: ${cociente}</p>
    <p>Módulo: ${modulo}</p>

    <h3>Comparaciones</h3>
    <p>a == b → ${igual}</p>
    <p>a === b → ${estrictamenteIgual}</p>
    <p>a != b → ${distinto}</p>
    <p>a > b → ${mayor}</p>
    <p>a <= b → ${menorOIgual}</p>

    <h3>Condiciones</h3>
    <p>${positivos}</p>
    <p>${combinacion}</p>
    <p>${etiqueta}</p>
  `;
}

// Ejecutar al cargar
calcular();

// Botón “Recalcular”
document.getElementById("recalcular").addEventListener("click", calcular);
