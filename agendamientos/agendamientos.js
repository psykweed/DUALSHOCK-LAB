// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

// las citas se guardan en localStorage con la clave "agendamientos"
// cada cita es un objeto: { cliente, correo, servicio, fecha, hora }

// horario: lunes a viernes de 10:00 a 18:00, bloques de 1 hora
// (los dias y las horas estan en los select del html)

const campoServicio = document.getElementById("servicioSelect");
const campoFecha = document.getElementById("fechaSelect");
const campoHora = document.getElementById("horaSelect");

cargarServicios()
mostrarCitas()

document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault()

    const cliente = document.getElementById("nombreCliente").value.trim();
    const correo = document.getElementById("correoCliente").value.trim();
    const servicio = campoServicio.value;
    const fecha = campoFecha.value;
    const hora = campoHora.value;

    console.log("Cliente: ", cliente);
    console.log("Fecha seleccionada: ", fecha, " hora: ", hora);

    if (cliente === "") {
        alert("Escribe el nombre del cliente");
        return;
    }

    if (correo.includes("@") === false || correo.includes(".") === false) {
        alert("Escribe un correo válido (ej: nombre@correo.cl)");
        return;
    }

    if (servicio === "") {
        alert("Selecciona un servicio");
        return;
    }

    if (fecha === "") {
        alert("Selecciona una fecha");
        return;
    }

    if (validacionDeFecha(fecha) === false) {
        return;
    }

    if (hora === "") {
        alert("Selecciona una hora");
        return;
    }

    if (horaOcupada(fecha, hora)) {
        alert("Esa fecha y hora ya está reservada, elige otra");
        return;
    }

    const cita = {
        cliente: cliente,
        correo: correo,
        servicio: servicio,
        fecha: fecha,
        hora: hora
    }

    const citas = obtenerCitas();
    citas.push(cita)
    localStorage.setItem("agendamientos", JSON.stringify(citas))
    console.log("Cita guardada: ", cita);

    alert("Hora reservada para el " + fecha + " a las " + hora)

    // dejamos el formulario vacio para agendar otra
    document.getElementById("nombreCliente").value = "";
    document.getElementById("correoCliente").value = "";
    campoServicio.value = "";
    campoFecha.value = "";
    campoHora.value = "";
    mostrarCitas()
})

// la fecha elegida no puede ser anterior a hoy
function validacionDeFecha(fechaSeleccionada) {
    // "en-CA" escribe la fecha como 2026-11-26, el mismo formato del select,
    // asi se pueden comparar como texto
    const hoy = new Date().toLocaleDateString("en-CA");

    if (fechaSeleccionada < hoy) {
        alert("No puedes agendar en una fecha que ya pasó");
        return false;
    }

    return true;
}

function obtenerCitas() {
    const lista = JSON.parse(localStorage.getItem("agendamientos"))

    if (lista === null) {
        return [];
    }

    return lista;
}

// true si ya hay una cita en esa fecha y hora
function horaOcupada(fecha, hora) {
    let ocupada = false

    obtenerCitas().forEach(function (cita) {
        if (cita.fecha === fecha && cita.hora === hora) {
            ocupada = true
        }
    })

    return ocupada;
}

// los servicios vienen del modulo servicios (si no hay, usamos estos)
function cargarServicios() {
    let nombres = ["Diagnóstico", "Reparación de consola", "Reparación de PC", "Mantenimiento y limpieza"];
    const guardados = JSON.parse(localStorage.getItem("servicios"))

    if (guardados !== null && guardados.length > 0) {
        nombres = []

        guardados.forEach(function (servicio) {
            nombres.push(servicio.nombre)
        })
    }

    let opciones = `<option value="">Seleccione servicio</option>`

    nombres.forEach(function (nombre) {
        opciones += `<option value="${nombre}">${nombre}</option>`
    })

    campoServicio.innerHTML = opciones
}


function mostrarCitas() {
    const citas = obtenerCitas();
    let filas = ""

    citas.forEach(function (cita) {
        filas += `
            <tr>
                <td>${cita.fecha}</td>
                <td>${cita.hora}</td>
                <td>${cita.cliente}</td>
                <td>${cita.correo}</td>
                <td>${cita.servicio}</td>
            </tr>
        `
    })

    document.getElementById("tablaAgendamientos").innerHTML = filas

    if (citas.length === 0) {
        document.getElementById("mensajeVacio").style.display = "block"
        document.getElementById("contenedorTabla").style.display = "none"
    } else {
        document.getElementById("mensajeVacio").style.display = "none"
        document.getElementById("contenedorTabla").style.display = "block"
    }
}
