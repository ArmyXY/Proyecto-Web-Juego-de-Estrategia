const ESTADO_INICIAL = {
    ciclos: 0,
    contadorOrden: 1,
    contadoresPeloton: {
        jugador: 1,
        rival: 1,
        neutral: 1
    },
    recursos: {
        dinero: 50,
        investigacion: 25,
        materiales: 100,
        efectivos: 120
    },
    inventario: {
        equipo_infanteria_1900: 0,
        equipo_infanteria_1914: 0,
        equipo_apoyo_1914: 0
    },
    colaEntrenamiento: [],
    puntoSeleccionadoId: "mal_n_auki",
    tropaSeleccionadaId: "pel_j1",
    tropasSeleccionadasIds: ["pel_j1"],
    modoMoverTropa: false,
    mensaje: "Prototipo listo. Selecciona un pelotón o ciudad en el mapa.",
    ui: {
        mapaActivo: "conquista",
        tabActiva: "estado",
        panelOculto: false,
        combatePuntoId: null,
        menuEntrenamientoAbierto: false,
        menuFabricacionAbierto: false,
        objetoFichaId: null
    },
    regiones: structuredClone(REGIONES_INICIALES),
    puntosInteres: structuredClone(CIUDADES_INICIALES),
    caminos: structuredClone(CAMINOS_INICIALES),

    ejercitos: [
        {
            id: "pel_j1",
            nombre: "1 Pelotón de Jugador",
            tipoUnidad: "peloton_irregular",
            propietario: "jugador",
            tropas: 50,
            ataqueBase: 2,
            defensaBase: 5,
            perforacion: 1,
            blindaje: 1,
            efectivosBase: 50,
            imagen: "resources/ir_platoon.png",
            puntoId: "mal_n_auki",
            camino: null,
            desplegado: true,
            ordenLlegada: 1,
            esAtacante: false
        },
        {
            id: "pel_r1",
            nombre: "1 Pelotón de Rival",
            tipoUnidad: "peloton_irregular",
            propietario: "rival",
            tropas: 50,
            ataqueBase: 2,
            defensaBase: 5,
            perforacion: 1,
            blindaje: 1,
            efectivosBase: 50,
            imagen: "resources/ir_platoon.png",
            puntoId: "gc_o_honiara",
            camino: null,
            desplegado: true,
            ordenLlegada: 2,
            esAtacante: false
        }
    ]
};