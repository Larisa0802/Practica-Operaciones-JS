//Tabla de multiplicar

function mostrarTabla() {
    let numero = Number(prompt("Introduzca el número:"));

    if (!isNaN(numero) && Number.isInteger(numero)) {
        let tabla = "";
        for (let i = 1; i <= 12; i++) {
            tabla += numero + " x " + i + " = " + (numero * i) + "<br>";
        }
        document.getElementById("resultadoTabla").innerHTML = tabla;
    } else {
        document.getElementById("resultadoTabla").innerHTML = "Por favor, introduzca un número entero válido.";
    }
}


//Pares/Impares... Uso de -> % : Devuelve el resto de dividir entre dos numeros
function generarParesImpares() {
    let inicio = Number(prompt("Introduzca el número inicial:"));
    let fin = Number(prompt("Introduzca el número final:"));

        let pares = [];
        let impares = [];
        let i = inicio;

        while(i <= fin){
            if(i % 2 === 0){
                pares.push(i);
            }else{
                impares.push(i);
            }
            i++;
        }

        let resultadoHTML = "<h3>Pares:</h3><ul>";
            for (let j = 0; j < pares.length; j++) {
                resultadoHTML += "<li>" + pares[j] + "</li>";
            }
            resultadoHTML += "</ul>";

            resultadoHTML += "<h3>Impares:</h3><ul>";
            for (let j = 0; j < impares.length; j++) {
                resultadoHTML += "<li>" + impares[j] + "</li>";
            }
        resultadoHTML += "</ul>";


       document.getElementById("ResultadoParesImpares").innerHTML = resultadoHTML;



}

//Serie Acumulada

function generarAcumulada() {
   let numero = Number(prompt("Introduzca el número:")); 
    let i = 1;
    let suma = 0;
    let pasos = "";


   do{
    suma += i;
    pasos += i;
    if(i < numero){
        pasos += " + ";
    }
        i++;

   }while(i <= numero);

   pasos += " = " + suma;


   document.getElementById("ResultadoAcumulada").innerHTML = pasos;
}


