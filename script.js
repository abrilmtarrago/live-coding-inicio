// Vamos a construir la interactividad paso a paso durante la clase.

// console.log("Introducción a Javascript");

// console.log(document.querySelector("#boton-saludo"));
// para los dom
// es una busqueda que se muestra en la parte de console con F12

const botonSaludo = document.querySelector("#boton-saludo");
// el = asigna un valor

const mensajeBienvenida = document.querySelector("#mensaje");
// objetivo: cambiar el mensaje de la interfaz al hacer click en el botón "Mostrar saludo"

const miNombre = "Abril"

console.log(botonSaludo);

botonSaludo.addEventListener("click", function(){
    console.log("Hiciste click!");
    mensajeBienvenida.textContent = "Hola " + miNombre;   
});
// quiero que la variable botonSaludo tenga un evento de sonido al hacer click, y cuando haga click que ocurra lo que está despues de la coma

const botonTema = document.querySelector("#boton-tema")

botonTema.addEventListener("click", function(){
    document.body.classList.toggle("tema-oscuro");
});