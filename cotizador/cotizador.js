// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

const modal = document.getElementById("modal");

// CALCULAR
document.getElementById("botonCalcular").addEventListener("click", function () {
    const precio = document.getElementById("servicio").value;
    const cantidad = document.getElementById("cantidad").value;

    console.log("Precio: ", precio);
    console.log("Cantidad: ", cantidad);

    // validacion 1: ningun campo vacio
    if (precio === "" || cantidad === "") {
        alert("campo no puede ser vacio");
        return;
    }

    // validacion 2: la cantidad tiene que estar entre 1 y 10
    if (cantidad < 1 || cantidad > 10) {
        alert("la cantidad debe ser entre 1 y 10 equipos");
        return;
    }

    // el total es el precio del servicio por la cantidad de equipos
    document.getElementById("total").innerHTML = "$" + precio * cantidad
    modal.style.display = "flex"
});

// CERRAR MODAL
document.getElementById("botonCerrar").addEventListener("click", function () {
    modal.style.display = "none"
});
