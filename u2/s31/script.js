let num1 = parseInt(prompt("Insert a number"));
let num2 = parseInt(promt("Insert another numbre"));

console.log(`${num1} + ${num2} = ${num1 + num2}`);
// Pedir un número al usuario
let numero = prompt("Ingresa un número entero:");

// Convertir a entero
numero = parseInt(numero);

// Verificar si es un número válido
if (isNaN(numero)) {
  alert("Eso no es un número válido.");
} else {
  // Comprobar si es par o impar
  if (numero % 2 === 0) {
    alert("El número " + numero + " es par.");
  } else {
    alert("El número " + numero + " es impar.");
  }
}
