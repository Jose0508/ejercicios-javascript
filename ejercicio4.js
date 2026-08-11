// Operaciones básicas con dos números

let num1 = parseFloat(prompt("Ingrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
let modulo = num1 % num2;

alert(
    "Suma: " + suma +
    "\nResta: " + resta +
    "\nMultiplicación: " + multiplicacion +
    "\nDivisión: " + division +
    "\nMódulo: " + modulo
);