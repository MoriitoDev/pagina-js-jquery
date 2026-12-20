document.addEventListener("DOMContentLoaded", function () {
    const colorInicial = "#6c2bd9";
    const numInicial = 5;

    const personajes = [
        { nombre: "Lelouch", src: "assets/img/lelouch.png" },
        { nombre: "C.C.", src: "assets/img/cc.png" }
    ];

    const grid = document.getElementById("elements-grid");
    const colorPicker = document.getElementById("color-picker");
    const colorHex = document.getElementById("color-hex");
    const contador = document.getElementById("elements-count");

    let colorActual = colorInicial;

    // Cambia el brillo de un color hex (positivo = mas claro, negativo = mas oscuro) - Debo decir que esto me lo ha dicho Gemini porque no tenía ni idea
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
        colorHex.textContent = color.toUpperCase();

        const fondos = document.querySelectorAll(".element-stage");
        fondos.forEach(function (fondo) {
            fondo.style.backgroundColor = color;
        });

        document.documentElement.style.setProperty("--theme-base", color);
        document.documentElement.style.setProperty("--theme-card-bg", color);
        document.documentElement.style.setProperty("--theme-bg", ajustarColor(color, -100));
        document.documentElement.style.setProperty("--theme-bg-alt", ajustarColor(color, -70));
        document.documentElement.style.setProperty("--theme-surface", ajustarColor(color, -50));
        document.documentElement.style.setProperty("--theme-surface-strong", ajustarColor(color, -25));
    }

    function actualizarContador() {
        const total = grid.querySelectorAll(".element-card").length;
        contador.textContent = total;

        if (total === 0) {
            grid.innerHTML = "<p class='empty-state'>No hay elementos. Añade uno o pulsa Resetear.</p>";
        }
    }

    function crearTarjeta(personaje) {
        const card = document.createElement("article");
        card.className = "element-card";
        card.dataset.nombre = personaje.nombre;

        card.innerHTML = `
            <div class="element-stage" style="background-color: ${colorActual}">
                <span class="element-label">${personaje.nombre}</span>
                <img src="${personaje.src}" alt="${personaje.nombre}">
            </div>
            <div class="element-actions">
                <button type="button" class="btn-card btn-change">Cambiar</button>
                <button type="button" class="btn-card btn-delete">Borrar</button>
            </div>
        `;

        return card;
    }

    function anadirElemento(personajeFijo) {
        const vacio = grid.querySelector(".empty-state");
        if (vacio) {
            vacio.remove();
        }

        const indice = Math.floor(Math.random() * personajes.length);
        const personaje = personajeFijo || personajes[indice];

        grid.appendChild(crearTarjeta(personaje));
        actualizarContador();
    }

    function resetear() {
        grid.innerHTML = "";
        colorPicker.value = colorInicial;
        aplicarColor(colorInicial);

        for (let i = 0; i < numInicial; i++) {
            anadirElemento(personajes[i % personajes.length]);
        }
    }

    // Eventos del formulario
    document.getElementById("controls-form").addEventListener("submit", function (e) {
        e.preventDefault();
        aplicarColor(colorPicker.value);
    });

    document.getElementById("btn-apply-color").addEventListener("click", function () {
        aplicarColor(colorPicker.value);
    });

    colorPicker.addEventListener("input", function () {
        colorHex.textContent = colorPicker.value.toUpperCase();
    });

    document.getElementById("btn-add-element").addEventListener("click", function () {
        anadirElemento();
    });

    document.getElementById("btn-reset").addEventListener("click", function () {
        resetear();
    });

    // Delegacion de eventos para los botones Cambiar y Borrar
    grid.addEventListener("click", function (e) {
        const card = e.target.closest(".element-card");
        if (!card) return;

        if (e.target.classList.contains("btn-change")) {
            const nombreActual = card.dataset.nombre;
            const nuevo = nombreActual === "Lelouch" ? personajes[1] : personajes[0];

            card.dataset.nombre = nuevo.nombre;
            card.querySelector(".element-label").textContent = nuevo.nombre;

            const img = card.querySelector("img");
            img.src = nuevo.src;
            img.alt = nuevo.nombre;
        }

        if (e.target.classList.contains("btn-delete")) {
            card.remove();
            actualizarContador();
        }
    });

    resetear();
});
