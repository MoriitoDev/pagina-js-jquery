$(function () {
    const $stage = $("#benchmark-stage");
    const $icon = $("#stage-icon");
    const $title = $("#stage-title");
    const $subtitle = $("#stage-subtitle");
    const $cta = $("#stage-cta");

    let estado = "inicial"; // inicial, esperando, rojo, resultado, fallo
    let temporizador = null;
    let tiempoInicio = 0;
    let intentos = [];

    function cambiarClaseEstado(clase) {
        $stage
            .removeClass("state-initial state-waiting state-ready state-result state-early")
            .addClass(clase);
    }

    function mostrarInicial() {
        estado = "inicial";
        cambiarClaseEstado("state-initial");
        $icon.text("⚡").css("font-size", "56px");
        $title.text("Test de Reacción");
        $subtitle.text("Cuando la pantalla cambie a color rojo, pulsa lo más rápido que puedas.");
        $cta.attr("class", "stage-pill-btn").text("Haz clic en cualquier lugar para empezar");
    }

    function empezarEspera() {
        estado = "esperando";
        cambiarClaseEstado("state-waiting");
        $icon.text("⏳");
        $title.text("Espera al rojo...");
        $subtitle.text("No pulses todavía.");
        $cta.attr("class", "stage-hint").text("Esperando...");

        const retraso = Math.floor(Math.random() * 3000) + 1500;
        temporizador = setTimeout(function () {
            mostrarRojo();
        }, retraso);
    }

    function mostrarRojo() {
        estado = "rojo";
        tiempoInicio = Date.now();
        cambiarClaseEstado("state-ready");
        $icon.text("⚡");
        $title.text("¡PULSA AHORA!");
        $subtitle.text("Haz clic lo más rápido que puedas.");
        $cta.attr("class", "stage-hint").text("¡Ahora!");
    }

    function mostrarFallo() {
        clearTimeout(temporizador);
        estado = "fallo";
        cambiarClaseEstado("state-early");
        $icon.text("⚠️");
        $title.text("¡Demasiado pronto!");
        $subtitle.text("Has pulsado antes de que se pusiera en rojo.");
        $cta.attr("class", "stage-pill-btn").text("Haz clic para intentarlo de nuevo");
    }

    function mostrarResultado(ms) {
        estado = "resultado";
        intentos.push(ms);
        actualizarEstadisticas();

        cambiarClaseEstado("state-result");
        $icon.text("⏱️");
        $title.text(ms + " ms");
        $subtitle.text("Tu tiempo de reacción ha sido de " + ms + " milisegundos.");
        $cta.attr("class", "stage-pill-btn").text("Haz clic para volver a intentarlo");
    }

    function actualizarEstadisticas() {
        if (intentos.length === 0) {
            $("#stat-last").text("—");
            $("#stat-best").text("—");
            $("#stat-avg").text("—");
            $("#history-list").html("<li class='history-empty'>Aún no has completado ningún intento.</li>");
            return;
        }

        const ultimo = intentos[intentos.length - 1];
        const mejor = Math.min(...intentos);
        let suma = 0;
        for (let i = 0; i < intentos.length; i++) {
            suma += intentos[i];
        }
        const media = Math.round(suma / intentos.length);

        $("#stat-last").text(ultimo + " ms");
        $("#stat-best").text(mejor + " ms");
        $("#stat-avg").text(media + " ms");

        $("#history-list").empty();
        for (let i = 0; i < intentos.length; i++) {
            $("#history-list").append("<li class='history-item'>#" + (i + 1) + ": " + intentos[i] + " ms</li>");
        }
    }

    $stage.on("mousedown", function () {
        if (estado === "inicial" || estado === "resultado" || estado === "fallo") {
            empezarEspera();
        } else if (estado === "esperando") {
            mostrarFallo();
        } else if (estado === "rojo") {
            const ms = Date.now() - tiempoInicio;
            mostrarResultado(ms);
        }
    });

    $("#btn-reset-stats").on("click", function () {
        intentos = [];
        actualizarEstadisticas();
    });

    mostrarInicial();
});
