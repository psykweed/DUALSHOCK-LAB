// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

// horas que se pueden elegir para el horario de trabajo (bloques de 1 hora)
const HORAS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

const modalRegistro = document.getElementById("modalRegistro");
const modalHorario = document.getElementById("modalHorario");
const campoDesde = document.getElementById("horaDesde");
const campoHasta = document.getElementById("horaHasta");

// leemos los tecnicos guardados (clave "tecnicos")
// cada tecnico es: { nombre, correo, telefono, especialidad, horario }
// horario es null o { fecha, desde, hasta }
let tecnicos = JSON.parse(localStorage.getItem("tecnicos"));

if (tecnicos === null) {
    tecnicos = []
}

// posicion del tecnico al que le estamos agregando el horario
let tecnicoElegido = 0;

llenarHoras()
mostrarTabla()

// ABRIR Y CERRAR MODAL DE REGISTRO
document.getElementById("botonAbrirRegistro").addEventListener("click", function () {
    modalRegistro.style.display = "flex"
});

document.getElementById("botonCerrarRegistro").addEventListener("click", function () {
    modalRegistro.style.display = "none"
});

// CERRAR MODAL DE HORARIO
document.getElementById("botonCerrarHorario").addEventListener("click", function () {
    modalHorario.style.display = "none"
});

// GUARDAR TECNICO
document.getElementById("botonGuardarRegistro").addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const telefono = document.getElementById("telefono").value.trim();
    const especialidad = document.getElementById("especialidad").value;

    // validacion 1: ningun campo vacio
    if (nombre === "" || correo === "" || telefono === "" || especialidad === "") {
        alert("campo no puede ser vacio");
        return;
    }

    // validacion 2: nombre de minimo 3 letras
    if (nombre.length < 3) {
        alert("el nombre debe tener minimo 3 caracteres");
        return;
    }

    // validacion 3: el correo debe tener @ y punto
    if (!correo.includes("@") || !correo.includes(".")) {
        alert("el correo no es valido (ejemplo: ana@correo.cl)");
        return;
    }

    // validacion 4: el telefono debe ser un numero de 9 digitos
    if (isNaN(telefono) || telefono.length !== 9) {
        alert("el telefono debe tener 9 numeros");
        return;
    }

    // validacion 5: no puede haber dos tecnicos con el mismo correo
    let repetido = false

    tecnicos.forEach(function (item) {
        if (item.correo === correo) {
            repetido = true
        }
    })

    if (repetido) {
        alert("ya existe un tecnico con ese correo");
        return;
    }

    tecnicos.push({ nombre: nombre, correo: correo, telefono: telefono, especialidad: especialidad, horario: null })
    localStorage.setItem("tecnicos", JSON.stringify(tecnicos))
    alert("Técnico registrado")

    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("especialidad").value = "";
    modalRegistro.style.display = "none"
    mostrarTabla()
});

// GUARDAR HORARIO DEL DIA
document.getElementById("botonGuardarHorario").addEventListener("click", function () {
    const desde = campoDesde.value;
    const hasta = campoHasta.value;

    // validacion 1: hay que elegir las dos horas
    if (desde === "" || hasta === "") {
        alert("debes elegir la hora de inicio y la de termino");
        return;
    }

    // validacion 2: la hora de termino tiene que ser despues de la de inicio
    if (HORAS.indexOf(hasta) <= HORAS.indexOf(desde)) {
        alert("la hora de termino debe ser despues de la hora de inicio");
        return;
    }

    tecnicos[tecnicoElegido].horario = { fecha: fechaDeHoy(), desde: desde, hasta: hasta }
    localStorage.setItem("tecnicos", JSON.stringify(tecnicos))
    alert("Horario guardado")

    modalHorario.style.display = "none"
    mostrarTabla()
});

// llena las dos listas de horas del modal de horario
function llenarHoras() {
    let opciones = '<option value="">Seleccione</option>'

    HORAS.forEach(function (hora) {
        opciones += `<option value="${hora}">${hora}</option>`
    })

    campoDesde.innerHTML = opciones
    campoHasta.innerHTML = opciones
}

// fecha de hoy como texto AAAA-MM-DD
function fechaDeHoy() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return hoy.getFullYear() + "-" + mes + "-" + dia;
}

// abre el modal de horario para el tecnico de esa posicion
function abrirHorario(posicion) {
    tecnicoElegido = posicion
    document.getElementById("textoTecnico").innerText = tecnicos[posicion].nombre + " (" + fechaDeHoy() + ")"
    campoDesde.value = ""
    campoHasta.value = ""
    modalHorario.style.display = "flex"
}

// devuelve las horas disponibles de hoy del tecnico: una por cada bloque de 1 hora
// ejemplo: desde 09:00 hasta 12:00 -> 09:00, 10:00, 11:00
function horasDelDia(tecnico) {
    if (tecnico.horario === null || tecnico.horario.fecha !== fechaDeHoy()) {
        return []
    }

    const inicio = HORAS.indexOf(tecnico.horario.desde)
    const fin = HORAS.indexOf(tecnico.horario.hasta)

    return HORAS.slice(inicio, fin)
}

function mostrarTabla() {
    let filas = ""

    if (tecnicos.length === 0) {
        filas = '<tr><td colspan="6" class="sinHorario">Aún no hay técnicos registrados</td></tr>'
    }

    tecnicos.forEach(function (item, posicion) {
        const horas = horasDelDia(item)
        let textoHoras = '<span class="sinHorario">Sin horario hoy</span>'

        if (horas.length > 0) {
            textoHoras = ""
            horas.forEach(function (hora) {
                textoHoras += `<span class="hora">${hora}</span>`
            })
        }

        filas += `
            <tr>
                <td>${item.nombre}</td>
                <td>${item.correo}</td>
                <td>${item.telefono}</td>
                <td>${item.especialidad}</td>
                <td>${textoHoras}</td>
                <td><button class="botonSecundario" type="button" onclick="abrirHorario(${posicion})">Agregar horario</button></td>
            </tr>
        `
    })

    document.getElementById("tablaTecnicos").innerHTML = filas
}
