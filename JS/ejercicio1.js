
let numero = Number(prompt("Dame un numero: "));
let esPrimo = true;


    if (numero <= 1) {
    console.log("El número no es mayor que 1. No es primo.");
    esPrimo = false;
    } else {
    console.log("Comprobando divisores...");

    for (let i = 2; i < numero; i++) {
        console.log("Probando divisor:", i);

        if (numero % i === 0) {
        console.log("Encontrado divisor:", i);
        esPrimo = false;
        break;
        }
    }
    }


    if (esPrimo) {
    console.log(numero + " es un número primo.");
    } else {
    console.log(numero + " no es un número primo.");
    }
