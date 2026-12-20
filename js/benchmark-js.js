document.addEventListener("DOMContentLoaded", function () {
    const stage = document.getElementById("benchmark-stage");
    const icon = document.getElementById("stage-icon");
    const title = document.getElementById("stage-title");
    const subtitle = document.getElementById("stage-subtitle");
    const cta = document.getElementById("stage-cta");

    let estado = "inicial"; // inicial, esperando, rojo, resultado, fallo
    let temporizador = null;
    let tiempoInicio = 0;
    let intentos = [];

    function cambiarClaseEstado(clase) {
        stage.classList.remove("state-initial", "state-waiting", "state-ready", "state-result", "state-early");
        stage.classList.add(clase);
    }

    function mostrarInicial() {
        estado = "inicial";
        cambiarClaseEstado("state-initial");
        icon.textContent = "⚡";
        icon.style.fontSize = "56px";
        title.textContent = "Test de Reacción";
        subtitle.textContent = "Cuando la pantalla cambie a color rojo, pulsa lo más rápido que puedas.";
        cta.className = "stage-pill-btn";
        cta.textContent = "Haz clic en cualquier lugar para empezar";
    }

    function empezarEspera() {
        estado = "esperando";
        cambiarClaseEstado("state-waiting");
        icon.textContent = "⏳";
        title.textContent = "Espera al rojo...";
        subtitle.textContent = "No pulses todavía.";
        cta.className = "stage-hint";
        cta.textContent = "Esperando...";

        const retraso = Math.floor(Math.random() * 3000) + 1500;
        temporizador = setTimeout(function () {
            mostrarRojo();
        }, retraso);
    }

    function mostrarRojo() {
        estado = "rojo";
        tiempoInicio = Date.now();
        cambiarClaseEstado("state-ready");
        icon.textContent = "⚡";
        title.textContent = "¡PULSA AHORA!";
        subtitle.textContent = "Haz clic lo más rápido que puedas.";
        cta.className = "stage-hint";
        cta.textContent = "¡Ahora!";
    }

    function mostrarFallo() {
        clearTimeout(temporizador);
        estado = "fallo";
        cambiarClaseEstado("state-early");
        icon.textContent = "⚠️";
        title.textContent = "¡Demasiado pronto!";
        subtitle.textContent = "Has pulsado antes de que se pusiera en rojo.";
        cta.className = "stage-pill-btn";
        cta.textContent = "Haz clic para intentarlo de nuevo";
    }

    function mostrarResultado(ms) {
        estado = "resultado";
        intentos.push(ms);
        actualizarEstadisticas();

        cambiarClaseEstado("state-result");
        icon.textContent = "⏱️";
        title.textContent = ms + " ms";
        subtitle.textContent = "Tu tiempo de reacción ha sido de " + ms + " milisegundos.";
        cta.className = "stage-pill-btn";
        cta.textContent = "Haz clic para volver a intentarlo";
    }

    function actualizarEstadisticas() {
        const statLast = document.getElementById("stat-last");
        const statBest = document.getElementById("stat-best");
        const statAvg = document.getElementById("stat-avg");
        const historyList = document.getElementById("history-list");

        if (intentos.length === 0) {
            statLast.textContent = "—";
            statBest.textContent = "—";
            statAvg.textContent = "—";
            historyList.innerHTML = "<li class='history-empty'>Aún no has completado ningún intento.</li>";
            return;
        }

        const ultimo = intentos[intentos.length - 1];
        const mejor = Math.min(...intentos);
        let suma = 0;
        for (let i = 0; i < intentos.length; i++) {
            suma += intentos[i];
        }
        const media = Math.round(suma / intentos.length);

        statLast.textContent = ultimo + " ms";
        statBest.textContent = mejor + " ms";
        statAvg.textContent = media + " ms";

        historyList.innerHTML = "";
        for (let i = 0; i < intentos.length; i++) {
            historyList.innerHTML += "<li class='history-item'>#" + (i + 1) + ": " + intentos[i] + " ms</li>";
        }
    }

    stage.addEventListener("mousedown", function () {
        if (estado === "inicial" || estado === "resultado" || estado === "fallo") {
            empezarEspera();
        } else if (estado === "esperando") {
            mostrarFallo();
        } else if (estado === "rojo") {
            const ms = Date.now() - tiempoInicio;
            mostrarResultado(ms);
        }
    });

    document.getElementById("btn-reset-stats").addEventListener("click", function () {
        intentos = [];
        actualizarEstadisticas();
    });

    mostrarInicial();
});
