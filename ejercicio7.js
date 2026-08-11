// Calcular el IVA de un producto (19%)

let precio = parseFloat(prompt("Ingrese el precio del producto:"));

let iva = precio * 0.19;
let total = precio + iva;

alert(
    "Precio sin IVA: $" + precio +
    "\nIVA (19%): $" + iva +
    "\nTotal a pagar: $" + total
);