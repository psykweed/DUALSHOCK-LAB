// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

// los estados en orden: 0 = Recibido ... 3 = Entregado
const ESTADOS = ["Recibido", "En reparación", "Listo", "Entregado"];
const modal = document.getElementById("modal");

// leemos los equipos guardados
let equipos = JSON.parse(localStorage.getItem("equiposReparacion"));

if (equipos === null) {
    equipos = []
}

mostrarTabla()

// ABRIR MODAL
document.getElementById("botonAbrirModal").addEventListener("click", function () {
    modal.style.display = "flex"
});

// CERRAR MODAL
document.getElementById("botonCerrar").addEventListener("click", function () {
    modal.style.display = "none"
});

// GUARDAR EQUIPO
document.getElementById("botonGuardar").addEventListener("click", function () {
    const cliente = document.getElementById("cliente").value.trim();
    const equipo = document.getElementById("equipo").value.trim();
    const tecnico = document.getElementById("tecnico").value;

    console.log("Cliente: ", cliente);

// validacion 1: ningun campo vacio
    if (cliente === "" || equipo === "" || tecnico === "") {
        alert("campo no puede ser vacio");
        return;
    }

// validacion 2: nombre del cliente de minimo 3 letras
    if (cliente.length < 3) {
        alert("el nombre del cliente debe tener minimo 3 caracteres");
        return;
    }

    equipos.push({ cliente: cliente, equipo: equipo, tecnico: tecnico, estado: 0 })
    localStorage.setItem("equiposReparacion", JSON.stringify(equipos))
    alert("Equipo ingresado")

    document.getElementById("cliente").value = "";
    document.getElementById("equipo").value = "";
    modal.style.display = "none"
    mostrarTabla()
});

// pasa el equipo al estado que sigue (si ya esta Entregado, no cambia)
function avanzarEstado(posicion) {
    if (equipos[posicion].estado < 3) {
        equipos[posicion].estado = equipos[posicion].estado + 1
        localStorage.setItem("equiposReparacion", JSON.stringify(equipos))
        mostrarTabla()
    }
}

function mostrarTabla() {
    let filas = ""

    equipos.forEach(function (item, posicion) {
        filas += `
            <tr>
                <td>${posicion + 1}</td>
                <td>${item.cliente}</td>
                <td>${item.equipo}</td>
                <td>${item.tecnico}</td>
                <td><span class="estado e${item.estado}">${ESTADOS[item.estado]}</span></td>
                <td><button class="botonSecundario" type="button" onclick="avanzarEstado(${posicion})">Avanzar estado</button></td>
            </tr>
        `
    })

    document.getElementById("tablaReparaciones").innerHTML = filas
}
