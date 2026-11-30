const CLAVE_RESENAS = "resenas";

const RESENAS_INICIALES = [
    {
        nombre: "jesus cifuentes",
        servicio: "Mantención y limpieza",
        opinion: "Dejaron mi consola limpia y funcionando perfecto. Muy buena atención.",
        fecha: "24-11-2026"
    },
    {
        nombre: "absalom abarca",
        servicio: "Reparación de consola",
        opinion: "Me explicaron el problema con claridad y la reparación quedó excelente.",
        fecha: "26-11-2026"
    },
    {
        nombre: "nicolas fuentes",
        servicio: "Diagnóstico",
        opinion: "Servicio rápido y amable. Recomiendo DUALSHOCK-LAB.",
        fecha: "28-11-2026"
    }
];

const modalResena = document.getElementById("modal");
const formularioResena = document.getElementById("formularioResena");

// guardar las resenas iniciales si no existen datos
if (localStorage.getItem(CLAVE_RESENAS) === null) {
    guardarResenas(RESENAS_INICIALES);
}

mostrarResenas();

// abrir el modal
document.getElementById("botonAbrirModal").addEventListener("click", function () {
    modalResena.classList.add("abierto");
    modalResena.setAttribute("aria-hidden", "false");
    document.getElementById("nombreResena").focus();
});

// cerrar el modal con el boton
document.getElementById("botonCerrarModal").addEventListener("click", cerrarModal);

// cerrar el modal al presionar fuera
modalResena.addEventListener("click", function (event) {
    if (event.target === modalResena) {
        cerrarModal();
    }
});

// cerrar el modal con escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalResena.classList.contains("abierto")) {
        cerrarModal();
    }
});

// guardar una nueva resena
formularioResena.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreResena").value.trim();
    const servicio = document.getElementById("servicioResena").value;
    const opinion = document.getElementById("opinionResena").value.trim();

    // validar que el nombre no este vacio
    if (nombre === "") {
        alert("Debes ingresar tu nombre.");
        return;
    }

    // validar la cantidad de caracteres del nombre
    if (validarNombre(nombre) === false) {
        alert("El nombre debe tener al menos 3 caracteres.");
        return;
    }

    // validar que seleccione un servicio
    if (validarServicio(servicio) === false) {
        alert("Debes seleccionar un tipo de servicio.");
        return;
    }

    // validar que la opinion no este vacia
    if (opinion === "") {
        alert("Debes escribir una opinión.");
        return;
    }

    // validar la cantidad de caracteres de la opinion
    if (validarOpinion(opinion) === false) {
        alert("La opinión debe tener entre 10 y 300 caracteres.");
        return;
    }

    // agregar la nueva resena
    const resenas = leerResenas();

    resenas.unshift({
        nombre: nombre,
        servicio: servicio,
        opinion: opinion,
        fecha: new Date().toLocaleDateString("es-CL")
    });

    // guardar y mostrar las resenas
    guardarResenas(resenas);
    mostrarResenas();

    // limpiar el formulario y cerrar el modal
    formularioResena.reset();
    cerrarModal();

    // mensaje de confirmacion
    alert("¡Reseña guardada correctamente! Gracias por tu opinión.");
});

// validar nombre
function validarNombre(nombre) {
    return nombre.length >= 3;
}

// validar servicio
function validarServicio(servicio) {
    return servicio !== "";
}

// validar opinion
function validarOpinion(opinion) {
    return opinion.length >= 10 && opinion.length <= 300;
}

// recuperar las resenas del local storage
function leerResenas() {
    return JSON.parse(localStorage.getItem(CLAVE_RESENAS));
}

// guardar las resenas en el local storage
function guardarResenas(resenas) {
    localStorage.setItem(CLAVE_RESENAS, JSON.stringify(resenas));
}

// mostrar las tarjetas de las resenas
function mostrarResenas() {
    const lista = document.getElementById("listaResenas");
    lista.textContent = "";

    leerResenas().forEach(function (resena) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "card tarjetaResena";

        const nombre = document.createElement("h2");
        nombre.textContent = resena.nombre;

        const estrellas = document.createElement("div");
        estrellas.className = "estrellasResena";
        estrellas.setAttribute("aria-label", "5 de 5 estrellas");
        estrellas.textContent = "★★★★★";

        const servicio = document.createElement("div");
        servicio.className = "servicioResena";
        servicio.textContent = resena.servicio;

        const opinion = document.createElement("p");
        opinion.textContent = resena.opinion;

        const fecha = document.createElement("div");
        fecha.className = "fechaResena";
        fecha.textContent = resena.fecha;

        tarjeta.append(nombre, estrellas, servicio, opinion, fecha);
        lista.appendChild(tarjeta);
    });
}

// cerrar el modal
function cerrarModal() {
    modalResena.classList.remove("abierto");
    modalResena.setAttribute("aria-hidden", "true");
    document.getElementById("mensajeValidacion").textContent = "";
}