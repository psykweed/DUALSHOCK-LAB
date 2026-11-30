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

if (localStorage.getItem(CLAVE_RESENAS) === null) {
    guardarResenas(RESENAS_INICIALES);
}

mostrarResenas();

document.getElementById("botonAbrirModal").addEventListener("click", function () {
    modalResena.classList.add("abierto");
    modalResena.setAttribute("aria-hidden", "false");
    document.getElementById("nombreResena").focus();
});

document.getElementById("botonCerrarModal").addEventListener("click", cerrarModal);

modalResena.addEventListener("click", function (event) {
    if (event.target === modalResena) {
        cerrarModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalResena.classList.contains("abierto")) {
        cerrarModal();
    }
});

formularioResena.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreResena").value.trim();
    const servicio = document.getElementById("servicioResena").value;
    const opinion = document.getElementById("opinionResena").value.trim();
    const mensaje = document.getElementById("mensajeValidacion");

    if (validarNombre(nombre) === false) {
        mensaje.textContent = "Escribe tu nombre para guardar la calificación.";
        return;
    }

    if (validarOpinion(opinion) === false) {
        mensaje.textContent = "Escribe tu opinión para guardar la calificación.";
        return;
    }

    const resenas = leerResenas();
    resenas.unshift({
        nombre: nombre,
        servicio: servicio || "Servicio técnico",
        opinion: opinion,
        fecha: new Date().toLocaleDateString("es-CL")
    });

    guardarResenas(resenas);
    mostrarResenas();
    formularioResena.reset();
    mensaje.textContent = "";
    cerrarModal();
});

function validarNombre(nombre) {
    return nombre !== "";
}

function validarOpinion(opinion) {
    return opinion !== "";
}

function leerResenas() {
    return JSON.parse(localStorage.getItem(CLAVE_RESENAS));
}

function guardarResenas(resenas) {
    localStorage.setItem(CLAVE_RESENAS, JSON.stringify(resenas));
}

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

function cerrarModal() {
    modalResena.classList.remove("abierto");
    modalResena.setAttribute("aria-hidden", "true");
    document.getElementById("mensajeValidacion").textContent = "";
}
