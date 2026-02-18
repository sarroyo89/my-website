// Esta función se ejecutará cuando hagas clic
function cambiarMensaje() {
    // 1. Buscamos el título (h1)
    let titulo = document.querySelector("h1");
    
    // 2. Le cambiamos el texto
    titulo.innerText = "¡Has despertado a la web! 🚀";
    
    // 3. Cambiamos el color del texto también
    titulo.style.color = "yellow";
}