function calcular() {
    // Obtener valores
    let horas = parseFloat(document.getElementById("horas").value);
    let costo = parseFloat(document.getElementById("costo").value);

    if (isNaN(horas) || isNaN(costo)) {
        alert("Por favor ingresa horas y costo válidos.");
        return;
    }

    // Calcular horas normales y extras
    let horasNormales = Math.min(horas, 40);
    let horasExtras = Math.max(horas - 40, 0);

    // Calcular subtotal
    let subtotal = (horasNormales * costo) + (horasExtras * costo * 1.5);

    // Calcular ISPT (10%)
    let ispt = subtotal * 0.10;

    // Monto a pagar
    let pago = subtotal - ispt;

    // Mostrar resultados
    document.getElementById("horasNormales").value = horasNormales.toFixed(2);
    document.getElementById("horasExtras").value = horasExtras.toFixed(2);
    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("ispt").value = ispt.toFixed(2);
    document.getElementById("pago").value = pago.toFixed(2);
}
