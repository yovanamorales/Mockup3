

/*funcion Buscar*/

document.getElementById("botonModerno").addEventListener("click", function() {
    alert("¡Usando addEventListener!");
});

/*boton Marcas*/

function Marcas() {
    console.log("Página cargada correctamente"); /* muestra este mensaje en la consola */
}

function validarFormulario() {
    const nombre = document.getElementById("nombre").value;
    if (nombre.trim() === "") { /* trim quita espacios en blanco alrededor, es para limpiar */
        alert("Por favor ingresa tu nombre");
        return false;
    }
    
    alert("Formulario enviado con éxito");
    return true;
}

function mostrarSeleccion(valor) {
    document.getElementById("resultadoFruta").innerText = "Elegiste: " + valor; /* obtenermos el elemento con id resultadoFruta, innerText inyecta ese textto en el ID seleccionado */
}