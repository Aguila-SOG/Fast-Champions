console.log("Fast Champions iniciado correctamente");

/* =========================================================
   1. DATOS DE EJEMPLO
   Más adelante estos datos vendrán del backend (Spring Boot + MySQL).
   De momento los escribimos a mano para poder ver el diseño.
   ========================================================= */

// Color de cada uno de los 18 tipos (para insignias y tarjetas)
const COLORES_TIPO = {
    Normal: "#9C9A85",
    Fuego: "#EF7A2E",
    Agua: "#3B8CEB",
    Planta: "#4CAF50",
    Eléctrico: "#E9B700",
    Hielo: "#5CC6D6",
    Lucha: "#C2412D",
    Veneno: "#9A4FB5",
    Tierra: "#C6983F",
    Volador: "#7EA6E8",
    Psíquico: "#EC5C8A",
    Bicho: "#8FB52A",
    Roca: "#B3A065",
    Fantasma: "#6B5AA6",
    Dragón: "#6F5BD8",
    Siniestro: "#5A4A42",
    Acero: "#7A8A99",
    Hada: "#E58BD3"
};

const TIPOS = Object.keys(COLORES_TIPO);

/* Tabla de tipos: cuánto daño hace un tipo de ATAQUE a cada tipo de DEFENSA.
   Solo apuntamos los casos que no son daño normal (x1):
   2 = súper eficaz, 0.5 = poco eficaz, 0 = no le afecta. */
const TABLA_TIPOS = {
    Normal:    { Roca: 0.5, Acero: 0.5, Fantasma: 0 },
    Fuego:     { Fuego: 0.5, Agua: 0.5, Roca: 0.5, Dragón: 0.5, Planta: 2, Hielo: 2, Bicho: 2, Acero: 2 },
    Agua:      { Agua: 0.5, Planta: 0.5, Dragón: 0.5, Fuego: 2, Tierra: 2, Roca: 2 },
    Planta:    { Fuego: 0.5, Planta: 0.5, Veneno: 0.5, Volador: 0.5, Bicho: 0.5, Dragón: 0.5, Acero: 0.5, Agua: 2, Tierra: 2, Roca: 2 },
    Eléctrico: { Eléctrico: 0.5, Planta: 0.5, Dragón: 0.5, Tierra: 0, Agua: 2, Volador: 2 },
    Hielo:     { Fuego: 0.5, Agua: 0.5, Hielo: 0.5, Acero: 0.5, Planta: 2, Tierra: 2, Volador: 2, Dragón: 2 },
    Lucha:     { Veneno: 0.5, Volador: 0.5, Psíquico: 0.5, Bicho: 0.5, Hada: 0.5, Fantasma: 0, Normal: 2, Hielo: 2, Roca: 2, Siniestro: 2, Acero: 2 },
    Veneno:    { Veneno: 0.5, Tierra: 0.5, Roca: 0.5, Fantasma: 0.5, Acero: 0, Planta: 2, Hada: 2 },
    Tierra:    { Planta: 0.5, Bicho: 0.5, Volador: 0, Fuego: 2, Eléctrico: 2, Veneno: 2, Roca: 2, Acero: 2 },
    Volador:   { Eléctrico: 0.5, Roca: 0.5, Acero: 0.5, Planta: 2, Lucha: 2, Bicho: 2 },
    Psíquico:  { Psíquico: 0.5, Acero: 0.5, Siniestro: 0, Lucha: 2, Veneno: 2 },
    Bicho:     { Fuego: 0.5, Lucha: 0.5, Veneno: 0.5, Volador: 0.5, Fantasma: 0.5, Acero: 0.5, Hada: 0.5, Planta: 2, Psíquico: 2, Siniestro: 2 },
    Roca:      { Lucha: 0.5, Tierra: 0.5, Acero: 0.5, Fuego: 2, Hielo: 2, Volador: 2, Bicho: 2 },
    Fantasma:  { Siniestro: 0.5, Normal: 0, Psíquico: 2, Fantasma: 2 },
    Dragón:    { Acero: 0.5, Hada: 0, Dragón: 2 },
    Siniestro: { Lucha: 0.5, Siniestro: 0.5, Hada: 0.5, Psíquico: 2, Fantasma: 2 },
    Acero:     { Fuego: 0.5, Agua: 0.5, Eléctrico: 0.5, Acero: 0.5, Hielo: 2, Roca: 2, Hada: 2 },
    Hada:      { Fuego: 0.5, Veneno: 0.5, Acero: 0.5, Lucha: 2, Dragón: 2, Siniestro: 2 }
};

/* Cada Pokémon lleva sus datos MÁS USADOS en el competitivo (DATOS DE EJEMPLO):
   - habilidad, objeto y ataques: lo que más se usa.
   - base: estadísticas base [PS, Ataque, Defensa, At. Esp., Def. Esp., Velocidad].
   - habilidades: todas las que puede tener.
   - evs: el reparto de EVs más usado (mismo orden que "base"), con el sistema de Champions.
   - naturaleza: la naturaleza más usada. */
const POKEMON = [
    { nombre: "Dragapult", tipos: ["Dragón", "Fantasma"], habilidad: "Cuerpo Maldito", objeto: "Banda Focus", ataques: ["Dragodardos", "Bola Sombra", "Rayo", "Ida y Vuelta"], base: [88,120,75,100,75,142], habilidades: ["Cuerpo Maldito","Allanamiento","Cuerpo Puro"], evs: [0,32,0,0,2,32], naturaleza: "Alegre" },
    { nombre: "Kingambit", tipos: ["Siniestro", "Acero"], habilidad: "General Supremo", objeto: "Restos", ataques: ["Golpe Bajo", "Cabeza de Hierro", "Danza Espada", "Tajo Umbrío"], base: [100,135,120,60,85,50], habilidades: ["General Supremo","Competitivo","Presión"], evs: [32,32,0,0,2,0], naturaleza: "Firme" },
    { nombre: "Volcarona", tipos: ["Bicho", "Fuego"], habilidad: "Cuerpo Llama", objeto: "Gafas Elegidas", ataques: ["Danza Aleteo", "Llamarada", "Zumbido", "Gigadrenado"], base: [85,60,65,135,105,100], habilidades: ["Cuerpo Llama","Llama"], evs: [0,0,0,32,2,32], naturaleza: "Miedosa" },
    { nombre: "Pelipper", tipos: ["Agua", "Volador"], habilidad: "Llovizna", objeto: "Roca Lluvia", ataques: ["Escaldar", "Vendaval", "Ida y Vuelta", "Respiro"], base: [60,50,100,95,70,65], habilidades: ["Llovizna","Vista Lince","Agua Llovida"], evs: [32,0,32,0,2,0], naturaleza: "Osada" },
    { nombre: "Garchomp", tipos: ["Dragón", "Tierra"], habilidad: "Piel Tosca", objeto: "Pañuelo Elegido", ataques: ["Terremoto", "Enfado", "Roca Afilada", "Danza Espada"], base: [108,130,95,80,85,102], habilidades: ["Piel Tosca","Velo Arena"], evs: [0,32,0,0,2,32], naturaleza: "Alegre" },
    { nombre: "Dragonite", tipos: ["Dragón", "Volador"], habilidad: "Compensación", objeto: "Cinta Elegida", ataques: ["Velocidad Extrema", "Enfado", "Terremoto", "Puño Fuego"], base: [91,134,95,100,100,80], habilidades: ["Compensación","Foco Interno"], evs: [32,32,0,0,2,0], naturaleza: "Firme" },
    { nombre: "Mimikyu", tipos: ["Fantasma", "Hada"], habilidad: "Disfraz", objeto: "Vidasfera", ataques: ["Garra Umbría", "Carantoña", "Sombra Vil", "Danza Espada"], base: [55,90,80,50,105,96], habilidades: ["Disfraz"], evs: [0,32,0,0,2,32], naturaleza: "Alegre" },
    { nombre: "Gholdengo", tipos: ["Acero", "Fantasma"], habilidad: "Cuerpo Áureo", objeto: "Gafas Elegidas", ataques: ["Fuerza Lingote", "Bola Sombra", "Truco", "Maquinación"], base: [87,60,95,133,91,84], habilidades: ["Cuerpo Áureo"], evs: [0,0,0,32,2,32], naturaleza: "Modesta" },
    { nombre: "Incineroar", tipos: ["Fuego", "Siniestro"], habilidad: "Intimidación", objeto: "Baya Zidra", ataques: ["Sorpresa", "Envite Ígneo", "Amago", "Vuelta U"], base: [95,115,90,80,90,60], habilidades: ["Intimidación","Mar Llamas"], evs: [32,2,0,0,32,0], naturaleza: "Cauta" },
    { nombre: "Amoonguss", tipos: ["Planta", "Veneno"], habilidad: "Regeneración", objeto: "Chaleco Asalto", ataques: ["Espora", "Polvo Ira", "Gigadrenado", "Protección"], base: [114,85,70,85,80,30], habilidades: ["Regeneración","Efecto Espora"], evs: [32,0,32,0,2,0], naturaleza: "Plácida" },
    { nombre: "Tyranitar", tipos: ["Roca", "Siniestro"], habilidad: "Chorro Arena", objeto: "Restos", ataques: ["Avalancha", "Triturar", "Terremoto", "Danza Dragón"], base: [100,134,110,95,100,61], habilidades: ["Chorro Arena","Nerviosismo"], evs: [32,32,0,0,2,0], naturaleza: "Firme" },
    { nombre: "Excadrill", tipos: ["Tierra", "Acero"], habilidad: "Ímpetu Arena", objeto: "Vidasfera", ataques: ["Terremoto", "Cabeza de Hierro", "Avalancha", "Danza Espada"], base: [110,135,60,50,65,88], habilidades: ["Ímpetu Arena","Poder Arena","Rompemoldes"], evs: [0,32,0,0,2,32], naturaleza: "Alegre" },
    { nombre: "Sylveon", tipos: ["Hada"], habilidad: "Piel Feérica", objeto: "Cinta Elegida", ataques: ["Vozarrón", "Fuerza Lunar", "Deseo", "Protección"], base: [95,65,65,110,130,60], habilidades: ["Piel Feérica","Gran Encanto"], evs: [32,0,0,32,2,0], naturaleza: "Modesta" },
    { nombre: "Corviknight", tipos: ["Volador", "Acero"], habilidad: "Espejo Espina", objeto: "Restos", ataques: ["Pico Taladro", "Respiro", "Despejar", "Ida y Vuelta"], base: [98,87,105,53,85,67], habilidades: ["Espejo Espina","Presión","Nerviosismo"], evs: [32,0,32,0,2,0], naturaleza: "Agitada" }
];

/* Equipos muy jugados (DATOS DE EJEMPLO).
   Más adelante vendrán de la base de datos con los datos reales del competitivo. */
const EQUIPOS_POPULARES = [
    { nombre: "Ofensiva Dragón", uso: 18.4, victorias: 54, miembros: ["Dragapult", "Kingambit", "Garchomp", "Volcarona", "Sylveon", "Corviknight"] },
    { nombre: "Lluvia", uso: 12.1, victorias: 52, miembros: ["Pelipper", "Dragonite", "Kingambit", "Amoonguss", "Gholdengo", "Incineroar"] },
    { nombre: "Tormenta de Arena", uso: 9.7, victorias: 51, miembros: ["Tyranitar", "Excadrill", "Dragapult", "Mimikyu", "Volcarona", "Amoonguss"] },
    { nombre: "Equilibrado", uso: 8.3, victorias: 50, miembros: ["Incineroar", "Gholdengo", "Garchomp", "Sylveon", "Corviknight", "Dragonite"] },
    { nombre: "Fantasmas rápidos", uso: 6.2, victorias: 49, miembros: ["Dragapult", "Mimikyu", "Gholdengo", "Kingambit", "Garchomp", "Pelipper"] }
];

// Nombres cortos de las 6 estadísticas, en el mismo orden que "base" y "evs"
const NOMBRES_STATS = ["PS", "Ata", "Def", "AtE", "DfE", "Vel"];
/* EVs como en Pokémon Champions (allí se llaman "Stat Points" o SP):
   66 puntos para repartir y como máximo 32 en una misma estadística.
   32 puntos equivalen a los 252 EVs de los juegos principales. */
const MAX_EV_STAT = 32;   // máximo por estadística
const MAX_EV_TOTAL = 66;  // máximo entre todas

/* Naturalezas: cada una sube un 10% una estadística ("sube") y baja un 10% otra ("baja").
   Los números son la posición en NOMBRES_STATS (1 = Ata, 2 = Def, 3 = AtE, 4 = DfE, 5 = Vel).
   Las que no tienen "sube" ni "baja" son neutras. */
const NATURALEZAS = {
    Fuerte: {}, Dócil: {}, Seria: {}, Tímida: {}, Rara: {},
    Huraña: { sube: 1, baja: 2 }, Audaz: { sube: 1, baja: 5 }, Firme: { sube: 1, baja: 3 }, Pícara: { sube: 1, baja: 4 },
    Osada: { sube: 2, baja: 1 }, Plácida: { sube: 2, baja: 5 }, Agitada: { sube: 2, baja: 3 }, Floja: { sube: 2, baja: 4 },
    Modesta: { sube: 3, baja: 1 }, Afable: { sube: 3, baja: 2 }, Mansa: { sube: 3, baja: 5 }, Alocada: { sube: 3, baja: 4 },
    Serena: { sube: 4, baja: 1 }, Amable: { sube: 4, baja: 2 }, Grosera: { sube: 4, baja: 5 }, Cauta: { sube: 4, baja: 3 },
    Miedosa: { sube: 5, baja: 1 }, Activa: { sube: 5, baja: 2 }, Ingenua: { sube: 5, baja: 4 }, Alegre: { sube: 5, baja: 3 }
};

const NIVEL = 50; // en Pokémon Champions todos los combates son a nivel 50

/* Estadística real a nivel 50 con la fórmula de Pokémon Champions:
   - PS:    base + EV + 75
   - Resto: (base + EV + 20) x naturaleza (1.1 si sube, 0.9 si baja), redondeado hacia abajo */
function calcularStat(base, ev, indice, naturaleza) {
    if (indice === 0) return base + ev + 75;

    const efecto = NATURALEZAS[naturaleza] || {};
    let multiplicador = 1;
    if (efecto.sube === indice) multiplicador = 1.1;
    if (efecto.baja === indice) multiplicador = 0.9;

    return Math.floor((base + ev + 20) * multiplicador);
}

// Objetos para el autocompletado del campo "Objeto"
const OBJETOS = ["Banda Focus", "Restos", "Gafas Elegidas", "Cinta Elegida", "Pañuelo Elegido", "Vidasfera",
    "Chaleco Asalto", "Baya Zidra", "Roca Lluvia", "Casco Dentado", "Botas Gruesas", "Hierba Blanca"];

// Ataques que casi todos pueden aprender (se añaden al autocompletado)
const ATAQUES_COMUNES = ["Protección", "Sustituto", "Descanso", "Tóxico", "Teraexplosión"];

/* EL EQUIPO
   Es una lista de 6 huecos. Cada hueco es "null" (vacío) o un objeto con
   los datos de ESE Pokémon en tu equipo (puedes cambiarle el objeto, ataques...). */
const MAX_EQUIPO = 6;
let equipo = [null, null, null, null, null, null];
let huecoSeleccionado = null; // el hueco donde irá el próximo Pokémon que elijas


/* =========================================================
   2. MODO CLARO / OSCURO
   ========================================================= */
const botonTema = document.getElementById("botonTema");
const temaIcono = document.getElementById("temaIcono");
const temaTexto = document.getElementById("temaTexto");

function actualizarBotonTema() {
    const oscuro = document.documentElement.dataset.theme === "dark";
    // El botón muestra el modo AL QUE vas a cambiar
    temaIcono.textContent = oscuro ? "☀" : "☾";
    temaTexto.textContent = oscuro ? "Modo claro" : "Modo oscuro";
}

botonTema.addEventListener("click", () => {
    const nuevoTema = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nuevoTema;
    localStorage.setItem("tema", nuevoTema); // se recuerda al volver a abrir la app
    actualizarBotonTema();
});

actualizarBotonTema();


/* =========================================================
   3. NAVEGACIÓN ENTRE SECCIONES
   Usamos el "#" de la dirección (por ejemplo index.html#equipo)
   para saber qué sección mostrar.
   ========================================================= */
const secciones = document.querySelectorAll(".seccion");
const itemsMenu = document.querySelectorAll(".menu-item");
const tituloPagina = document.getElementById("tituloPagina");

function mostrarSeccion() {
    // Las secciones se llaman "seccion-inicio", "seccion-equipo"... así el
    // navegador no salta solo hasta ellas al cambiar el "#".
    const id = location.hash.replace("#", "") || "inicio";

    secciones.forEach(seccion => {
        seccion.classList.toggle("visible", seccion.id === "seccion-" + id);
    });

    itemsMenu.forEach(item => {
        const activo = item.dataset.seccion === id;
        item.classList.toggle("activo", activo);
        if (activo) {
            // Quitamos el icono del texto para usarlo como título
            tituloPagina.textContent = item.textContent.replace(item.querySelector(".ico").textContent, "").trim();
        }
    });

    // En "Crear equipo" se oculta la barra superior (y el menú solo en pantallas pequeñas)
    document.body.classList.toggle("modo-equipo", id === "equipo");

    cerrarMenuMovil();
    window.scrollTo(0, 0);
}

window.addEventListener("hashchange", mostrarSeccion);


/* =========================================================
   4. MENÚ EN EL MÓVIL
   ========================================================= */
const sidebar = document.getElementById("sidebar");
const capaMovil = document.getElementById("capaMovil");

document.getElementById("botonMenu").addEventListener("click", () => {
    sidebar.classList.add("abierto");
    capaMovil.classList.add("visible");
});

capaMovil.addEventListener("click", cerrarMenuMovil);

function cerrarMenuMovil() {
    sidebar.classList.remove("abierto");
    capaMovil.classList.remove("visible");
}


/* =========================================================
   5. CREAR EQUIPO
   ========================================================= */
const filasEquipo = document.getElementById("filasEquipo");
const tiraEquipo = document.getElementById("tiraEquipo");
const buscador = document.getElementById("buscador");
const mensajeEquipo = document.getElementById("mensajeEquipo");

// --- Funciones de ayuda ---
function buscarPokemon(nombre) {
    return POKEMON.find(p => p.nombre === nombre);
}

function colorDe(pokemon) {
    return COLORES_TIPO[pokemon.tipos[0]] || "#888";
}

// Nombres de los Pokémon que hay ahora en el equipo
function nombresEquipo() {
    return equipo.filter(hueco => hueco !== null).map(hueco => hueco.nombre);
}

// Crea los datos de un hueco nuevo copiando lo más usado del Pokémon
function crearHueco(pokemon) {
    return {
        nombre: pokemon.nombre,
        habilidad: pokemon.habilidad,
        objeto: pokemon.objeto,
        ataques: [...pokemon.ataques],
        evs: [...pokemon.evs],
        naturaleza: pokemon.naturaleza
    };
}

// Muestra un mensaje corto durante 3 segundos
let temporizadorMensaje;
function mostrarMensaje(texto) {
    mensajeEquipo.textContent = texto;
    mensajeEquipo.classList.add("visible");
    clearTimeout(temporizadorMensaje);
    temporizadorMensaje = setTimeout(() => mensajeEquipo.classList.remove("visible"), 3000);
}

// Barra con los colores de los tipos (dos mitades si tiene dos tipos)
function barraTipos(pokemon) {
    return `<div class="barra-tipos">${pokemon.tipos
        .map(tipo => `<span style="--color-tipo:${COLORES_TIPO[tipo]}">${tipo}</span>`)
        .join("")}</div>`;
}

// --- Añadir y quitar Pokémon ---
function anadirAlEquipo(nombre) {
    if (nombresEquipo().includes(nombre)) {
        mostrarMensaje(nombre + " ya está en tu equipo.");
        return;
    }

    // Si has seleccionado un hueco, va ahí. Si no, al primer hueco vacío.
    let indice = huecoSeleccionado !== null ? huecoSeleccionado : equipo.indexOf(null);

    if (indice === -1) {
        mostrarMensaje("Tu equipo ya tiene 6 Pokémon. Pulsa en uno para cambiarlo.");
        return;
    }

    equipo[indice] = crearHueco(buscarPokemon(nombre));
    huecoSeleccionado = null;
    actualizarTodo();
}

function quitarDelEquipo(indice) {
    equipo[indice] = null;
    if (huecoSeleccionado === indice) huecoSeleccionado = null;
    actualizarTodo();
}

// Pulsar en la imagen de una fila: la selecciona para cambiar ese Pokémon
function seleccionarHueco(indice) {
    huecoSeleccionado = huecoSeleccionado === indice ? null : indice;
    pintarFilas();

    if (huecoSeleccionado !== null) {
        mostrarMensaje("Elige un Pokémon a la derecha para ponerlo en el hueco " + (indice + 1) + ".");
        // En el móvil la lista está debajo: bajamos hasta ella
        if (window.matchMedia("(max-width: 800px)").matches) {
            document.getElementById("columnaElegir").scrollIntoView({ behavior: "smooth" });
        }
    }
}

// --- Pintar las 6 filas del equipo ---
function crearFila(hueco, indice) {
    const fila = document.createElement("article");
    fila.className = "fila-pokemon";
    fila.id = "fila-" + indice;
    if (huecoSeleccionado === indice) fila.classList.add("seleccionada");

    // Hueco vacío
    if (hueco === null) {
        fila.classList.add("vacia");
        fila.innerHTML = `
            <button class="fila-imagen" type="button">
                <span class="imagen-letra">+</span>
                <span class="fila-nombre">Elegir Pokémon</span>
            </button>
            <p class="fila-vacia-texto">Hueco ${indice + 1} vacío. Pulsa el + para elegir un Pokémon.</p>
        `;
        fila.querySelector(".fila-imagen").addEventListener("click", () => seleccionarHueco(indice));
        return fila;
    }

    const pokemon = buscarPokemon(hueco.nombre);
    fila.style.setProperty("--color-tipo", colorDe(pokemon));

    // Opciones de los desplegables y listas de autocompletado (<datalist>)
    const opcionesHabilidad = pokemon.habilidades
        .map(h => `<option ${h === hueco.habilidad ? "selected" : ""}>${h}</option>`).join("");
    const opcionesNaturaleza = Object.keys(NATURALEZAS)
        .map(n => `<option ${n === hueco.naturaleza ? "selected" : ""}>${n}</option>`).join("");
    const listaAtaques = [...new Set([...pokemon.ataques, ...ATAQUES_COMUNES])]
        .map(a => `<option value="${a}">`).join("");
    const listaObjetos = OBJETOS.map(o => `<option value="${o}">`).join("");

    // Etiquetas de tipo rectangulares (sin icono)
    const etiquetasTipo = pokemon.tipos
        .map(tipo => `<span class="etiqueta-tipo" style="--color-tipo:${COLORES_TIPO[tipo]}">${tipo}</span>`)
        .join("");

    const inputsAtaques = hueco.ataques
        .map((ataque, i) => `<input class="campo-ataque" list="ataques-${indice}" value="${ataque}" data-ataque="${i}" aria-label="Ataque ${i + 1}">`)
        .join("");

    // Una línea por estadística: nombre | valor real | barra de EVs | EVs
    const filasStats = NOMBRES_STATS.map((stat, i) => `
        <div class="stat-fila" data-stat="${i}">
            <span class="stat-nombre">${stat}</span>
            <span class="stat-valor"></span>
            <div class="stat-barra"><div></div></div>
            <input class="stat-ev" type="number" min="0" max="${MAX_EV_STAT}" step="1" value="${hueco.evs[i]}" data-ev="${i}" aria-label="EVs de ${stat}">
        </div>
    `).join("");

    fila.innerHTML = `
        <!-- Cabecera: nombre, tipos y nivel -->
        <header class="ficha-cabecera">
            <span class="ficha-nombre">${pokemon.nombre}</span>
            <div class="ficha-tipos">${etiquetasTipo}</div>
            <span class="ficha-nivel">Nv. ${NIVEL}</span>
            <button class="boton-quitar" type="button" title="Quitar del equipo">×</button>
        </header>

        <!-- Imagen (pulsa para cambiar este Pokémon) -->
        <button class="fila-imagen" type="button" title="Pulsa para cambiar este Pokémon">
            <span class="imagen-letra">${pokemon.nombre[0]}</span>
        </button>

        <!-- Habilidad, objeto y naturaleza -->
        <div class="fila-info">
            <span class="ficha-etiqueta amarilla">Habilidad</span>
            <select class="campo" data-campo="habilidad">${opcionesHabilidad}</select>

            <span class="ficha-etiqueta azul">Objeto</span>
            <div class="objeto">
                <span class="objeto-icono">${hueco.objeto ? hueco.objeto[0] : "?"}</span>
                <input class="campo" list="objetos-${indice}" value="${hueco.objeto}" data-campo="objeto" aria-label="Objeto">
            </div>
            <datalist id="objetos-${indice}">${listaObjetos}</datalist>

            <div class="naturaleza">
                <select class="campo" data-campo="naturaleza" aria-label="Naturaleza">${opcionesNaturaleza}</select>
                <span class="naturaleza-efecto"></span>
            </div>
        </div>

        <!-- Tabla de estadísticas -->
        <div class="fila-stats">
            ${filasStats}
            <div class="stats-total"></div>
        </div>

        <!-- Movimientos -->
        <div class="fila-ataques">
            ${inputsAtaques}
            <datalist id="ataques-${indice}">${listaAtaques}</datalist>
        </div>
    `;

    // Rellena los valores, las barras y la naturaleza (se llama al principio y en cada cambio)
    function actualizarStats() {
        const efecto = NATURALEZAS[hueco.naturaleza] || {};

        fila.querySelectorAll(".stat-fila").forEach(linea => {
            const i = Number(linea.dataset.stat);
            const valor = linea.querySelector(".stat-valor");
            valor.textContent = calcularStat(pokemon.base[i], hueco.evs[i], i, hueco.naturaleza);
            // Rojo si la naturaleza la sube, azul si la baja
            valor.className = "stat-valor" + (efecto.sube === i ? " sube" : "") + (efecto.baja === i ? " baja" : "");
            linea.querySelector(".stat-barra div").style.width = (hueco.evs[i] / MAX_EV_STAT * 100) + "%";
        });

        fila.querySelector(".naturaleza-efecto").innerHTML = efecto.sube
            ? `<span class="rojo">+${NOMBRES_STATS[efecto.sube]}</span> | <span class="azul-texto">-${NOMBRES_STATS[efecto.baja]}</span>`
            : "Neutra";

        const total = hueco.evs.reduce((suma, ev) => suma + ev, 0);
        fila.querySelector(".stats-total").textContent = `EV ${total} / ${MAX_EV_TOTAL}`;
    }

    actualizarStats();

    // --- Eventos de la fila ---
    fila.querySelector(".fila-imagen").addEventListener("click", () => seleccionarHueco(indice));
    fila.querySelector(".boton-quitar").addEventListener("click", () => quitarDelEquipo(indice));

    // Guardamos lo que el usuario cambia en los campos
    fila.querySelectorAll("[data-campo]").forEach(campo => {
        campo.addEventListener("change", () => {
            hueco[campo.dataset.campo] = campo.value;
            if (campo.dataset.campo === "objeto") {
                fila.querySelector(".objeto-icono").textContent = campo.value ? campo.value[0] : "?";
            }
            if (campo.dataset.campo === "naturaleza") actualizarStats();
        });
    });

    fila.querySelectorAll("[data-ataque]").forEach(campo => {
        campo.addEventListener("change", () => {
            hueco.ataques[campo.dataset.ataque] = campo.value;
        });
    });

    fila.querySelectorAll("[data-ev]").forEach(campo => {
        campo.addEventListener("change", () => {
            // Lo que ya está repartido en las OTRAS estadísticas
            const usadosEnOtras = hueco.evs.reduce((suma, ev) => suma + ev, 0) - hueco.evs[campo.dataset.ev];
            const quedan = MAX_EV_TOTAL - usadosEnOtras;

            // Limitamos el valor: entre 0, el máximo por estadística (32) y lo que queda hasta 66
            const valor = Math.max(0, Math.min(MAX_EV_STAT, quedan, Number(campo.value) || 0));
            campo.value = valor;
            hueco.evs[campo.dataset.ev] = valor;
            actualizarStats();
        });
    });

    return fila;
}

function pintarFilas() {
    filasEquipo.innerHTML = "";
    equipo.forEach((hueco, indice) => filasEquipo.appendChild(crearFila(hueco, indice)));
    pintarTira();
}

// Tira pequeña con los 6 Pokémon (solo se ve en el móvil)
function pintarTira() {
    tiraEquipo.innerHTML = equipo.map((hueco, indice) => {
        if (hueco === null) return `<button class="mini mini-vacio" data-indice="${indice}" type="button">+</button>`;
        const pokemon = buscarPokemon(hueco.nombre);
        return `<button class="mini" data-indice="${indice}" type="button" title="${hueco.nombre}" style="--color-tipo:${colorDe(pokemon)}">${hueco.nombre[0]}</button>`;
    }).join("") + `<button class="mini menu" id="botonMenuTira" type="button" aria-label="Abrir menú">☰</button>`;

    document.getElementById("botonMenuTira").addEventListener("click", abrirMenu);

    // Al pulsar uno, bajamos hasta su fila
    tiraEquipo.querySelectorAll(".mini:not(.menu)").forEach(boton => {
        boton.addEventListener("click", () => {
            document.getElementById("fila-" + boton.dataset.indice)
                .scrollIntoView({ behavior: "smooth", block: "center" });
        });
    });
}


/* =========================================================
   6. ELEGIR POKÉMON: Recomendado y Todo
   ========================================================= */

// Tarjeta pequeña para la parte derecha
function crearTarjetaElegir(pokemon, detalle) {
    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "tarjeta-elegir";
    if (nombresEquipo().includes(pokemon.nombre)) tarjeta.classList.add("en-equipo");
    tarjeta.style.setProperty("--color-tipo", colorDe(pokemon));

    tarjeta.innerHTML = `
        <span class="tarjeta-letra">${pokemon.nombre[0]}</span>
        <span class="tarjeta-nombre">${pokemon.nombre}</span>
        ${barraTipos(pokemon)}
        ${detalle ? `<span class="tarjeta-detalle">${detalle}</span>` : ""}
    `;

    tarjeta.addEventListener("click", () => anadirAlEquipo(pokemon.nombre));
    return tarjeta;
}

/* Recomendados: damos puntos a cada Pokémon que no está en tu equipo.
   - Por cada equipo popular donde aparece: + su % de uso.
   - Si ese equipo además tiene Pokémon tuyos, los puntos se multiplican. */
function pintarRecomendados() {
    const rejilla = document.getElementById("rejillaRecomendado");
    const mios = nombresEquipo();
    const puntos = {};

    EQUIPOS_POPULARES.forEach(eq => {
        const enComun = eq.miembros.filter(nombre => mios.includes(nombre)).length;
        eq.miembros.forEach(nombre => {
            if (mios.includes(nombre)) return;
            puntos[nombre] = (puntos[nombre] || 0) + eq.uso * (1 + enComun * 2);
        });
    });

    const recomendados = Object.keys(puntos)
        .sort((a, b) => puntos[b] - puntos[a])
        .slice(0, 6);

    rejilla.innerHTML = "";
    recomendados.forEach(nombre => {
        const pokemon = buscarPokemon(nombre);
        const uso = EQUIPOS_POPULARES.filter(eq => eq.miembros.includes(nombre)).length;
        rejilla.appendChild(crearTarjetaElegir(pokemon, `En ${uso} equipos top`));
    });
}

function pintarTodo() {
    const rejilla = document.getElementById("rejillaTodo");
    const texto = buscador.value.toLowerCase();
    rejilla.innerHTML = "";

    POKEMON
        .filter(pokemon => pokemon.nombre.toLowerCase().includes(texto))
        .forEach(pokemon => rejilla.appendChild(crearTarjetaElegir(pokemon)));
}

buscador.addEventListener("input", pintarTodo);


/* =========================================================
   7. DEBILIDADES DEL EQUIPO
   ========================================================= */

// Multiplicador de daño de un tipo de ataque contra un Pokémon.
// Si el Pokémon tiene dos tipos, se multiplican los dos valores.
function multiplicador(tipoAtaque, pokemon) {
    let total = 1;
    pokemon.tipos.forEach(tipoDefensa => {
        const valor = TABLA_TIPOS[tipoAtaque][tipoDefensa];
        if (valor !== undefined) total *= valor;
    });
    return total;
}

function pintarDebilidades() {
    const tabla = document.getElementById("tablaDebilidades");
    const aviso = document.getElementById("avisoDebilidad");
    const resumen = document.getElementById("resumenDebilidad"); // aviso corto con la caja cerrada
    const miEquipo = nombresEquipo().map(buscarPokemon);

    if (miEquipo.length === 0) {
        aviso.className = "aviso-debilidad";
        aviso.textContent = "Añade Pokémon a tu equipo para ver sus debilidades.";
        tabla.innerHTML = "";
        resumen.textContent = "";
        return;
    }

    const problemas = [];

    tabla.innerHTML = TIPOS.map(tipo => {
        let debiles = 0;
        let resisten = 0; // incluye a los que no les afecta (x0)

        miEquipo.forEach(pokemon => {
            const m = multiplicador(tipo, pokemon);
            if (m > 1) debiles++;
            if (m < 1) resisten++;
        });

        // Es un problema si 2 o más son débiles y hay menos que lo resistan
        const esProblema = debiles >= 2 && debiles > resisten;
        if (esProblema) problemas.push(tipo);

        return `
            <div class="celda-tipo ${esProblema ? "problema" : ""}">
                <span class="tipo" style="--color-tipo:${COLORES_TIPO[tipo]}">${tipo}</span>
                <div class="contadores">
                    <span class="${debiles ? "rojo" : "apagado"}" title="Débiles">▼${debiles}</span>
                    <span class="${resisten ? "verde" : "apagado"}" title="Resisten">▲${resisten}</span>
                </div>
            </div>
        `;
    }).join("");

    if (problemas.length > 0) {
        aviso.className = "aviso-debilidad peligro";
        aviso.textContent = "Cuidado: tu equipo es débil a " + problemas.join(", ") + ".";
        resumen.textContent = "⚠ " + problemas.length;
    } else {
        aviso.className = "aviso-debilidad";
        aviso.textContent = "Tu equipo no tiene ninguna debilidad grave. ¡Bien hecho!";
        resumen.textContent = "";
    }
}


/* =========================================================
   8. EQUIPOS SUGERIDOS
   Primero salen los equipos que tienen más Pokémon en común con el tuyo.
   Si empatan, sale antes el más jugado.
   ========================================================= */
function pintarSugerencias() {
    const lista = document.getElementById("listaSugerencias");
    const mios = nombresEquipo();

    const sugerencias = EQUIPOS_POPULARES
        .map(eq => ({
            ...eq,
            coincidencias: eq.miembros.filter(nombre => mios.includes(nombre)).length
        }))
        .sort((a, b) => b.coincidencias - a.coincidencias || b.uso - a.uso)
        .slice(0, 3);

    lista.innerHTML = sugerencias.map((eq, i) => {
        const miembros = eq.miembros.map(nombre => {
            const tuyo = mios.includes(nombre) ? "tuyo" : "";
            return `<span class="miembro ${tuyo}" title="${nombre}" style="--color-tipo:${colorDe(buscarPokemon(nombre))}">${nombre[0]}</span>`;
        }).join("");

        const etiqueta = eq.coincidencias > 0
            ? `<span class="coincidencia">${eq.coincidencias} en común</span>`
            : "";

        return `
            <div class="sugerencia">
                <div class="sugerencia-cabecera">
                    <div>
                        <p class="sugerencia-nombre">${eq.nombre}</p>
                        <p class="sugerencia-uso">Uso ${eq.uso}% · Victorias ${eq.victorias}%</p>
                    </div>
                    ${etiqueta}
                </div>
                <div class="miembros">${miembros}</div>
                <button class="boton-usar" type="button" data-indice="${i}">Usar este equipo</button>
            </div>
        `;
    }).join("");

    // Botón "Usar este equipo": pone los 6 miembros con sus datos más usados
    lista.querySelectorAll(".boton-usar").forEach(boton => {
        boton.addEventListener("click", () => {
            equipo = sugerencias[boton.dataset.indice].miembros.map(nombre => crearHueco(buscarPokemon(nombre)));
            huecoSeleccionado = null;
            actualizarTodo();
        });
    });
}


/* =========================================================
   9. ACTUALIZAR Y ARRANCAR
   ========================================================= */

// Vuelve a pintar todo lo que depende del equipo
function actualizarTodo() {
    pintarFilas();
    pintarRecomendados();
    pintarTodo();
    pintarDebilidades();
    pintarSugerencias();
}

// Los botones ☰ de "Crear equipo" abren el mismo menú lateral
function abrirMenu() {
    sidebar.classList.add("abierto");
    capaMovil.classList.add("visible");
}

document.getElementById("botonMenuEquipo").addEventListener("click", abrirMenu);

// Equipo de ejemplo para empezar
["Dragapult", "Kingambit", "Volcarona"].forEach((nombre, i) => {
    equipo[i] = crearHueco(buscarPokemon(nombre));
});

actualizarTodo();
mostrarSeccion();
