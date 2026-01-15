const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmarPassword = document.getElementById("confirmarPassword");
const edad = document.getElementById("edad");
const btnEnviar = document.getElementById("btnEnviar");
const formulario = document.getElementById("formulario");

function validarNombre() {
    if (nombre.value.length >= 3) {
        marcarValido(nombre, "errorNombre");
        return true;
    } else {
        marcarInvalido(nombre, "errorNombre", "El nombre debe tener al menos 3 caracteres");
        return false;
    }
}

function validarCorreo() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regex.test(correo.value)) {
        marcarValido(correo, "errorCorreo");
        return true;
    } else {
        marcarInvalido(correo, "errorCorreo", "Correo electrónico inválido");
        return false;
    }
}

function validarPassword() {
    const regex = /^(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    if (regex.test(password.value)) {
        marcarValido(password, "errorPassword");
        return true;
    } else {
        marcarInvalido(password, "errorPassword", "Mínimo 8 caracteres, un número y un carácter especial");
        return false;
    }
}

function validarConfirmacion() {
    if (confirmarPassword.value === password.value && confirmarPassword.value !== "") {
        marcarValido(confirmarPassword, "errorConfirmar");
        return true;
    } else {
        marcarInvalido(confirmarPassword, "errorConfirmar", "Las contraseñas no coinciden");
        return false;
    }
}

function validarEdad() {
    if (edad.value >= 18) {
        marcarValido(edad, "errorEdad");
        return true;
    } else {
        marcarInvalido(edad, "errorEdad", "Debes ser mayor de 18 años");
        return false;
    }
}

function marcarValido(input, errorId) {
    input.classList.add("valido");
    input.classList.remove("invalido");
    document.getElementById(errorId).textContent = "";
}

function marcarInvalido(input, errorId, mensaje) {
    input.classList.add("invalido");
    input.classList.remove("valido");
    document.getElementById(errorId).textContent = mensaje;
}

function validarFormulario() {
    const valido =
        validarNombre() &&
        validarCorreo() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarEdad();

    btnEnviar.disabled = !valido;
}

nombre.addEventListener("input", validarFormulario);
correo.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmarPassword.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulario validado correctamente ✔️");
});
