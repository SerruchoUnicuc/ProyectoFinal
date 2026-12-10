// Variables principales del juego
let numeroSecreto;
let cantidadIntentos = 0;
let pistasExtra = 0;
let limiteInferior = 1;
let limiteSuperior = 100;
let juegoTerminado = false;

const puntuacionElemento = document.getElementById("puntuacion");
const intentosElemento = document.getElementById("intentos");
const pistasElemento = document.getElementById("pistas");
const numeroUsuario = document.getElementById("numeroUsuario");
const mensaje = document.getElementById("mensaje");
const listaPistas = document.getElementById("listaPistas");
const pistaInicial = document.getElementById("pistaInicial");
const btnAdivinar = document.getElementById("btnAdivinar");
const btnPista = document.getElementById("btnPista");
const btnReiniciar = document.getElementById("btnReiniciar");


function iniciarJuego() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    cantidadIntentos = 0;
    pistasExtra = 0;
    limiteInferior = 1;
    limiteSuperior = 100;
    juegoTerminado = false;

    actualizarEstadisticas();
    listaPistas.innerHTML = "";
    pistaInicial.textContent = crearPista();
    listaPistas.appendChild(pistaInicial);

    mensaje.textContent = "¡Tu primera pista está lista! Introduce un número.";
    mensaje.className = "mensaje";
    numeroUsuario.value = "";
    numeroUsuario.disabled = false;
    btnAdivinar.disabled = false;
    btnPista.disabled = false;
    btnPista.hidden = false;
    btnReiniciar.hidden = true;
    numeroUsuario.focus();
}

function crearPista() {
    const puntoMedio = Math.floor((limiteInferior + limiteSuperior) / 2);

    if (numeroSecreto <= puntoMedio) {
        limiteSuperior = puntoMedio;
        return `El número secreto es menor o igual que ${puntoMedio}.`;
    } else {
        limiteInferior = puntoMedio + 1;
        return `El número secreto es mayor que ${puntoMedio}.`;
    }
}

function actualizarEstadisticas() {
    const puntos = Math.max(0, 100 - (pistasExtra * 10));
    puntuacionElemento.textContent = puntos;
    intentosElemento.textContent = cantidadIntentos;
    pistasElemento.textContent = pistasExtra;
}

function adivinarNumero() {
    if (juegoTerminado) return;

    const valor = Number(numeroUsuario.value);

    if (numeroUsuario.value.trim() === "" || !Number.isInteger(valor) || valor < 1 || valor > 100) {
        mensaje.textContent = "Ingresa un número entero entre 1 y 100.";
        mensaje.className = "mensaje error";
        return;
    }

    cantidadIntentos++;
    intentosElemento.textContent = cantidadIntentos;

    if (valor === numeroSecreto) {
        terminarJuego(true);
    } else if (valor < numeroSecreto) {
        mensaje.textContent = "¡El número secreto es más grande! Intenta otra vez.";
        mensaje.className = "mensaje";
    } else {
        mensaje.textContent = "¡El número secreto es más pequeño! Intenta otra vez.";
        mensaje.className = "mensaje";
    }

    numeroUsuario.value = "";
    numeroUsuario.focus();
}

function solicitarPista() {
    if (juegoTerminado) return;

    if (limiteInferior === limiteSuperior) {
        mensaje.textContent = "Las pistas ya redujeron el rango a un solo número. ¡Intenta adivinarlo!";
        mensaje.className = "mensaje";
        return;
    }

    pistasExtra++;
    const nuevaPista = document.createElement("li");
    nuevaPista.textContent = crearPista();
    listaPistas.appendChild(nuevaPista);

    actualizarEstadisticas();

    if (limiteInferior === limiteSuperior) {
        btnPista.disabled = true;
        mensaje.textContent = "¡Ya tienes toda la información necesaria para encontrarlo!";
    } else {
        mensaje.textContent = "Pista añadida. Recuerda que has perdido 10 puntos.";
    }
    mensaje.className = "mensaje";
}

function terminarJuego(gano) {
    juegoTerminado = true;
    numeroUsuario.disabled = true;
    btnAdivinar.disabled = true;
    btnPista.disabled = true;
    btnPista.hidden = true;
    btnReiniciar.hidden = false;

    if (gano) {
        const puntosFinales = Math.max(0, 100 - (pistasExtra * 10));
        mensaje.textContent = `¡Correcto! El número era ${numeroSecreto}. Lo adivinaste en ${cantidadIntentos} intento(s) y obtuviste ${puntosFinales} puntos.`;
        mensaje.className = "mensaje exito";
    }
}

btnAdivinar.addEventListener("click", adivinarNumero);
btnPista.addEventListener("click", solicitarPista);
btnReiniciar.addEventListener("click", iniciarJuego);

numeroUsuario.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        adivinarNumero();
    }
});

iniciarJuego();
