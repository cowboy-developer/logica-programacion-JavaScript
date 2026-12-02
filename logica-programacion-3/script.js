function calcularFactorial() {
    let numero;
    let entradaValida = false;

    // 1. Solicitar y validar el dato en un ciclo hasta que sea correcto
    while (!entradaValida) {
        let entrada = prompt("Ingresa un número entero positivo para calcular su factorial:");

        // Si el usuario presiona "Cancelar", salimos de la función
        if (entrada === null) {
            console.log("Operación cancelada por el usuario.");
            return;
        }

        // Convertimos la entrada a tipo Number y limpiamos espacios
        numero = Number(entrada.trim());

        // Verificamos que no esté vacío, que sea un número válido (no NaN), entero y >= 0
        if (entrada.trim() !== "" && !isNaN(numero) && Number.isInteger(numero) && numero >= 0) {
            entradaValida = true;
        } else {
            alert("Error: Debes ingresar un número entero válido (mayor o igual a 0). Inténtalo de nuevo.");
        }
    }

    // 2. Calcular el factorial
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    // 3. Imprimir el resultado por consola y por el DOM
    const mensaje = `El factorial de ${numero} es: ${factorial}.`;
    
    console.log(mensaje);
    document.body.innerHTML = `<h2>${mensaje}</h2>`;
}

// Ejecutar el programa
calcularFactorial();
