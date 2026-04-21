'use strict'

window.addEventListener('load', () => {
    var boton = document.getElementById('boton');
    boton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        boton.textContent = document.body.classList.contains('dark-mode') ? 'Modo claro' : 'Modo oscuro';
    })

    var rojo = document.querySelector('.rojo');
    rojo.addEventListener("click", function () {
  if (document.body.style.color === "red") {
    document.body.style.color = "black";
  } else {
    document.body.style.color = "red";
  }
});
    var verde = document.querySelector('.verde');
    verde.addEventListener("click", function () {
  if (document.body.style.color === "green") {
    document.body.style.color = "black";
  } else {
    document.body.style.color = "green";
  }
});
    var azul = document.querySelector('.azul');
    azul.addEventListener("click", function () {
  if (document.body.style.color === "blue") {
    document.body.style.color = "black";
  } else {
    document.body.style.color = "blue";
  }
});
  var modificar = document.querySelector('.datos');
  modificar.addEventListener("click", function (){
    var formulario = document.querySelector('.formulario');
    formulario.classList.toggle("block");
})
})