// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

const TECNICOS = ["Nicolás", "Absalom", "Jesús", "Manuel"];
const ESTADOS = ["Sin asignar", "Recibido", "En reparación", "Esperando repuesto", "Listo", "Entregado"];

// la primera vez guardamos equipos de ejemplo
if (localStorage.getItem("reparaciones") === null) {
    guardarEquipos([
        { numero: 1, cliente: "Camila Rojas", equipo: "PlayStation 5", trabajo: "Reparación de consola", falla: "No da imagen por el HDMI", tecnico: "", estado: "Sin asignar", nota: "", fecha: "25-11-2026" },
        { numero: 2, cliente: "Diego Soto", equipo: "Notebook Lenovo", trabajo: "Diagnóstico", falla: "Se apaga sola al jugar", tecnico: "Nicolás", estado: "En reparación", nota: "", fecha: "23-11-2026" },
        { numero: 3, cliente: "Valentina Pérez", equipo: "PlayStation 4", trabajo: "Mantención y limpieza", falla: "Hace mucho ruido", tecnico: "Absalom", estado: "Recibido", nota: "", fecha: "23-11-2026" },
        { numero: 4, cliente: "Matías Araya", equipo: "Xbox Series S", trabajo: "Reparación de consola", falla: "No enciende", tecnico: "Manuel", estado: "Esperando repuesto", nota: "Falta la fuente", fecha: "20-11-2026" },
        { numero: 5, cliente: "Javiera Muñoz", equipo: "PC gamer", trabajo: "Mantención y limpieza", falla: "Cambio de pasta térmica", tecnico: "Jesús", estado: "Listo", nota: "", fecha: "18-11-2026" },
        { numero: 6, cliente: "Felipe Castro", equipo: "Nintendo Switch", trabajo: "Diagnóstico", falla: "Los Joy-Con se mueven solos", tecnico: "", estado: "Sin asignar", nota: "", fecha: "25-11-2026" },
        { numero: 7, cliente: "Constanza Vega", equipo: "PlayStation 5", trabajo: "Mantención y limpieza", falla: "Limpieza interna", tecnico: "Absalom", estado: "Entregado", nota: "", fecha: "14-11-2026" }
    ])
}

const modal = document.getElementById("fondoModal");

// numero del equipo que se esta gestionando (null = se esta ingresando uno nuevo)
let numeroEditando = null;

llenarSelect(document.getElementById("tecnico"), TECNICOS)
llenarSelect(document.getElementById("estado"), ESTADOS)
llenarSelect(document.getElementById("trabajo"), leerTrabajos())
mostrarTabla()

document.getElementById("botonIngresar").addEventListener("click", function () {
    abrirModal(null)
});

document.getElementById("botonCancelar").addEventListener("click", function () {
    modal.style.display = "none"
});


/* ---------- el modal: el mismo sirve para ingresar y para gestionar ---------- */

// abrirModal(null) = ingresar (vacio)  |  abrirModal(6) = gestionar el equipo 6 (lleno)
function abrirModal(numero) {
    numeroEditando = numero
    let datos = { cliente: "", equipo: "", trabajo: "", tecnico: "", falla: "", estado: "Sin asignar", nota: "" }

    if (numero === null) {
        document.getElementById("tituloModal").innerHTML = "Ingresar equipo"
        document.getElementById("bloqueEstado").style.display = "none"
    } else {
        datos = buscarEquipo(numero)
        document.getElementById("tituloModal").innerHTML = "Equipo N° " + numero + " (" + datos.estado + ")"
        document.getElementById("bloqueEstado").style.display = "block"
    }

    document.getElementById("cliente").value = datos.cliente
    document.getElementById("equipo").value = datos.equipo
    document.getElementById("trabajo").value = datos.trabajo
    document.getElementById("tecnico").value = datos.tecnico
    document.getElementById("falla").value = datos.falla
    document.getElementById("estado").value = ""
    document.getElementById("nota").value = datos.nota

    console.log("Modal abierto, numeroEditando: ", numeroEditando);
    modal.style.display = "flex"
}

document.getElementById("formularioModal").addEventListener("submit", function (event) {
    event.preventDefault()

    const datos = {
        cliente: document.getElementById("cliente").value.trim(),
        equipo: document.getElementById("equipo").value.trim(),
        trabajo: document.getElementById("trabajo").value,
        tecnico: document.getElementById("tecnico").value,
        falla: document.getElementById("falla").value.trim()
    }

    console.log("Datos del modal: ", datos);

    // estado que tiene ahora (un equipo nuevo parte en "Sin asignar")
    let estadoActual = "Sin asignar"

    if (numeroEditando !== null) {
        estadoActual = buscarEquipo(numeroEditando).estado
    }

    // si no se elige un estado nuevo, se queda con el que tenia
    let nuevoEstado = document.getElementById("estado").value

    if (nuevoEstado === "") {
        nuevoEstado = estadoActual
    }

    if (validarFormulario(datos, estadoActual, nuevoEstado) === false) {
        return;
    }

    const lista = leerEquipos()

    if (numeroEditando === null) {
        // INGRESAR: se agrega uno nuevo a la lista
        datos.numero = lista.length + 1
        datos.estado = "Sin asignar"
        datos.nota = ""
        datos.fecha = new Date().toLocaleDateString("es-CL")
        lista.push(datos)
    } else {
        // GESTIONAR: se cambian los datos del que ya existia
        lista.forEach(function (equipo) {
            if (equipo.numero === numeroEditando) {
                equipo.cliente = datos.cliente
                equipo.equipo = datos.equipo
                equipo.trabajo = datos.trabajo
                equipo.tecnico = datos.tecnico
                equipo.falla = datos.falla
                equipo.estado = nuevoEstado
                equipo.nota = document.getElementById("nota").value.trim()
            }
        })
    }

    guardarEquipos(lista)
    modal.style.display = "none"
    mostrarTabla()
});


/* ---------- validaciones: devuelve true si esta todo bien ---------- */

function validarFormulario(datos, estadoActual, nuevoEstado) {
    // validacion 1: campos obligatorios
    if (datos.cliente === "" || datos.equipo === "" || datos.trabajo === "" || datos.falla === "") {
        alert("Ningún campo obligatorio puede quedar vacío");
        return false;
    }

    // validacion 2: largo minimo
    if (datos.cliente.length < 3 || datos.falla.length < 5) {
        alert("El cliente debe tener mínimo 3 caracteres y la falla mínimo 5");
        return false;
    }

    // validacion 3: sin tecnico el equipo no avanza
    if (datos.tecnico === "" && nuevoEstado !== "Sin asignar") {
        alert("Para marcarlo como " + nuevoEstado + " primero asigna un técnico");
        return false;
    }

    // un equipo entregado ya no se modifica
    if (estadoActual === "Entregado") {
        alert("Este equipo ya fue entregado y no se puede modificar");
        return false;
    }

    // validacion 4: solo se entrega si esta Listo
    if (nuevoEstado === "Entregado" && estadoActual !== "Listo") {
        alert("Solo se puede entregar un equipo que está Listo");
        return false;
    }

    return true;
}


/* ---------- mostrar en la pagina ---------- */

function mostrarTabla() {
    const lista = leerEquipos()
    let filas = ""

    lista.forEach(function (equipo) {
        let tecnico = equipo.tecnico

        if (tecnico === "") {
            tecnico = "—"
        }

        filas += `
            <tr>
                <td>${equipo.numero}</td>
                <td>${equipo.cliente}</td>
                <td>${equipo.equipo}</td>
                <td>${equipo.trabajo}</td>
                <td>${tecnico}</td>
                <td><span class="estadoBadge e${posicionEstado(equipo.estado)}">${equipo.estado}</span></td>
                <td>${equipo.fecha}</td>
                <td><button class="botonSecundario botonChico" type="button" onclick="abrirModal(${equipo.numero})">Gestionar</button></td>
            </tr>
        `
    })

    if (filas === "") {
        filas = `<tr><td colspan="8" class="textoSecundario">No hay equipos para mostrar</td></tr>`
    }

    document.getElementById("tablaReparaciones").innerHTML = filas
}


// en que posicion de ESTADOS esta un estado (0 = Sin asignar ... 5 = Entregado)
function posicionEstado(nombre) {
    let resultado = 0

    ESTADOS.forEach(function (estado, posicion) {
        if (estado === nombre) {
            resultado = posicion
        }
    })

    return resultado;
}

function llenarSelect(select, opciones) {
    opciones.forEach(function (opcion) {
        select.innerHTML += `<option value="${opcion}">${opcion}</option>`
    })
}


/* ---------- datos ---------- */

function leerEquipos() {
    const lista = JSON.parse(localStorage.getItem("reparaciones"))

    if (lista === null) {
        return [];
    }

    return lista;
}

function guardarEquipos(lista) {
    localStorage.setItem("reparaciones", JSON.stringify(lista))
    console.log("Equipos guardados: ", lista);
}

function buscarEquipo(numero) {
    let encontrado = null

    leerEquipos().forEach(function (equipo) {
        if (equipo.numero === numero) {
            encontrado = equipo
        }
    })

    return encontrado;
}

// los tipos de trabajo vienen del modulo de servicios
function leerTrabajos() {
    const servicios = JSON.parse(localStorage.getItem("servicios"))
    const trabajos = []

    if (servicios === null) {
        return ["Mantención y limpieza", "Reparación de consola", "Reparación de PC y notebook", "Diagnóstico"];
    }

    servicios.forEach(function (servicio) {
        trabajos.push(servicio.nombre)
    })

    return trabajos;
}
