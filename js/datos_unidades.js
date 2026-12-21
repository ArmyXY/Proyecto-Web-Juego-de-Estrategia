const IMAGENES_TROPAS = {
    jugador: "resources/platoon.png",
    rival: "resources/platoon.png",
    neutral: "resources/platoon.png"
};

const IMAGEN_COMBATE = "resources/combat.png";

const TIPOS_UNIDAD = {
    peloton_infanteria: {
        id: "peloton_infanteria",
        nombre: "Pelotón de Infantería",
        etiquetaTipo: "Infantería",
        codigo: "INF-1914",
        categoria: "Fuerza de línea Profesional",
        costeDinero: 30,
        efectivosBase: 40,
        ataqueBase: 4,
        defensaBase: 4,
        perforacion: 1,
        blindaje: 1,
        velocidad: 1,
        requiereEquipo: "equipo_infanteria_1914",
        equipoPorEfectivo: 1,
        requiereTecnologia: "inv_profesionalismo",
        imagen: "resources/platoon.png",
        imagenTarjeta: "resources/infanteria1914_rec.jpg",
        resumen: "Unidades movilizadas con equipo estándar de 1914. Útiles para realizar ataques, capturar puntos y defenderlos.",
        notas: "Requiere 1 unidad de Equipo de Infantería Modelo 1914 por efectivo."
    },
    peloton_irregular: {
        id: "peloton_irregular",
        nombre: "Pelotón Irregular",
        etiquetaTipo: "Infantería irregular",
        codigo: "IRR-1900",
        categoria: "Fuerza de línea ligera",
        costeDinero: 15,
        efectivosBase: 50,
        ataqueBase: 2,
        defensaBase: 5,
        perforacion: 1,
        blindaje: 1,
        velocidad: 1,
        requiereEquipo: "equipo_infanteria_1900",
        equipoPorEfectivo: 1,
        imagen: "resources/ir_platoon.png",
        imagenTarjeta: "resources/milicia_rec.jpg",
        resumen: "Unidades movilizadas con equipo estándar de 1900. Útiles para guarnición, presión inicial y desgaste.",
        notas: "Requiere 1 unidad de Equipo de Infantería Modelo 1900 por efectivo."
    },
    peloton_apoyo: {
        id: "peloton_apoyo",
        nombre: "Pelotón de Apoyo",
        etiquetaTipo: "Infantería de apoyo",
        codigo: "APY-1914",
        categoria: "Fuerza de apoyo de combate",
        costeDinero: 50,
        efectivosBase: 30,
        ataqueBase: 6,
        defensaBase: 3,
        perforacion: 3,
        blindaje: 1,
        velocidad: 1,
        requiereEquipo: "equipo_apoyo_1914",
        equipoPorEfectivo: 1,
        requiereTecnologia: "inv_infanteria_apoyo_combate",
        imagen: "resources/cs_platoon.png",
        imagenTarjeta: "resources/infanteria1914_rec.jpg",
        resumen: "Unidades especializadas en fuego de apoyo y ruptura de blindajes ligeros.",
        notas: "Requiere 1 unidad de Equipo de Apoyo de Combate por efectivo."
    }
};

function obtenerVelocidadUnidad(unidad) {
    const modelo = typeof obtenerTipoUnidad === "function"
        ? obtenerTipoUnidad(unidad?.tipoUnidad)
        : null;
    const vel = unidad?.velocidad ?? modelo?.velocidad ?? 1;
    return Math.max(0.25, Number(vel) || 1);
}

function obtenerTipoUnidad(tipoId = "peloton_infanteria") {
    return TIPOS_UNIDAD[tipoId] || TIPOS_UNIDAD.peloton_infanteria;
}

function obtenerTiposUnidadDisponibles() {
    return Object.values(TIPOS_UNIDAD);
}

function obtenerStatsUnidad(unidad) {
    const modelo = obtenerTipoUnidad(unidad?.tipoUnidad);
    return {
        ataqueBase: unidad?.ataqueBase ?? modelo.ataqueBase ?? 0,
        defensaBase: unidad?.defensaBase ?? modelo.defensaBase ?? 0,
        perforacion: unidad?.perforacion ?? modelo.perforacion ?? 0,
        blindaje: unidad?.blindaje ?? modelo.blindaje ?? 0,
        efectivosBase: unidad?.efectivosBase ?? modelo.efectivosBase ?? 40
    };
}

// Stat base según rol: si ataca usa ataqueBase; si defiende usa defensaBase (nunca ambos).
function calcularValorRolPeloton(peloton) {
    if (!peloton || peloton.tropas <= 0) return 0;
    const stats = obtenerStatsUnidad(peloton);
    const statBase = peloton.esAtacante === true ? stats.ataqueBase : stats.defensaBase;
    if (statBase <= 0) return 0;
    const escalado = (statBase * peloton.tropas) / stats.efectivosBase;
    return Math.max(1, Math.round(escalado));
}

// Calcula el valor que una unidad aplica contra un objetivo concreto teniendo en cuenta perforación y blindaje.
function calcularValorContraObjetivo(actor, objetivo) {
    if (!actor || actor.tropas <= 0 || !objetivo || objetivo.tropas <= 0) return 0;
    const baseRol = calcularValorRolPeloton(actor);
    if (baseRol <= 0) return 0;

    const statsActor = obtenerStatsUnidad(actor);
    const statsObjetivo = obtenerStatsUnidad(objetivo);
    const reduccionBlindaje = Math.max(0, statsObjetivo.blindaje - statsActor.perforacion);

    return Math.max(1, baseRol - reduccionBlindaje);
}

//Calcular el ataque
function calcularValorAtaquePeloton(peloton) {
    if (!peloton || peloton.tropas <= 0) return 0;
    const stats = obtenerStatsUnidad(peloton);
    const statBase = stats.ataqueBase ?? 0;
    if (statBase <= 0) return 0;
    const escalado = (statBase * peloton.tropas) / stats.efectivosBase;
    return Math.max(1, Math.round(escalado));
}

function calcularValorContraObjetivoEnCamino(actor, objetivo) {
    if (!actor || actor.tropas <= 0 || !objetivo || objetivo.tropas <= 0) return 0;
    const baseAtaque = calcularValorAtaquePeloton(actor);
    if (baseAtaque <= 0) return 0;

    const statsActor = obtenerStatsUnidad(actor);
    const statsObjetivo = obtenerStatsUnidad(objetivo);
    const reduccionBlindaje = Math.max(0, statsObjetivo.blindaje - statsActor.perforacion);

    return Math.max(1, baseAtaque - reduccionBlindaje);
}