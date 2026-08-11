// Calcular el porcentaje de hombres y mujeres en un salón

let hombres = parseInt(prompt("Ingrese la cantidad de hombres:"));
let mujeres = parseInt(prompt("Ingrese la cantidad de mujeres:"));

let total = hombres + mujeres;

let porcentajeHombres = (hombres * 100) / total;
let porcentajeMujeres = (mujeres * 100) / total;

alert(
    "Porcentaje de hombres: " + porcentajeHombres.toFixed(2) + "%" +
    "\nPorcentaje de mujeres: " + porcentajeMujeres.toFixed(2) + "%"
);
