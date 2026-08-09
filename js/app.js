let saldo = 12500;
let profesionalSeleccionado = "";
let precioSeleccionado = 0;
let medioPago = "mp";

function formatoPesos(numero) {
    return "$" + Number(numero).toLocaleString("es-AR");
}

function actualizarSaldo() {
    document.getElementById("saldo").textContent = formatoPesos(saldo);
    document.getElementById("saldoModal").textContent = formatoPesos(saldo);
}

function buscar() {
    const zona = document.getElementById("busqueda").value.trim();

    if (!zona) {
        alert("Escribí una zona.");
        return;
    }

    alert("Buscando personas disponibles en " + zona + "...");
}

function login() {
    alert("Sistema de registro e inicio de sesión próximamente.");
}

function publicar() {
    const nombre = document.getElementById("nombre").value.trim();
    const zona = document.getElementById("zona").value.trim();
    const horas = Number(document.getElementById("horas").value);

    if (!nombre || !zona || !horas || horas < 1) {
        alert("Completá nombre, zona y horas.");
        return;
    }

    alert(
        "¡Solicitud publicada!\\n\\n" +
        "Cliente: " + nombre + "\\n" +
        "Zona: " + zona + "\\n" +
        "Horas: " + horas
    );
}

function abrirPago(nombre, precio) {
    profesionalSeleccionado = nombre;
    precioSeleccionado = precio;

    document.getElementById("profesional").textContent = nombre;
    document.getElementById("total").textContent = formatoPesos(precio);

    medioPago = "mp";
    document.getElementById("modalMP").classList.add("active");
    document.getElementById("modalWallet").classList.remove("active");

    actualizarSaldo();
    document.getElementById("modalPago").style.display = "flex";
}

function cerrarPago() {
    document.getElementById("modalPago").style.display = "none";
}

function medioModal(tipo) {
    medioPago = tipo;

    document.getElementById("modalMP").classList.toggle("active", tipo === "mp");
    document.getElementById("modalWallet").classList.toggle("active", tipo === "wallet");
}

function confirmarPago() {
    if (medioPago === "wallet") {
        if (saldo < precioSeleccionado) {
            alert(
                "No tenés saldo suficiente en tu Billetera LimpiaYa.\\n\\n" +
                "Saldo: " + formatoPesos(saldo) + "\\n" +
                "Necesitás: " + formatoPesos(precioSeleccionado)
            );
            return;
        }

        saldo -= precioSeleccionado;
        actualizarSaldo();

        alert(
            "¡Pago realizado!\\n\\n" +
            "Profesional: " + profesionalSeleccionado + "\\n" +
            "Monto: " + formatoPesos(precioSeleccionado) + "\\n\\n" +
            "Tu servicio quedó reservado."
        );

        cerrarPago();
        return;
    }

    if (medioPago === "mp") {
        alert(
            "Mercado Pago\\n\\n" +
            "En el prototipo, este paso está simulado.\\n\\n" +
            "En producción, acá se abriría el checkout real de Mercado Pago."
        );
        cerrarPago();
        return;
    }

    if (medioPago === "tarjeta") {
        alert(
            "Pago con tarjeta\\n\\n" +
            "En el prototipo, este paso está simulado."
        );
        cerrarPago();
    }
}

function seleccionarPago(elemento, tipo) {
    document.querySelectorAll(".payment-option").forEach(el => {
        el.classList.remove("active");
    });

    elemento.classList.add("active");
    medioPago = tipo;
}

function cargarSaldo() {
    const monto = prompt("¿Cuánto querés cargar en tu Billetera LimpiaYa?");

    if (monto === null) return;

    const cantidad = Number(monto);

    if (!Number.isFinite(cantidad) || cantidad <= 0) {
        alert("Ingresá un monto válido.");
        return;
    }

    alert(
        "Mercado Pago\\n\\n" +
        "En producción, se abriría el checkout de Mercado Pago para completar la carga."
    );

    // Simulación para el prototipo.
    saldo += cantidad;
    actualizarSaldo();

    alert("Carga simulada correctamente: " + formatoPesos(cantidad));
}

window.addEventListener("click", function(event) {
    const modal = document.getElementById("modalPago");

    if (event.target === modal) {
        cerrarPago();
    }
});

actualizarSaldo();
