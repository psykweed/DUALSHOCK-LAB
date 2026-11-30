const formularioJS = document.getElementById("formulario");

formularioJS.addEventListener("submit", function (event) {
    event.preventDefault()

    const usuario = document.getElementById("usuarioRegistro").value.trim();
    const correo = document.getElementById("correoRegistro").value.trim();
    const password = document.getElementById("passwordRegistro").value;
    const confirmar = document.getElementById("confirmarRegistro").value;

    console.log("Usuario: ", usuario);
    console.log("Correo: ", correo);

    if (usuario === "" || correo === "" || password === "" || confirmar === "") {
        alert("campo no puede ser vacio");
        return;
    }

    if (correo.includes("@") === false || correo.includes(".") === false) {
        alert("el correo no es valido");
        return;
    }

    if (password.length < 6) {
        alert("la contraseña debe tener minimo 6 caracteres");
        return;
    }

    if (password !== confirmar) {
        alert("las contraseñas no coinciden");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios"))

    if (usuarios === null) {
        usuarios = []
    }

    // el nombre de usuario no se puede repetir
    let repetido = false

    usuarios.forEach(function (registrado) {
        if (registrado.usuario.toLowerCase() === usuario.toLowerCase()) {
            repetido = true
        }
    })

    if (repetido) {
        alert("ese usuario ya existe");
        return;
    }

    const nuevoUsuario = {
        usuario: usuario,
        correo: correo,
        password: password
    }

    usuarios.push(nuevoUsuario)
    localStorage.setItem("usuarios", JSON.stringify(usuarios))
    console.log("Usuario registrado: ", nuevoUsuario);

    alert("Usuario registrado, ahora puedes iniciar sesion")
    window.location = "../login/login.html"
})
