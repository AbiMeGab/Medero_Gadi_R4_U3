let primerNumero = 0;
let operacion = "";
let nuevaEntrada = false;

function agregarNumero(numero) {
  let pantalla = document.getElementById("pantalla");
  
  if (nuevaEntrada) {
    pantalla.value = "";
    nuevaEntrada = false;
  }
  
  pantalla.value += numero;
}

function operar(op) {
  let pantalla = document.getElementById("pantalla");
  primerNumero = Number(pantalla.value);
  operacion = op;
  pantalla.value = op;
  nuevaEntrada = true;
}

function resultado() {
  let pantalla = document.getElementById("pantalla");
  let segundoNumero = Number(pantalla.value);
  let resultado;

  switch (operacion) {
    case "+":
      resultado = primerNumero + segundoNumero;
      break;
    case "-":
      resultado = primerNumero - segundoNumero;
      break;
    case "*":
      resultado = primerNumero * segundoNumero;
      break;
    case "/":
      if (segundoNumero === 0) {
        pantalla.value = "Error";
        return;
      }
      resultado = primerNumero / segundoNumero;
      break;
  }

  pantalla.value = resultado;
  nuevaEntrada = true;
}

function limpiar() {
  document.getElementById("pantalla").value = "";
  primerNumero = 0;
  operacion = "";
}
