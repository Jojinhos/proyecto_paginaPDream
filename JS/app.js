document.addEventListener("DOMContentLoaded", () => {
    // 1. Menú lateral / hamburguesa
    const botonMenu = document.querySelector(".boton-menu");
    const menuLateral = document.getElementById("menu-lateral");
    const fondoOscuro = document.getElementById("fondo-oscuro");
    const botonCerrar = document.getElementById("cerrar-menu");

    function abrirMenu() {
        if (!menuLateral || !fondoOscuro || !botonMenu) return;
        menuLateral.classList.add("abierto");
        fondoOscuro.classList.add("activo");
        botonMenu.setAttribute("aria-expanded", "true");
        if (botonCerrar) botonCerrar.focus();
    }

    function cerrarMenu(devolverFoco = false) {
        if (!menuLateral || !fondoOscuro || !botonMenu) return;
        menuLateral.classList.remove("abierto");
        fondoOscuro.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
        if (devolverFoco) botonMenu.focus();
    }

    if (botonMenu) botonMenu.addEventListener("click", abrirMenu);
    if (botonCerrar) botonCerrar.addEventListener("click", () => cerrarMenu(true));
    if (fondoOscuro) fondoOscuro.addEventListener("click", () => cerrarMenu(false));

    if (menuLateral) {
        menuLateral.querySelectorAll("a").forEach((enlace) => {
            enlace.addEventListener("click", () => cerrarMenu(false));
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuLateral && menuLateral.classList.contains("abierto")) {
            cerrarMenu(true);
        }
    });

    // 2. Componente avanzado: <dialog> con classList
    const modal = document.getElementById("modal-pdream");
    const botonesAbrirModal = document.querySelectorAll("[data-abrir-modal]");
    const botonCerrarModal = document.getElementById("cerrar-modal");

    if (modal) {
        botonesAbrirModal.forEach((btn) => {
            btn.addEventListener("click", () => {
                modal.classList.add("abierto");
                if (typeof modal.showModal === "function") {
                    modal.showModal();
                }
            });
        });

        const cerrarModal = () => {
            modal.classList.remove("abierto");
            if (modal.open) modal.close();
        };

        if (botonCerrarModal) botonCerrarModal.addEventListener("click", cerrarModal);

        modal.addEventListener("click", (e) => {
            if (e.target === modal) cerrarModal();
        });

        modal.addEventListener("cancel", () => {
            modal.classList.remove("abierto");
        });
    }

    // 3. Validación de formulario (Login.html)
    const form = document.querySelector(".formulario-login");
    if (form) {
        const fields = Array.from(form.querySelectorAll('input:not([type="checkbox"])'));
        const statusEl = form.querySelector("[data-form-status]");

        const getErrorMessage = (field) => {
            const value = field.value.trim();

            if (field.hasAttribute("required") && value === "") {
                return "Este campo es obligatorio.";
            }
            if (field.type === "email" && !field.checkValidity()) {
                return "Introduce un correo electrónico válido (ej. usuario@pdream.com).";
            }
            if (field.minLength > 0 && value.length < field.minLength) {
                return `La contraseña debe tener al menos ${field.minLength} caracteres.`;
            }
            if (!field.checkValidity()) {
                return "Revisa este campo antes de continuar.";
            }
            return "";
        };

        const validateField = (field) => {
            const message = getErrorMessage(field);
            const errorEl = form.querySelector(`[data-error-for="${field.id}"]`);
            const hasError = Boolean(message);

            field.classList.toggle("is-invalid", hasError);
            field.setAttribute("aria-invalid", String(hasError));
            if (errorEl) errorEl.textContent = message;

            return !hasError;
        };

        fields.forEach((field) => {
            field.addEventListener("input", () => validateField(field));
            field.addEventListener("blur", () => validateField(field));
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const allValid = fields.map(validateField).every(Boolean);

            if (!allValid) {
                const firstInvalid = fields.find((f) => f.classList.contains("is-invalid"));
                if (firstInvalid) firstInvalid.focus();
                if (statusEl) statusEl.textContent = "Corrige los errores marcados antes de entrar.";
                return;
            }

            if (statusEl) statusEl.textContent = "¡Datos válidos! Sesión simulada correcta.";
        });
    }
});