// Elementos de la barra de búsqueda
var btnBuscar = document.getElementById("btn-buscar");
var barraBusqueda = document.getElementById("barra-busqueda");
var btnCerrar = document.getElementById("btn-cerrar");
var inputBusqueda = document.getElementById("input-busqueda");

// Abrir la barra al hacer clic en el ícono
btnBuscar.addEventListener("click", function() {
    barraBusqueda.classList.remove("oculto");
    inputBusqueda.focus();
});

// Cerrar la barra al hacer clic en la X
btnCerrar.addEventListener("click", function() {
    barraBusqueda.classList.add("oculto");
    inputBusqueda.value = "";
});