/* 
  Bloque de comentarios:
  Este script crea una ficha personal con:
  - Uso de variables
  - Diferencias entre concatenar y sumar
  - Tipos de datos con typeof
  - Conversión de texto a número con parseInt
*/

// Variables
let nombre = "Larisa";
let apellidos = "Mancebo";
let edad = 25;
let hermanos = 1;
let cadenaNumero = "15"; //cadena de numero

// Comentario de una línea: mostramos la información en el doc
document.getElementById("nombre").textContent = nombre + " " + apellidos;
document.getElementById("edad").textContent = "Edad actual: " + edad + " años";
document.getElementById("hermanos").textContent = "Número de hermanos: " + hermanos;

let resultadoConcatenado = edad + cadenaNumero; // concatenar
let resultadoSumado = edad + 15; //sumar

document.getElementById("resultado").innerHTML = "Dentro de 15 años tu edad será (concatenando): " + resultadoConcatenado + "<br>Dentro de 15 años tu edad será (sumando): " + resultadoSumado + "<br>Primera operación 'edad' se convierte a texto al unirse con una cadena.";

//TIPOS:
document.getElementById("tipos").innerHTML =
  "Tipo de nombre: " + typeof nombre + "<br>" +
  "Tipo de edad: " + typeof edad + "<br>" +
  "Tipo de cadenaNumero: " + typeof cadenaNumero;

//CONVERSIÓN:
let convertido = parseInt(cadenaNumero);

document.getElementById("conversion").innerHTML = "Después de convertir '" + cadenaNumero + "' con parseInt: " + convertido + "<br>Tipo tras la conversión: " + typeof convertido;