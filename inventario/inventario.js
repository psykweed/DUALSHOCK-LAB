// si no hay sesion volvemos al login
const sesion = localStorage.getItem("sesion");

if (sesion === null) {
    window.location = "../login/login.html"
}

document.getElementById("cerrarSesion").addEventListener("click", function () {
    localStorage.removeItem("sesion")
});

// inventario muestra los productos enviados desde "Ingresar producto"
// (clave "productos", cada uno es { nombre, sku, categoria, cantidad, precio })

const formularioEdicion = document.getElementById("formularioEdicion");

// posicion del producto que se esta editando (-1 = ninguno)
let posicionEdicion = -1;

mostrarInventario();

document.getElementById("botonIngresar").addEventListener("click", function () {
    window.location = "../productos/ingresoProducto.html"
});

document.getElementById("botonCancelarEdicion").addEventListener("click", cerrarEdicion);


function obtenerProductos() {
    const lista = JSON.parse(localStorage.getItem("productos"))

    if (lista === null) {
        return [];
    }

    return lista;
}

// dibuja la tabla con todos los productos
function mostrarInventario() {
    const productos = obtenerProductos();
    let filas = ""

    productos.forEach(function (producto, posicion) {
        filas += `
            <tr>
                <td>${producto.sku}</td>
                <td>${producto.nombre}</td>
                <td>${producto.categoria}</td>
                <td>${producto.cantidad}</td>
                <td>$${producto.precio}</td>
                <td>$${producto.cantidad * producto.precio}</td>
                <td><button class="botonTabla" onclick="abrirEdicion(${posicion})">Editar</button></td>
            </tr>
        `
    })

    if (productos.length === 0) {
        filas = `<tr><td colspan="7" class="textoSecundario">Aún no hay productos en el inventario. Ingresa el primero con el botón "Ingresar producto"</td></tr>`
    }

    document.getElementById("tablaInventario").innerHTML = filas
    console.log("Productos en inventario: ", productos.length);
}


/* ---------- editar ---------- */

// llena el formulario con los datos del producto y lo muestra
function abrirEdicion(posicion) {
    const producto = obtenerProductos()[posicion];

    document.getElementById("editNombre").value = producto.nombre;
    document.getElementById("editSku").value = producto.sku;
    document.getElementById("editCategoria").value = producto.categoria;
    document.getElementById("editCantidad").value = producto.cantidad;
    document.getElementById("editPrecio").value = producto.precio;

    posicionEdicion = posicion
    formularioEdicion.style.display = "block"
    window.scrollTo(0, 0)
}

// oculta el formulario de edicion
function cerrarEdicion() {
    formularioEdicion.style.display = "none"
    posicionEdicion = -1
}

formularioEdicion.addEventListener("submit", function (event) {
    event.preventDefault()

    const nombre = document.getElementById("editNombre").value.trim();
    const sku = document.getElementById("editSku").value.trim();
    const categoria = document.getElementById("editCategoria").value;
    const cantidad = document.getElementById("editCantidad").value;
    const precio = document.getElementById("editPrecio").value;

    if (validarEdicion(nombre, sku, categoria, cantidad, precio) === false) {
        return;
    }

    const productos = obtenerProductos();
    productos[posicionEdicion] = { nombre: nombre, sku: sku, categoria: categoria, cantidad: cantidad, precio: precio }

    localStorage.setItem("productos", JSON.stringify(productos))
    console.log("Producto editado: ", productos[posicionEdicion]);

    cerrarEdicion()
    mostrarInventario();
    alert("Producto actualizado")
})

// los mismos criterios de ingresar producto, devuelve true si esta todo bien
function validarEdicion(nombre, sku, categoria, cantidad, precio) {
    if (nombre === "" || sku === "" || categoria === "" || cantidad === "" || precio === "") {
        alert("Ningún campo puede quedar vacío");
        return false;
    }

    if (nombre.length < 3) {
        alert("El nombre debe tener mínimo 3 caracteres");
        return false;
    }

    if (nombre.toLowerCase() === sku.toLowerCase()) {
        alert("El nombre y el SKU no pueden ser iguales");
        return false;
    }

    if (cantidad <= 0 || cantidad.includes(".")) {
        alert("La cantidad debe ser un número entero mayor a cero");
        return false;
    }

    if (precio <= 0) {
        alert("El precio debe ser mayor a cero");
        return false;
    }

    // el sku no puede estar en OTRO producto (el que se edita puede quedarse con el suyo)
    let repetido = false

    obtenerProductos().forEach(function (producto, posicion) {
        if (posicion !== posicionEdicion && producto.sku.toLowerCase() === sku.toLowerCase()) {
            repetido = true
        }
    })

    if (repetido) {
        alert("Ese SKU ya existe en otro producto");
        return false;
    }

    return true;
}

