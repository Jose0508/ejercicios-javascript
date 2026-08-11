// Ejercicio 1: Calcular salario con descuentos

 
let salario = Number(prompt("Digite el salario del trabajador:"));

let salud = salario * 0.04;
let pension = salario * 0.07;

let salarioNeto = salario - salud - pension;

alert("Descuento por salud: $" + salud);
alert("Descuento por pensión: $" + pension);
alert("Salario neto: $" + salarioNeto);

console.log("Salario: $" + salario);
console.log("Salud: $" + salud);
console.log("Pensión: $" + pension);
console.log("Salario neto: $" + salarioNeto);