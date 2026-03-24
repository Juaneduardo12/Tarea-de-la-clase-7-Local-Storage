function guardarDatos() {
    // Crear un objeto con datos
    const usuario = {
        nombre: document.getElementById("nombre").value,
        edad: document.getElementById("edad").value
    };

    // Convertir a JSON (string)
    const usuarioJSON = JSON.stringify(usuario);

    // Guardar en localStorage
    localStorage.setItem("usuario", usuarioJSON);

    alert("Datos guardados correctamente");
}