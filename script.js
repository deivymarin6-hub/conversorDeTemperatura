"use strict";

const txtGrados = document.getElementById("txtGrados");
const btnConvertir = document.getElementById("btnConvertir");
const spanResultados = document.getElementById("spanResultado");

btnConvertir.addEventListener("click", () => {
  let mensaje;
  let celsius = Number(txtGrados.value);
  if (celsius === "") {
    mensaje = "No ingresaste ningun valor";
  } else {
    let fahrenheit = celsius * 1.8 + 32;
    mensaje = `${fahrenheit.toFixed(2)} °F`;
  }

  txtGrados.value = "";
  spanResultados.textContent = mensaje;
});
