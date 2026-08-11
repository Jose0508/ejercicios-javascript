// Calcular el sueldo mensual con horas normales y extras

let horasNormales = parseFloat(prompt("Ingrese las horas normales trabajadas:"));
let valorHoraNormal = parseFloat(prompt("Ingrese el valor de la hora normal:"));

let horasExtras = parseFloat(prompt("Ingrese las horas extras trabajadas:"));
let valorHoraExtra = parseFloat(prompt("Ingrese el valor de la hora extra:"));

let sueldo = (horasNormales * valorHoraNormal) + (horasExtras * valorHoraExtra);

alert("El sueldo mensual es: $" + sueldo);
