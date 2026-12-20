$(function () {
    const colorInicial = "#6c2bd9";
    const numInicial = 5;

    const personajes = [
        { nombre: "Lelouch", src: "assets/img/lelouch.png" },
        { nombre: "C.C.", src: "assets/img/cc.png" }
    ];

    let colorActual = colorInicial;

    // Cambia el brillo de un color hex (positivo = mas claro, negativo = mas oscuro)
    function ajustarColor(hex, cantidad) {
        let r = parseInt(hex.slice(1, 3), 16) + cantidad;
        let g = parseInt(hex.slice(3, 5), 16) + cantidad;
        let b = parseInt(hex.slice(5, 7), 16) + cantidad;

        r = Math.max(0, Math.min(255, r));
        g = Math.max(0, Math.min(255, g));
        b = Math.max(0, Math.min(255, b));

        return "rgb(" + r + ", " + g + ", " + b + ")";
    }

    // Cambia el fondo de todas las tarjetas y el tema de la pagina
    function aplicarColor(color) {
        colorActual = color;
        $("#color-hex").text(color.toUpperCase());

        $(".element-stage").css("background-color", color);
        document.documentElement.style.setProperty("--theme-base", color);
        document.documentElement.style.setProperty("--theme-card-bg", color);
        document.documentElement.style.setProperty("--theme-bg", ajustarColor(color, -100));
        document.documentElement.style.setProperty("--theme-bg-alt", ajustarColor(color, -70));
        document.documentElement.style.setProperty("--theme-surface", ajustarColor(color, -50));
        document.documentElement.style.setProperty("--theme-surface-strong", ajustarColor(color, -25));
    }

    function actualizarContador() {
        const total = $(".element-card").length;
        $("#elements-count").text(total);

        if (total === 0) {
            $("#elements-grid").html("<p class='empty-state'>No hay elementos. Añade uno o pulsa Resetear.</p>");
        }
    }

    function crearTarjeta(personaje) {
        const $card = $(`
            <article class="element-card" data-nombre="${personaje.nombre}">
                <div class="element-stage" style="background-color: ${colorActual}">
                    <span class="element-label">${personaje.nombre}</span>
                    <img src="${personaje.src}" alt="${personaje.nombre}">
                </div>
                <div class="element-actions">
                    <button type="button" class="btn-card btn-change">Cambiar</button>
                    <button type="button" class="btn-card btn-delete">Borrar</button>
                </div>
            </article>
        `);
        return $card;
    }

    function anadirElemento(personajeFijo) {
        const $grid = $("#elements-grid");
        $grid.find(".empty-state").remove();

        const indice = Math.floor(Math.random() * personajes.length);
        const personaje = personajeFijo || personajes[indice];

        $grid.append(crearTarjeta(personaje));
        actualizarContador();
    }

    function resetear() {
        $("#elements-grid").empty();
        $("#color-picker").val(colorInicial);
        aplicarColor(colorInicial);

        for (let i = 0; i < numInicial; i++) {
            anadirElemento(personajes[i % personajes.length]);
        }
    }

    // Eventos del formulario
    $("#controls-form").on("submit", function (e) {
        e.preventDefault();
        aplicarColor($("#color-picker").val());
    });

    $("#btn-apply-color").on("click", function () {
        aplicarColor($("#color-picker").val());
    });

    $("#color-picker").on("input", function () {
        $("#color-hex").text($(this).val().toUpperCase());
    });

    $("#btn-add-element").on("click", function () {
        anadirElemento();
    });

    $("#btn-reset").on("click", function () {
        resetear();
    });

    // Boton Cambiar: alterna entre Lelouch y C.C.
    $("#elements-grid").on("click", ".btn-change", function () {
        const $card = $(this).closest(".element-card");
        const nombreActual = $card.attr("data-nombre");

        const nuevo = nombreActual === "Lelouch" ? personajes[1] : personajes[0];

        $card.attr("data-nombre", nuevo.nombre);
        $card.find(".element-label").text(nuevo.nombre);
        $card.find("img").attr("src", nuevo.src).attr("alt", nuevo.nombre);
    });

    // Boton Borrar: elimina el elemento del DOM
    $("#elements-grid").on("click", ".btn-delete", function () {
        $(this).closest(".element-card").remove();
        actualizarContador();
    });

    resetear();
});
