// si no hay usuarios guardados creamos uno de prueba
if (localStorage.getItem("usuarios") === null) {
    const usuarioPrueba = [{ usuario: "admin", correo: "admin@dualshock.cl", password: "123456" }]
    localStorage.setItem("usuarios", JSON.stringify(usuarioPrueba))
}

const formularioJS = document.getElementById("formulario");

formularioJS.addEventListener("submit", function (event) {
    event.preventDefault()

    const usuarioLogin = document.getElementById("usuarioLogin").value.trim();
    const passwordLogin = document.getElementById("passwordLogin").value;

    console.log("Usuario: ", usuarioLogin);

    if (usuarioLogin === "" || passwordLogin === "") {
        alert("campo no puede ser vacio");
        return;
    }

    if (validarUsuario(usuarioLogin, passwordLogin) === false) {
        alert("Usuario o contraseña incorrectos");
        return;
    }

    // guardamos la sesion y pasamos al dashboard
    localStorage.setItem("sesion", usuarioLogin)
    window.location = "../dashboard/dashboard.html"
})

// revisa si el usuario y la contraseña estan en los usuarios registrados
function validarUsuario(usuario, password) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios"))
    let encontrado = false

    usuarios.forEach(function (registrado) {
        if (registrado.usuario === usuario && registrado.password === password) {
            encontrado = true
        }
    })

    return encontrado;
}
