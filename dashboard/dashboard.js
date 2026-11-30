// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

document.getElementById("saludo").innerHTML = "Bienvenido al panel de administración, " + sesion;

// cuenta cuantos registros hay guardados en una clave
function contarRegistros(clave) {
    const lista = JSON.parse(localStorage.getItem(clave))

    if (lista === null) {
        return 0;
    }

    return lista.length;
}

document.getElementById("totalProductos").innerHTML = contarRegistros("productos");
document.getElementById("totalServicios").innerHTML = contarRegistros("servicios");
document.getElementById("totalAgendamientos").innerHTML = contarRegistros("agendamientos");

console.log("Productos: ", contarRegistros("productos"));
console.log("Servicios: ", contarRegistros("servicios"));
console.log("Agendamientos: ", contarRegistros("agendamientos"));
