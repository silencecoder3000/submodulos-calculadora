const paqueteSuma = require('suma-test');
const paqueteResta = require('resta-test');
const paqueteMultiplicacion = require('multiplicacion-test');
const paqueteDivision = require('division-test');

const resultadoSuma = paqueteSuma.suma(2, 1);
const resultadoResta = paqueteResta.resta(3, 2);
const resultadoMultiplicacion = paqueteMultiplicacion.multiplicacion(2, 5);
const resultadoDivision = paqueteDivision.division(9, 3);

console.log('Resultado de la suma:', resultadoSuma);
console.log('Resultado de la resta:', resultadoResta);
console.log('Rltado de la multiplicación:', resultadoMultiplicacion);
console.log('Resultado de la división:', resultadoDivision);