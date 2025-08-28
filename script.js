// Dispara la alerta cuando el DOM está listo
document.addEventListener("DOMContentLoaded", () => {
  mostrarAlerta();
});

// Permite volver a mostrar la alerta desde el botón
document.getElementById("replay")?.addEventListener("click", mostrarAlerta);

function mostrarAlerta() {
  alert("¡Bienvenida y bienvenido a nuestro sitio web!");
}