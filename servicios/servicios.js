// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

// servicios generales de DUALSHOCK-LAB (precio 0 = se cotiza al agendar)
const SERVICIOS_INICIALES = [
    {
        nombre: "Mantención y limpieza", precio: 25000, duracion: "1 a 2 horas en consolas", modalidad: "A domicilio",
        descripcion: "Limpieza interna y mantención de consolas, PC y notebooks.",
        incluye: ["Limpieza y cambio de pasta térmica en consola: $25.000", "Mantención de PS5 con metal líquido: $55.000", "Mantención de consola con diagnóstico del lector: $30.000", "Mantención básica de CPU/GPU en PC o notebook: $30.000", "Mantención completa de CPU/GPU en PC o notebook: $45.000"]
    },
    {
        nombre: "Reparación de consola", precio: 50000, duracion: "48 horas", modalidad: "Retiro o taller",
        descripcion: "Reparación de consolas PlayStation con maquinaria.",
        incluye: ["Cambio de HDMI en PS4: $50.000", "Cambio de HDMI en PS5: $65.000", "Reparación con maquinaria", "Retiro y entrega en 48 horas"]
    },
    {
        nombre: "Reparación de PC y notebook", precio: 20000, duracion: "Se coordina al agendar", modalidad: "A domicilio",
        descripcion: "Puesta a punto y cambio de componentes en computadores.",
        incluye: ["Formateo y puesta a punto del equipo: $20.000", "Cambio de disco duro de 1 TB, con instalación y configuración: $60.000"]
    },
    {
        nombre: "Diagnóstico", precio: 0, duracion: "Se coordina al agendar", modalidad: "Se coordina al agendar",
        descripcion: "Revisión del equipo para encontrar la falla antes de repararlo.",
        incluye: ["Revisión de consolas, PC y notebooks", "El diagnóstico del lector está incluido en la mantención de consola con lector"]
    }
];

// posicion del servicio que se esta viendo en el detalle
let servicioSeleccionado = 0;

// si todavia no hay servicios guardados, guardamos los iniciales
if (localStorage.getItem("servicios") === null) {
    guardarServicios(SERVICIOS_INICIALES)
}

mostrarServicios()

document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault()

    const nombre = document.getElementById("nombreServicio").value.trim();
    const precio = document.getElementById("precioServicio").value;
    const plazo = document.getElementById("plazoServicio").value.trim();
    const modalidad = document.getElementById("modalidadSelect").value;
    const descripcion = document.getElementById("descripcionServicio").value.trim();
    const textoIncluye = document.getElementById("incluyeServicio").value.trim();

    console.log("Servicio: ", nombre);
    console.log("Precio: ", precio);

    if (nombre === "" || precio === "" || plazo === "" || modalidad === "" || descripcion === "") {
        alert("campo no puede ser vacio");
        return;
    }

    if (nombre.length < 3) {
        alert("el nombre debe tener minimo 3 caracteres");
        return;
    }

    if (precio <= 0) {
        alert("el precio debe ser mayor a cero");
        return;
    }

    if (textoIncluye === "") {
        alert("escribe al menos una cosa que incluye el servicio");
        return;
    }

    const servicios = leerServicios()
    let repetido = false

    servicios.forEach(function (servicio) {
        if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
            repetido = true
        }
    })

    if (repetido) {
        alert("ese servicio ya existe");
        return;
    }

    // lo que incluye: una cosa por linea, sin lineas vacias
    const incluye = []

    textoIncluye.split("\n").forEach(function (linea) {
        if (linea.trim() !== "") {
            incluye.push(linea.trim())
        }
    })

    const nuevoServicio = {
        nombre: nombre,
        descripcion: descripcion,
        precio: precio,
        duracion: plazo,
        modalidad: modalidad,
        incluye: incluye
    }

    servicios.push(nuevoServicio)
    guardarServicios(servicios)
    alert("Servicio guardado")

    document.getElementById("nombreServicio").value = "";
    document.getElementById("precioServicio").value = "";
    document.getElementById("plazoServicio").value = "";
    document.getElementById("modalidadSelect").value = "";
    document.getElementById("descripcionServicio").value = "";
    document.getElementById("incluyeServicio").value = "";

    servicioSeleccionado = servicios.length - 1
    mostrarServicios()
})




/* leer y guardar en localStorage */

function leerServicios() {
    const lista = JSON.parse(localStorage.getItem("servicios"))

    if (lista === null) {
        return [];
    }

    return lista;
}

function guardarServicios(lista) {
    localStorage.setItem("servicios", JSON.stringify(lista))
    console.log("Servicios guardados: ", lista);
}


/* mostrar los servicios */

function textoPrecio(precio) {
    if (precio <= 0) {
        return "A cotizar";
    }

    return "Desde $" + precio;
}

function mostrarServicios() {
    const servicios = leerServicios()
    let tarjetas = ""

    if (servicios.length === 0) {
        document.getElementById("listaServicios").innerHTML = ""
        document.getElementById("mensajeVacio").style.display = "block"
        document.getElementById("detalleServicio").style.display = "none"
        return;
    }

    document.getElementById("mensajeVacio").style.display = "none"
    document.getElementById("detalleServicio").style.display = "block"

    if (servicioSeleccionado >= servicios.length) {
        servicioSeleccionado = 0
    }

    servicios.forEach(function (servicio, posicion) {
        let clase = "card servicioCard"

        if (posicion === servicioSeleccionado) {
            clase = "card servicioCard seleccionado"
        }

        tarjetas += `
            <div class="${clase}" onclick="verDetalle(${posicion})">
                <h3>${servicio.nombre}</h3>
                <p>${servicio.descripcion}</p>
                <span class="precioDesde">${textoPrecio(servicio.precio)}</span>
            </div>
        `
    })

    document.getElementById("listaServicios").innerHTML = tarjetas

    // detalle del servicio elegido
    const servicio = servicios[servicioSeleccionado]
    let lista = ""

    servicio.incluye.forEach(function (item) {
        lista += `<li>${item}</li>`
    })

    document.getElementById("detalleNombre").innerHTML = servicio.nombre;
    document.getElementById("detalleDescripcion").innerHTML = servicio.descripcion;
    document.getElementById("detallePrecio").innerHTML = textoPrecio(servicio.precio);
    document.getElementById("detallePlazo").innerHTML = servicio.duracion;
    document.getElementById("detalleModalidad").innerHTML = servicio.modalidad;
    document.getElementById("detalleIncluye").innerHTML = lista;
}

function verDetalle(posicion) {
    servicioSeleccionado = posicion
    mostrarServicios()
}
