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
    },
    equipo_apoyo_1914: {
        id: "equipo_apoyo_1914",
        nombre: "Equipo de Apoyo de Combate Modelo 1914",
        codigo: "EQP-1914-APOYO",
        categoria: "Equipamiento de Apoyo",
        costeMateriales: 45,
        stackeable: true,
        requiereTecnologia: "inv_infanteria_apoyo_combate",
        imagen: "resources/eq_1914_rec.png",
        resumen: "conjunto de armamento, herramientas y suministros especializados destinados a apoyar a la infantería. Incluye ametralladoras, morteros, granadas, munición, herramientas de ingeniería, equipos de comunicación y material sanitario.",
        notas: "Requiere haber investigado Infanteria de Apoyo de Combate."
    }
};

function obtenerObjetosFabricacion() {
    return Object.values(OBJETOS_FABRICACION);
}

function obtenerObjetoFabricacion(objetoId) {
    return OBJETOS_FABRICACION[objetoId] || null;
}