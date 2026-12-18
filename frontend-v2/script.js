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

/* Lo que se está eligiendo en el panel de la derecha.
   null = Pokémon (lo normal). Si no, por ejemplo:
   { tipo: "objeto", indice: 2 } o { tipo: "ataque", indice: 0, ataque: 3 } */
let seleccion = null;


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
    seleccion = null;
    actualizarTodo();
}

function quitarDelEquipo(indice) {
    equipo[indice] = null;
    if (huecoSeleccionado === indice) huecoSeleccionado = null;
    if (seleccion && seleccion.indice === indice) seleccion = null;
    actualizarTodo();
}

// Pulsar en la imagen de una fila: la selecciona para cambiar ese Pokémon
function seleccionarHueco(indice) {
    huecoSeleccionado = huecoSeleccionado === indice ? null : indice;
    seleccion = null;        // el panel de la derecha vuelve a mostrar Pokémon
    pintarFilas();
    pintarPanel();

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

    // ¿Está este campo elegido ahora en el panel de la derecha? (para resaltarlo)
    function activo(tipo, ataque) {
        return seleccion && seleccion.indice === indice && seleccion.tipo === tipo &&
            (ataque === undefined || seleccion.ataque === ataque) ? "activo" : "";
    }

    // Etiquetas de tipo rectangulares (sin icono)
    const etiquetasTipo = pokemon.tipos
        .map(tipo => `<span class="etiqueta-tipo" style="--color-tipo:${COLORES_TIPO[tipo]}">${tipo}</span>`)
        .join("");

    // Los 4 movimientos son botones: al pulsarlos, el panel muestra movimientos
    const botonesAtaques = hueco.ataques
        .map((ataque, i) => `<button class="boton-ataque ${activo("ataque", i)}" type="button" data-elegir="ataque" data-ataque="${i}">${ataque || "&nbsp;"}</button>`)
        .join("");

    // Una línea por estadística: nombre | valor real | 32 casillas | EVs
    const filasStats = NOMBRES_STATS.map((stat, i) => {
        let casillas = "";
        for (let c = 1; c <= MAX_EV_STAT; c++) {
            casillas += `<button class="casilla" type="button" data-casilla="${c}" aria-label="${stat}: ${c} EVs"></button>`;
        }
        return `
            <div class="stat-fila" data-stat="${i}">
                <span class="stat-nombre">${stat}</span>
                <span class="stat-valor"></span>
                <div class="stat-casillas">${casillas}</div>
                <span class="stat-ev"></span>
            </div>
        `;
    }).join("");

    fila.innerHTML = `
        <!-- Cabecera: nombre, tipos y nivel -->
        <header class="ficha-cabecera">
            <span class="ficha-nombre">${pokemon.nombre}</span>
            <div class="ficha-tipos">${etiquetasTipo}</div>
            <span class="ficha-nivel">Nv. ${NIVEL}</span>
            <button class="boton-quitar" type="button" title="Quitar del equipo">×</button>
        </header>

        <!-- Imagen (pulsa para cambiar este Pokémon) con el icono del objeto -->
        <button class="fila-imagen" type="button" title="Pulsa para cambiar este Pokémon">
            <span class="imagen-letra">${pokemon.nombre[0]}</span>
            <span class="objeto-icono">${hueco.objeto ? hueco.objeto[0] : "?"}</span>
        </button>

        <!-- Habilidad, objeto y naturaleza: al pulsar, el panel de la derecha muestra las opciones -->
        <div class="fila-info">
            <button class="campo-ficha ${activo("habilidad")}" type="button" data-elegir="habilidad">
                <span class="campo-etiqueta roja">Habilidad</span>
                <span class="campo-valor">${hueco.habilidad}</span>
            </button>
            <button class="campo-ficha ${activo("objeto")}" type="button" data-elegir="objeto">
                <span class="campo-etiqueta amarilla">Objeto</span>
                <span class="campo-valor">${hueco.objeto || "Sin objeto"}</span>
            </button>
            <button class="campo-ficha ${activo("naturaleza")}" type="button" data-elegir="naturaleza">
                <span class="campo-etiqueta verde">Naturaleza</span>
                <span class="campo-valor">${hueco.naturaleza}</span>
            </button>
        </div>

        <!-- Tabla de estadísticas -->
        <div class="fila-stats">${filasStats}</div>

        <!-- Movimientos -->
        <div class="fila-ataques">${botonesAtaques}</div>
    `;

    // Pinta los valores, las casillas llenas y los EVs (al principio y en cada cambio)
    function actualizarStats() {
        const efecto = NATURALEZAS[hueco.naturaleza] || {};

        fila.querySelectorAll(".stat-fila").forEach(linea => {
            const i = Number(linea.dataset.stat);
            const valor = linea.querySelector(".stat-valor");
            valor.textContent = calcularStat(pokemon.base[i], hueco.evs[i], i, hueco.naturaleza);
            // Rojo si la naturaleza la sube, azul si la baja
            valor.className = "stat-valor" + (efecto.sube === i ? " sube" : "") + (efecto.baja === i ? " baja" : "");

            linea.querySelectorAll(".casilla").forEach(casilla => {
                casilla.classList.toggle("llena", Number(casilla.dataset.casilla) <= hueco.evs[i]);
            });
            linea.querySelector(".stat-ev").textContent = hueco.evs[i];
        });
    }

    actualizarStats();

    // --- Eventos de la ficha ---
    fila.querySelector(".fila-imagen").addEventListener("click", () => seleccionarHueco(indice));
    fila.querySelector(".boton-quitar").addEventListener("click", () => quitarDelEquipo(indice));

    // Habilidad, objeto, naturaleza y movimientos: cambian el panel de la derecha
    fila.querySelectorAll("[data-elegir]").forEach(boton => {
        boton.addEventListener("click", () => {
            const ataque = boton.dataset.ataque !== undefined ? Number(boton.dataset.ataque) : undefined;
            elegirEnPanel(boton.dataset.elegir, indice, ataque);
        });
    });

    // Casillas de EVs: pulsar la casilla 10 pone 10 EVs.
    // Si pulsas la última casilla llena, se quita (así puedes bajar hasta 0).
    fila.querySelectorAll(".stat-fila").forEach(linea => {
        const i = Number(linea.dataset.stat);

        linea.querySelectorAll(".casilla").forEach(casilla => {
            casilla.addEventListener("click", () => {
                let valor = Number(casilla.dataset.casilla);
                if (valor === hueco.evs[i]) valor--;

                // No se puede pasar de 66 entre todas las estadísticas
                const usadosEnOtras = hueco.evs.reduce((suma, ev) => suma + ev, 0) - hueco.evs[i];
                const quedan = MAX_EV_TOTAL - usadosEnOtras;
                if (valor > quedan) {
                    valor = quedan;
                    mostrarMensaje(`Solo quedan ${quedan} EVs: el máximo es ${MAX_EV_TOTAL} en total.`);
                }

                hueco.evs[i] = valor;
                actualizarStats();
            });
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
   5b. PANEL DE OPCIONES
   Al pulsar habilidad, objeto, naturaleza o un movimiento de una ficha,
   el panel de la derecha deja de mostrar Pokémon y muestra esas opciones.
   ========================================================= */
const panelPokemon = document.getElementById("panelPokemon");
const panelOpciones = document.getElementById("panelOpciones");
const tituloPanel = document.getElementById("tituloPanel");
const listaOpciones = document.getElementById("listaOpciones");
const buscadorOpciones = document.getElementById("buscadorOpciones");
const ayudaOpciones = document.getElementById("ayudaOpciones");

function elegirEnPanel(tipo, indice, ataque) {
    seleccion = { tipo, indice, ataque };
    huecoSeleccionado = null;
    buscadorOpciones.value = "";
    pintarFilas();   // para resaltar el campo pulsado
    pintarPanel();

    // En el móvil el panel está debajo: bajamos hasta él
    if (window.matchMedia("(max-width: 800px)").matches) {
        document.getElementById("columnaElegir").scrollIntoView({ behavior: "smooth" });
    }
}

function volverAPokemon() {
    seleccion = null;
    pintarFilas();
    pintarPanel();
}

// Devuelve la lista de opciones según lo que se está eligiendo.
// Cada opción: { valor, texto, detalle, recomendada }
function opcionesDe(tipo, hueco, pokemon) {
    if (tipo === "habilidad") {
        return pokemon.habilidades.map(h => ({
            valor: h, texto: h, recomendada: h === pokemon.habilidad
        }));
    }
    if (tipo === "objeto") {
        return OBJETOS.map(o => ({
            valor: o, texto: o, icono: o[0], recomendada: o === pokemon.objeto
        }));
    }
    if (tipo === "naturaleza") {
        return Object.keys(NATURALEZAS).map(n => {
            const efecto = NATURALEZAS[n];
            return {
                valor: n,
                texto: n,
                detalle: efecto.sube
                    ? `<span class="rojo">+${NOMBRES_STATS[efecto.sube]}</span> <span class="azul-texto">-${NOMBRES_STATS[efecto.baja]}</span>`
                    : "Neutra",
                recomendada: n === pokemon.naturaleza
            };
        });
    }
    // Movimientos
    return [...new Set([...pokemon.ataques, ...ATAQUES_COMUNES])].map(a => ({
        valor: a,
        texto: a,
        recomendada: pokemon.ataques.includes(a),
        // Si ya lo tiene en otro hueco de movimiento, lo marcamos
        detalle: hueco.ataques.includes(a) ? "Ya lo tiene" : ""
    }));
}

const TITULOS_PANEL = {
    habilidad: "Elige la habilidad",
    objeto: "Elige el objeto",
    naturaleza: "Elige la naturaleza",
    ataque: "Elige el movimiento"
};

function pintarPanel() {
    // Modo Pokémon (lo normal)
    if (seleccion === null) {
        panelPokemon.hidden = false;
        panelOpciones.hidden = true;
        tituloPanel.textContent = "Elige tus Pokémon";
        return;
    }

    const hueco = equipo[seleccion.indice];
    const pokemon = buscarPokemon(hueco.nombre);

    panelPokemon.hidden = true;
    panelOpciones.hidden = false;
    tituloPanel.textContent = TITULOS_PANEL[seleccion.tipo];
    ayudaOpciones.textContent = seleccion.tipo === "ataque"
        ? `${pokemon.nombre} · movimiento ${seleccion.ataque + 1}. Las marcadas con ★ son las más usadas.`
        : `${pokemon.nombre}. La marcada con ★ es la más usada.`;

    // Valor que tiene ahora (para marcarlo)
    const actual = seleccion.tipo === "ataque" ? hueco.ataques[seleccion.ataque] : hueco[seleccion.tipo];
    const texto = buscadorOpciones.value.toLowerCase();

    const opciones = opcionesDe(seleccion.tipo, hueco, pokemon)
        .filter(op => op.texto.toLowerCase().includes(texto))
        // Primero las recomendadas
        .sort((a, b) => Number(b.recomendada) - Number(a.recomendada));

    listaOpciones.innerHTML = opciones.map(op => `
        <button class="opcion ${op.valor === actual ? "actual" : ""}" type="button" data-valor="${op.valor}">
            ${op.icono ? `<span class="objeto-icono">${op.icono}</span>` : ""}
            <span class="opcion-texto">${op.texto}</span>
            ${op.detalle ? `<span class="opcion-detalle">${op.detalle}</span>` : ""}
            ${op.recomendada ? `<span class="opcion-estrella" title="Más usada">★</span>` : ""}
        </button>
    `).join("") || `<p class="texto-suave">No hay resultados.</p>`;

    listaOpciones.querySelectorAll(".opcion").forEach(boton => {
        boton.addEventListener("click", () => aplicarOpcion(boton.dataset.valor));
    });
}

// Guarda la opción elegida en la ficha y vuelve al panel de Pokémon
function aplicarOpcion(valor) {
    const hueco = equipo[seleccion.indice];

    if (seleccion.tipo === "ataque") {
        hueco.ataques[seleccion.ataque] = valor;
    } else {
        hueco[seleccion.tipo] = valor;
    }

    volverAPokemon();
}

document.getElementById("botonVolver").addEventListener("click", volverAPokemon);
buscadorOpciones.addEventListener("input", pintarPanel);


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
    pintarPanel();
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
