const botonMenu = document.querySelector(".boton-menu");
const menuLateral = document.getElementById("menu-lateral");
const fondoOscuro = document.getElementById("fondo-oscuro");
const botonCerrar = document.getElementById("cerrar-menu");

function abrirMenu() {
    if (!menuLateral || !fondoOscuro || !botonMenu) return;
    menuLateral.classList.add("abierto");
    fondoOscuro.classList.add("activo");
    botonMenu.setAttribute("aria-expanded", "true");
}

function cerrarMenu() {
    if (!menuLateral || !fondoOscuro || !botonMenu) return;
    menuLateral.classList.remove("abierto");
    fondoOscuro.classList.remove("activo");
    botonMenu.setAttribute("aria-expanded", "false");
}

if (botonMenu) {
    botonMenu.addEventListener("click", abrirMenu);
}

if (botonCerrar) {
    botonCerrar.addEventListener("click", cerrarMenu);
}

// Al hacer clic en el fondo oscuro (fuera del menú), se cierra y puedes usar la página trasera
if (fondoOscuro) {
    fondoOscuro.addEventListener("click", cerrarMenu);
}

// Cierra también al pulsar cualquiera de los enlaces dentro del menú
if (menuLateral) {
    menuLateral.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", cerrarMenu);
    });
}

// Cierra al pulsar la tecla Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuLateral && menuLateral.classList.contains("abierto")) {
        cerrarMenu();
    }
});