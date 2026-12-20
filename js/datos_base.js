const PORCENTAJE_IMPUESTOS_CAMARA = 0.2; // 20% de (Tesorería + Mercado)
const PORCENTAJE_BONO_PLANTA_RECICLABLE = 0.1; // 10% sobre (Fundición + nodos conquistados)

const PRODUCCION_BASE_POR_TURNO = {
    b_eco_prin: { recurso: "dinero", cantidad: 10, etiqueta: "+10 Dinero / turno" },
    b_eco_sec1: {
        recurso: "dinero",
        cantidad: 0,
        etiqueta: "+3 Dinero/turno por principal · +1 por secundario conquistado"
    },
    b_eco_sec2: {
        recurso: "dinero",
        cantidad: 0,
        etiqueta: `+${Math.round(PORCENTAJE_IMPUESTOS_CAMARA * 100)}% de Tesorería + Mercado / turno`
    },
    b_inv_prin: { recurso: "investigacion", cantidad: 1, etiqueta: "+1 Investigación / turno" },
    b_fab_prin: { recurso: "materiales", cantidad: 25, etiqueta: "+25 Materiales comunes / turno" },
    b_fab_sec2: {
        recurso: "materiales",
        cantidad: 0,
        etiqueta: `+2 Mat./principal · +1/secundario conquistado y +${Math.round(PORCENTAJE_BONO_PLANTA_RECICLABLE * 100)}% al total`
    },
    b_ent_prin: { recurso: "efectivos", cantidad: 5, etiqueta: "+5 Efectivos / turno" }
};

const BASE_INICIAL = {
    construccionSeleccionadaId: "b_eco_prin",
    zonas: [
        {
            id: "zona_economica",
            nombre: "Zona Económica",
            proposito: "Tesorería (+10 Dinero/turno)",
            puntosPoligono: "50,45 430,45 430,255 50,255",
            etiquetaPos: { x: 240, y: 72 }
        },
        {
            id: "zona_investigacion",
            nombre: "Zona de Investigación",
            proposito: "Laboratorio Principal (+1 Investigación/turno)",
            puntosPoligono: "470,45 850,45 850,255 470,255",
            etiquetaPos: { x: 660, y: 72 }
        },
        {
            id: "zona_fabricacion",
            nombre: "Zona de Fabricación",
            proposito: "Fundición Mayor (+25 Materiales/turno)",
            puntosPoligono: "50,285 430,285 430,495 50,495",
            etiquetaPos: { x: 240, y: 312 }
        },
        {
            id: "zona_entrenamiento",
            nombre: "Zona de Entrenamiento",
            proposito: "Cuartel de Mando (+5 Efectivos/turno)",
            puntosPoligono: "470,285 850,285 850,495 470,495",
            etiquetaPos: { x: 660, y: 312 }
        }
    ],
    construcciones: [
        // Zona Económica
        {
            id: "b_eco_prin",
            zonaId: "zona_economica",
            nombre: "Tesorería Central",
            tipo: "principal",
            propietario: "jugador",
            construido: true,
            coste: 0,
            x: 150,
            y: 165
        },
        {
            id: "b_eco_sec1",
            zonaId: "zona_economica",
            nombre: "Mercado de Comercio",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 15,
            x: 280,
            y: 125
        },
        {
            id: "b_eco_sec2",
            zonaId: "zona_economica",
            nombre: "Cámara de Impuestos",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 20,
            x: 310,
            y: 205
        },

        // Zona de Investigación
        {
            id: "b_inv_prin",
            zonaId: "zona_investigacion",
            nombre: "Laboratorio Principal",
            tipo: "principal",
            propietario: "jugador",
            construido: true,
            coste: 0,
            x: 570,
            y: 165
        },
        {
            id: "b_inv_sec1",
            zonaId: "zona_investigacion",
            nombre: "Observatorio Arcano",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 18,
            x: 700,
            y: 125
        },
        {
            id: "b_inv_sec2",
            zonaId: "zona_investigacion",
            nombre: "Taller de Planos",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 24,
            x: 730,
            y: 205
        },

        // Zona de Fabricación
        {
            id: "b_fab_prin",
            zonaId: "zona_fabricacion",
            nombre: "Fundición Mayor",
            tipo: "principal",
            propietario: "jugador",
            construido: true,
            coste: 0,
            x: 150,
            y: 405
        },
        {
            id: "b_fab_sec1",
            zonaId: "zona_fabricacion",
            nombre: "Fábrica de Armamento Ligero",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 15,
            x: 280,
            y: 365
        },
        {
            id: "b_fab_sec2",
            zonaId: "zona_fabricacion",
            nombre: "Planta Reciclable",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 22,
            x: 310,
            y: 445
        },

        // Zona de Entrenamiento
        {
            id: "b_ent_prin",
            zonaId: "zona_entrenamiento",
            nombre: "Cuartel de Mando",
            tipo: "principal",
            propietario: "jugador",
            construido: true,
            coste: 0,
            x: 570,
            y: 405
        },
        {
            id: "b_ent_sec1",
            zonaId: "zona_entrenamiento",
            nombre: "Campo de Instrucción",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 16,
            x: 700,
            y: 365
        },
        {
            id: "b_ent_sec2",
            zonaId: "zona_entrenamiento",
            nombre: "Pista de Maniobras",
            tipo: "secundario",
            propietario: "neutral",
            construido: false,
            coste: 22,
            x: 730,
            y: 445
        }
    ],
    conexiones: [
        ["b_eco_prin", "b_eco_sec1"],
        ["b_eco_prin", "b_eco_sec2"],
        ["b_inv_prin", "b_inv_sec1"],
        ["b_inv_prin", "b_inv_sec2"],
        ["b_fab_prin", "b_fab_sec1"],
        ["b_fab_prin", "b_fab_sec2"],
        ["b_ent_prin", "b_ent_sec1"],
        ["b_ent_prin", "b_ent_sec2"]
    ]
};

function calcularIngresoMercadoJugador(puntosInteres, baseEstado) {
    const mercado = baseEstado?.construcciones?.find((c) => c.id === "b_eco_sec1");
    if (!mercado || !mercado.construido || !Array.isArray(puntosInteres)) {
        return 0;
    }

    let total = 0;
    for (const punto of puntosInteres) {
        if (punto.propietario !== "jugador") continue;
        total += punto.tipo === "principal" ? 3 : 1;
    }
    return total;
}

function calcularIngresoCamaraImpuestos(puntosInteres, baseEstado) {
    const camara = baseEstado?.construcciones?.find((c) => c.id === "b_eco_sec2");
    if (!camara || !camara.construido) {
        return 0;
    }

    const tesoreria = baseEstado?.construcciones?.find((c) => c.id === "b_eco_prin");
    const ingresoTesoreria =
        tesoreria && tesoreria.construido
            ? (PRODUCCION_BASE_POR_TURNO.b_eco_prin?.cantidad ?? 10)
            : 0;

    const ingresoMercado = calcularIngresoMercadoJugador(puntosInteres, baseEstado);
    const baseImponible = ingresoTesoreria + ingresoMercado;
    const porcentaje =
        typeof PORCENTAJE_IMPUESTOS_CAMARA === "number" ? PORCENTAJE_IMPUESTOS_CAMARA : 0.2;

    return Math.floor(baseImponible * porcentaje);
}

function calcularIngresoTotalDineroBase(puntosInteres, baseEstado) {
    const tesoreria = baseEstado?.construcciones?.find((c) => c.id === "b_eco_prin");
    const ingresoTesoreria =
        tesoreria && tesoreria.construido
            ? (PRODUCCION_BASE_POR_TURNO.b_eco_prin?.cantidad ?? 10)
            : 0;

    const ingresoMercado = calcularIngresoMercadoJugador(puntosInteres, baseEstado);
    const ingresoCamara = calcularIngresoCamaraImpuestos(puntosInteres, baseEstado);

    return ingresoTesoreria + ingresoMercado + ingresoCamara;
}

function calcularDesgloseMaterialesBase(puntosInteres, baseEstado) {
    const fundicion = baseEstado?.construcciones?.find((c) => c.id === "b_fab_prin");
    const ingresoFundicion =
        fundicion && fundicion.construido
            ? (PRODUCCION_BASE_POR_TURNO.b_fab_prin?.cantidad ?? 25)
            : 0;

    const planta = baseEstado?.construcciones?.find((c) => c.id === "b_fab_sec2");
    if (!planta || !planta.construido) {
        return {
            ingresoFundicion,
            ingresoNodos: 0,
            bonoPorcentaje: 0,
            aportePlanta: 0,
            total: ingresoFundicion
        };
    }

    let ingresoNodos = 0;
    if (Array.isArray(puntosInteres)) {
        for (const punto of puntosInteres) {
            if (punto.propietario !== "jugador") continue;
            ingresoNodos += punto.tipo === "principal" ? 2 : 1;
        }
    }

    const subtotal = ingresoFundicion + ingresoNodos;
    const porcentaje =
        typeof PORCENTAJE_BONO_PLANTA_RECICLABLE === "number"
            ? PORCENTAJE_BONO_PLANTA_RECICLABLE
            : 0.1;
    const bonoPorcentaje = Math.floor(subtotal * porcentaje);
    const aportePlanta = ingresoNodos + bonoPorcentaje;

    return {
        ingresoFundicion,
        ingresoNodos,
        bonoPorcentaje,
        aportePlanta,
        total: subtotal + bonoPorcentaje
    };
}

function calcularIngresoTotalMaterialesBase(puntosInteres, baseEstado) {
    return calcularDesgloseMaterialesBase(puntosInteres, baseEstado).total;
}