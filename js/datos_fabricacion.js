const OBJETOS_FABRICACION = {
    equipo_infanteria_1900: {
        id: "equipo_infanteria_1900",
        nombre: "Equipo de Infantería Modelo 1900",
        codigo: "EQP-1900",
        categoria: "Equipamiento de Infantería",
        costeMateriales: 10,
        stackeable: true,
        requiereTecnologia: null,
        imagen: "resources/eq_1900_rec.png",
        resumen: "El conjunto básico de 1900 estaba formado por uniforme, fusil con bayoneta, munición, correajes, mochila, cantimplora, marmita y herramientas de campaña.",
        notas: "Fabricación habilitada desde el inicio, usado por las tropas irregulares."
    },
    equipo_infanteria_1914: {
        id: "equipo_infanteria_1914",
        nombre: "Equipo de Infantería Modelo 1914",
        codigo: "EQP-1914",
        categoria: "Equipamiento de Infantería",
        costeMateriales: 25,
        stackeable: true,
        requiereTecnologia: "inv_profesionalismo",
        imagen: "resources/eq_1914_rec.png",
        resumen: "El conjunto básico de 1914 incluía uniforme, fusil con bayoneta, munición, correajes, mochila, cantimplora, marmita, manta y herramientas. La principal diferencia respecto a 1900 fue una mayor estandarización del equipo y el uso de fusiles y sistemas de transporte más evolucionados.",
        notas: "Requiere haber investigado Profesionalismo, usado por las tropas regulares."
    }
};

function obtenerObjetosFabricacion() {
    return Object.values(OBJETOS_FABRICACION);
}

function obtenerObjetoFabricacion(objetoId) {
    return OBJETOS_FABRICACION[objetoId] || null;
}