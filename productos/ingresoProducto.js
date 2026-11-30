// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

mostrarIngresos()

document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault()

    const nombre = document.getElementById("nombreProducto").value.trim();
    const sku = document.getElementById("skuProducto").value.trim();
    const categoria = document.getElementById("categoriaSelect").value;
    const cantidad = document.getElementById("cantidadProducto").value;
    const precio = document.getElementById("precioProducto").value;

    console.log("Producto: ", nombre, " SKU: ", sku);

    if (nombre === "" || sku === "" || categoria === "" || cantidad === "" || precio === "") {
        alert("campo no puede ser vacio");
        return;
    }

    if (nombre.length < 3) {
        alert("el nombre debe tener minimo 3 caracteres");
        return;
    }

    if (nombre.toLowerCase() === sku.toLowerCase()) {
        alert("nombre y sku no pueden ser iguales");
        return;
    }

    if (cantidad <= 0 || precio <= 0) {
        alert("la cantidad y el precio deben ser mayores a cero");
        return;
    }

    if (skuRepetido(sku)) {
        alert("el sku ya existe en el inventario o en otro ingreso pendiente");
        return;
    }

    const ingresos = leerLista("ingresos")

    ingresos.push({
        nombre: nombre,
        sku: sku,
        categoria: categoria,
        cantidad: cantidad,
        precio: precio,
        fecha: new Date().toLocaleDateString("es-CL"),
        usuario: sesion,
        estado: "Pendiente"
    })

    guardarLista("ingresos", ingresos)
    alert("Ingreso guardado, queda pendiente de enviar al inventario")

    document.getElementById("nombreProducto").value = "";
    document.getElementById("skuProducto").value = "";
    document.getElementById("categoriaSelect").value = "";
    document.getElementById("cantidadProducto").value = "";
    document.getElementById("precioProducto").value = "";
    mostrarIngresos()
})


function leerLista(clave) {
    const lista = JSON.parse(localStorage.getItem(clave))

    if (lista === null) {
        return [];
    }

    return lista;
}

function guardarLista(clave, lista) {
    localStorage.setItem(clave, JSON.stringify(lista))
    console.log("Guardado en " + clave + ": ", lista);
}

// tabla de ingresos, los mas nuevos arriba
function mostrarIngresos() {
    let filas = ""

    leerLista("ingresos").forEach(function (ingreso, posicion) {
        let clase = "enInventario"
        let accion = `<a href="../inventario/inventario.html">Ver en inventario</a>`

        if (ingreso.estado === "Pendiente") {
            clase = "pendiente"
            accion = `<button type="button" class="botonTabla botonEnviar" onclick="enviarAInventario(${posicion})">Enviar a inventario</button>`
        }

        // la fila nueva va antes de las otras
        filas = `
            <tr>
                <td>${ingreso.sku}</td>
                <td>${ingreso.nombre}</td>
                <td>${ingreso.categoria}</td>
                <td>${ingreso.cantidad}</td>
                <td>$${ingreso.precio}</td>
                <td>${ingreso.fecha}</td>
                <td><span class="estado ${clase}">${ingreso.estado}</span></td>
                <td>${accion}</td>
            </tr>
        ` + filas
    })

    if (filas === "") {
        filas = `<tr><td colspan="8" class="textoSecundario">Aún no hay ingresos</td></tr>`
    }

    document.getElementById("tablaIngresos").innerHTML = filas
}

// pasa el ingreso a la lista "productos" (inventario) y lo marca como enviado
function enviarAInventario(posicion) {
    const ingresos = leerLista("ingresos")
    const productos = leerLista("productos")
    const ingreso = ingresos[posicion]

    if (skuEnInventario(ingreso.sku)) {
        alert("el sku ya existe en el inventario, no se puede enviar");
        return;
    }

    productos.push({
        nombre: ingreso.nombre,
        sku: ingreso.sku,
        categoria: ingreso.categoria,
        cantidad: ingreso.cantidad,
        precio: ingreso.precio
    })

    ingresos[posicion].estado = "En inventario"
    guardarLista("productos", productos)
    guardarLista("ingresos", ingresos)
    alert("Producto enviado al inventario")
    mostrarIngresos()
}

function skuEnInventario(sku) {
    let existe = false

    leerLista("productos").forEach(function (producto) {
        if (producto.sku.toLowerCase() === sku.toLowerCase()) {
            existe = true
        }
    })

    return existe;
}

// true si el sku esta en el inventario o en un ingreso pendiente
function skuRepetido(sku) {
    let repetido = skuEnInventario(sku)

    leerLista("ingresos").forEach(function (ingreso) {
        if (ingreso.estado === "Pendiente" && ingreso.sku.toLowerCase() === sku.toLowerCase()) {
            repetido = true
        }
    })

    return repetido;
}
