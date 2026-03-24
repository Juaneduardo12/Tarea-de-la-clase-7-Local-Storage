function obtenerDatos() {
    // Obtener datos del localStorage
    const usuarioJSON = localStorage.getItem("usuario");

    // Validar si existen
    if (usuarioJSON !== null) {
        // Convertir de JSON a objeto
        const usuario = JSON.parse(usuarioJSON);

        // Mostrar datos en el HTML
        document.getElementById("resultado").innerHTML =
            "Nombre: " + usuario.nombre + "<br>" +
            "Edad: " + usuario.edad;
    } else {
        alert("No hay datos guardados");
    }
}