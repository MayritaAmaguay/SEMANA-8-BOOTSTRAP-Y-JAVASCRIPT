function mostrarAlerta() {
    alert("Gracias por visitar nuestra página web");
}

document.getElementById("formulario").addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;
    let error = document.getElementById("error");

    if (nombre === "" || correo === "" || mensaje === "") {
        error.textContent = "Todos los campos son obligatorios.";
    } else {
        error.textContent = "";
        alert("Formulario enviado correctamente");
        this.reset();
    }
});
