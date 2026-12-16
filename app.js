
// 1. Seleccionar los elementos HTML
let importe = document.getElementById("importe");
let boton = document.getElementById("btnCalcular");

let resultadoOriginal = document.getElementById("resultadoOriginal");
let resultadoPorcentaje = document.getElementById("resultadoPorcentaje");
let resultadoDescuento = document.getElementById("resultadoDescuento");
let resultadoTotal = document.getElementById("resultadoTotal");
let mensaje = document.getElementById("mensaje");

// 2. Función para calcular el porcentaje de descuento
function calcularDescuento(precio) {

    let porcentaje = 0;

    if (precio >= 3000) {
        porcentaje = 20;
    }
    else if (precio >= 2000) {
        porcentaje = 15;
    }
    else if (precio >= 1000) {
        porcentaje = 10;
    }
    else {
        porcentaje = 0;
    }

    return porcentaje;
}

// 3. Función para calcular el descuento y el total
function calcularTotal(precio, porcentaje) {

    let descuento = precio * (porcentaje / 100);

    let total = precio - descuento;

    return total;
}

// 4. Detectar el clic del botón
boton.addEventListener("click", function() {

    // Obtener el importe ingresado
    let precio = Number(importe.value);

    // Validar el importe
    if (importe.value === "" || precio <= 0) {

        mensaje.textContent = "Ingrese un importe válido.";
        return;

    }

    // Calcular porcentaje
    let porcentaje = calcularDescuento(precio);

    // Calcular cantidad descontada
    let descuento = precio * (porcentaje / 100);

    // Calcular total a pagar
    let total = calcularTotal(precio, porcentaje);

    // Mostrar resultados
    resultadoOriginal.textContent = "$" + precio.toFixed(2);

    resultadoPorcentaje.textContent = porcentaje + "%";

    resultadoDescuento.textContent = "$" + descuento.toFixed(2);

    resultadoTotal.textContent = "$" + total.toFixed(2);

    mensaje.textContent = "Descuento calculado correctamente.";

});
