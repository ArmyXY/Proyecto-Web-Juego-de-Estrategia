const INVESTIGACION_INICIAL = {
    nodoSeleccionadoId: "inv_inicio",
    nodos: [
        {
            id: "inv_inicio",
            nombre: "Inicio",
            tipo: "principal",
            investigado: true,
            costeInvestigacion: 0,
            requiere: [],
            imagen: "resources/principal.png",
            x: 180,
            y: 270
        },
        {
            id: "inv_entrenamiento",
            nombre: "Entrenamiento",
            tipo: "secundario",
            investigado: false,
            costeInvestigacion: 10,
            requiere: ["inv_inicio"],
            imagen: "resources/secundario.png",
            x: 450,
            y: 165
        },
        {
            id: "inv_disciplina",
            nombre: "Disciplina",
            tipo: "secundario",
            investigado: false,
            costeInvestigacion: 10,
            requiere: ["inv_inicio"],
            imagen: "resources/secundario.png",
            x: 450,
            y: 375
        },
        {
            id: "inv_profesionalismo",
            nombre: "Profesionalismo",
            tipo: "principal",
            investigado: false,
            costeInvestigacion: 20,
            requiere: ["inv_entrenamiento", "inv_disciplina"],
            imagen: "resources/inf_unit.png",
            x: 720,
            y: 270
        },
        {
            id: "inv_entrenamiento_apoyo",
            nombre: "Entrenamiento de Apoyo",
            tipo: "secundario",
            investigado: false,
            costeInvestigacion: 15,
            requiere: ["inv_profesionalismo"],
            imagen: "resources/secundario.png",
            x: 990,
            y: 270
        },
        {
            id: "inv_infanteria_apoyo_combate",
            nombre: "Infanteria de Apoyo de Combate",
            tipo: "principal",
            investigado: false,
            costeInvestigacion: 25,
            requiere: ["inv_entrenamiento_apoyo"],
            imagen: "resources/cs_unit.png",
            x: 1260,
            y: 270
        }
    ],
    conexiones: [
        ["inv_inicio", "inv_entrenamiento"],
        ["inv_inicio", "inv_disciplina"],
        ["inv_entrenamiento", "inv_profesionalismo"],
        ["inv_disciplina", "inv_profesionalismo"],
        ["inv_profesionalismo", "inv_entrenamiento_apoyo"],
        ["inv_entrenamiento_apoyo", "inv_infanteria_apoyo_combate"]
    ]
};

function obtenerNodoTecnologia(invEstado, nodoId) {
    if (!invEstado || !Array.isArray(invEstado.nodos)) return null;
    return invEstado.nodos.find((n) => n.id === nodoId) || null;
}

function estaTecnologiaInvestigada(invEstado, nodoId) {
    const nodo = obtenerNodoTecnologia(invEstado, nodoId);
    return Boolean(nodo && nodo.investigado);
}

function obtenerRequisitosFaltantes(invEstado, nodo) {
    if (!nodo || !Array.isArray(nodo.requiere) || nodo.requiere.length === 0) {
        return [];
    }
    return nodo.requiere
        .filter((reqId) => !estaTecnologiaInvestigada(invEstado, reqId))
        .map((reqId) => obtenerNodoTecnologia(invEstado, reqId)?.nombre || reqId);
}