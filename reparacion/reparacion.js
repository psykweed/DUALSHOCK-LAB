// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

// los estados en orden (el equipo guarda la posicion: 0 = Recibido ... 3 = Entregado)
const ESTADOS = ["Recibido", "En reparación", "Listo", "Entregado"];

// la primera vez guardamos equipos de ejemplo
if (localStorage.getItem("equiposReparacion") === null) {
    guardarEquipos([
        { cliente: "Diego Soto", equipo: "Notebook Lenovo", trabajo: "Diagnóstico", tecnico: "Nicolás", estado: 1, fecha: "23-11-2026" },
        { cliente: "Valentina Pérez", equipo: "PlayStation 4", trabajo: "Mantención y limpieza", tecnico: "Absalom", estado: 0, fecha: "25-11-2026" },
        { cliente: "Javiera Muñoz", equipo: "PC gamer", trabajo: "Mantención y limpieza", tecnico: "Jesús", estado: 2, fecha: "18-11-2026" }
    ])
}

const modal = document.getElementById("modal");

llenarTrabajos()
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
    const trabajo = document.getElementById("trabajo").value;
    const tecnico = document.getElementById("tecnico").value;

    console.log("Cliente: ", cliente);
    console.log("Equipo: ", equipo);

    // validacion 1: ningun campo vacio
    if (cliente === "" || equipo === "" || trabajo === "" || tecnico === "") {
        alert("campo no puede ser vacio");
        return;
    }

    // validacion 2: nombre del cliente de minimo 3 letras
    if (cliente.length < 3) {
        alert("el nombre del cliente debe tener minimo 3 caracteres");
        return;
    }

    const lista = leerEquipos()

    lista.push({
        cliente: cliente,
        equipo: equipo,
        trabajo: trabajo,
        tecnico: tecnico,
        estado: 0,
        fecha: new Date().toLocaleDateString("es-CL")
    })

    guardarEquipos(lista)
    alert("Equipo ingresado")

    document.getElementById("cliente").value = "";
    document.getElementById("equipo").value = "";
    document.getElementById("trabajo").value = "";
    document.getElementById("tecnico").value = "";
    modal.style.display = "none"
    mostrarTabla()
});

// pasa el equipo al estado que sigue
function avanzarEstado(posicion) {
    const lista = leerEquipos()

    // validacion 3: un equipo entregado ya no cambia
    if (lista[posicion].estado === 3) {
        alert("Este equipo ya fue entregado");
        return;
    }

    lista[posicion].estado = lista[posicion].estado + 1
    guardarEquipos(lista)
    mostrarTabla()
}

function mostrarTabla() {
    let filas = ""

    leerEquipos().forEach(function (equipo, posicion) {
        filas += `
            <tr>
                <td>${posicion + 1}</td>
                <td>${equipo.cliente}</td>
                <td>${equipo.equipo}</td>
                <td>${equipo.trabajo}</td>
                <td>${equipo.tecnico}</td>
                <td><span class="estadoBadge e${equipo.estado}">${ESTADOS[equipo.estado]}</span></td>
                <td>${equipo.fecha}</td>
                <td><button class="botonSecundario botonChico" type="button" onclick="avanzarEstado(${posicion})">Avanzar estado</button></td>
            </tr>
        `
    })

    document.getElementById("tablaReparaciones").innerHTML = filas
}

// los tipos de trabajo vienen del modulo de servicios
function llenarTrabajos() {
    let servicios = JSON.parse(localStorage.getItem("servicios"))

    if (servicios === null) {
        servicios = [{ nombre: "Mantención y limpieza" }, { nombre: "Reparación de consola" }, { nombre: "Reparación de PC y notebook" }, { nombre: "Diagnóstico" }]
    }

    servicios.forEach(function (servicio) {
        document.getElementById("trabajo").innerHTML += `<option value="${servicio.nombre}">${servicio.nombre}</option>`
    })
}

function leerEquipos() {
    const lista = JSON.parse(localStorage.getItem("equiposReparacion"))

    if (lista === null) {
        return [];
    }

    return lista;
}

function guardarEquipos(lista) {
    localStorage.setItem("equiposReparacion", JSON.stringify(lista))
    console.log("Equipos guardados: ", lista);
}
