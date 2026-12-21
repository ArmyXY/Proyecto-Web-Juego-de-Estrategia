const INTERVALO_MS = 1000;
const AVANCE_POR_SEGUNDO = 0.25;
const TURNOS_ENTRENAMIENTO_BASE = 5;

const ETIQUETA_BANDO = {
    jugador: "Jugador",
    rival: "Rival",
    neutral: "Neutral"
};

const estado = structuredClone(ESTADO_INICIAL);
estado.inventario = {
    equipo_infanteria_1900: 0,
    equipo_infanteria_1914: 0,
    equipo_apoyo_1914: 0,
    ...(estado.inventario || {})
};
estado.tropasSeleccionadasIds = Array.isArray(estado.tropasSeleccionadasIds)
    ? estado.tropasSeleccionadasIds
    : estado.tropaSeleccionadaId
        ? [estado.tropaSeleccionadaId]
        : [];
estado.ui = {
    ...(estado.ui || {}),
    mapaActivo: estado.ui?.mapaActivo || "conquista",
    tabActiva: estado.ui?.tabActiva || "estado",
    panelOculto: Boolean(estado.ui?.panelOculto),
    combatePuntoId: null,
    combateCaminoClave: null,
    menuEntrenamientoAbierto: false,
    menuFabricacionAbierto: false,
    cantidadesFabricacion: {},
    objetoFichaId: null,
    unidadFichaId: null
};

const baseEstado = structuredClone(BASE_INICIAL);
const invEstado = structuredClone(INVESTIGACION_INICIAL);

const elLayout = document.getElementById("app-layout");
const elTituloMapa = document.getElementById("titulo-mapa-principal");
const elAyudaMapa = document.getElementById("ayuda-mapa-principal");
const elBtnTogglePanel = document.getElementById("btn-toggle-panel");

const elRecDinero = document.getElementById("rec-dinero");
const elRecInvestigacion = document.getElementById("rec-investigacion");
const elRecMateriales = document.getElementById("rec-materiales");
const elRecEfectivos = document.getElementById("rec-efectivos");
const elRecDineroTurno = document.getElementById("rec-dinero-turno");
const elRecInvestigacionTurno = document.getElementById("rec-investigacion-turno");
const elRecMaterialesTurno = document.getElementById("rec-materiales-turno");
const elRecEfectivosTurno = document.getElementById("rec-efectivos-turno");

const elTabMapaConquista = document.getElementById("tab-mapa-conquista");
const elTabMapaBase = document.getElementById("tab-mapa-base");
const elMapaConquistaSVG = document.getElementById("mapa-svg");
const elMapaBaseSVG = document.getElementById("mapa-base-svg");
const elMapaInvestigacionSVG = document.getElementById("mapa-investigacion-svg");

const elTabsMenusConquista = document.getElementById("tabs-menus-conquista");
const elCabeceraMenuBase = document.getElementById("cabecera-menu-base");
const elMenuInvestigacion = document.getElementById("menu-investigacion");
const elDetalleNodoInvestigacion = document.getElementById("detalle-nodo-investigacion");
const elBtnInvestigarNodo = document.getElementById("btn-investigar-nodo");
const elBtnVolverBaseInvestigacion = document.getElementById("btn-volver-base-investigacion");

const elTabEstado = document.getElementById("tab-estado");
const elTabTropas = document.getElementById("tab-tropas");
const elPanelTabEstado = document.getElementById("panel-tab-estado");
const elPanelTabTropas = document.getElementById("panel-tab-tropas");

const elEstadoModoConquista = document.getElementById("estado-modo-conquista");
const elEstadoModoBase = document.getElementById("estado-modo-base");
const elDetalleZonaBase = document.getElementById("detalle-zona-base");
const elDetalleConstruccionBase = document.getElementById("detalle-construccion-base");
const elBtnConstruirBase = document.getElementById("btn-construir-base");
const elBtnVerInvestigacion = document.getElementById("btn-ver-investigacion");

const elBloqueCuartelEntrenamiento = document.getElementById("bloque-cuartel-entrenamiento");
const elListaColaEntrenamiento = document.getElementById("lista-cola-entrenamiento");
const elBtnAbrirMenuEntrenamiento = document.getElementById("btn-abrir-menu-entrenamiento");
const elApartadoMenuEntrenamiento = document.getElementById("apartado-menu-entrenamiento");
const elBtnCerrarMenuEntrenamiento = document.getElementById("btn-cerrar-menu-entrenamiento");
const elListaUnidadesEntrenamiento = document.getElementById("lista-unidades-entrenamiento");

const elFondoFichaUnidad = document.getElementById("fondo-ficha-unidad");
const elTarjetaInfoUnidad = document.getElementById("tarjeta-info-unidad");
const elContenidoFichaUnidad = document.getElementById("contenido-ficha-unidad");
const elBtnCerrarFichaUnidad = document.getElementById("btn-cerrar-ficha-unidad");

const elBloqueFabricaArmamento = document.getElementById("bloque-fabrica-armamento");
const elResumenAlmacenFabricacion = document.getElementById("resumen-almacen-fabricacion");
const elBtnAbrirMenuFabricacion = document.getElementById("btn-abrir-menu-fabricacion");
const elApartadoMenuFabricacion = document.getElementById("apartado-menu-fabricacion");
const elBtnCerrarMenuFabricacion = document.getElementById("btn-cerrar-menu-fabricacion");
const elListaObjetosFabricacion = document.getElementById("lista-objetos-fabricacion");
const elFondoFichaObjeto = document.getElementById("fondo-ficha-objeto");
const elTarjetaInfoObjeto = document.getElementById("tarjeta-info-objeto");
const elContenidoFichaObjeto = document.getElementById("contenido-ficha-objeto");
const elBtnCerrarFichaObjeto = document.getElementById("btn-cerrar-ficha-objeto");

const elPantallaCombate = document.getElementById("pantalla-combate");
const elCombateTitulo = document.getElementById("combate-titulo");
const elCombateSubtitulo = document.getElementById("combate-subtitulo");
const elCombateAtacantes = document.getElementById("combate-atacantes");
const elCombateDefensores = document.getElementById("combate-defensores");
const elBtnCerrarCombate = document.getElementById("btn-cerrar-combate");

const elCiclos = document.getElementById("ciclos-contador");
const elDetalleRegion = document.getElementById("detalle-region");
const elDetallePunto = document.getElementById("detalle-punto");

const elListaPelotones = document.getElementById("lista-pelotones");
const elBtnDesplegarPrincipal = document.getElementById("btn-desplegar-principal");
const elBtnSeleccionarCiudad = document.getElementById("btn-seleccionar-ciudad");
const elBtnModoMover = document.getElementById("btn-modo-mover");
const elBtnCancelarMover = document.getElementById("btn-cancelar-mover");
const elMensaje = document.getElementById("mensaje-estado");

function obtenerPunto(id) {
    return estado.puntosInteres.find((p) => p.id === id) || null;
}

function obtenerRegion(id) {
    return estado.regiones.find((r) => r.id === id) || null;
}

function obtenerTropa(id) {
    return estado.ejercitos.find((e) => e.id === id) || null;
}

function obtenerConstruccionBase(id) {
    return baseEstado.construcciones.find((c) => c.id === id) || null;
}

function obtenerZonaBase(id) {
    return baseEstado.zonas.find((z) => z.id === id) || null;
}

function obtenerNodoInvestigacion(nodoId) {
    return invEstado.nodos.find((n) => n.id === nodoId) || null;
}

function tieneProfesionalismoInvestigado() {
    if (typeof estaTecnologiaInvestigada === "function") {
        return estaTecnologiaInvestigada(invEstado, "inv_profesionalismo");
    }
    const nodo = obtenerNodoInvestigacion("inv_profesionalismo");
    return Boolean(nodo && nodo.investigado);
}

function obtenerNombreEquipo(objetoId) {
    if (!objetoId) return null;
    const obj = typeof obtenerObjetoFabricacion === "function"
        ? obtenerObjetoFabricacion(objetoId)
        : null;
    return obj ? obj.nombre : objetoId;
}

function obtenerStockEquipo(inventario, objetoId) {
    if (!objetoId) return 0;
    return Math.max(0, Number(inventario?.[objetoId]) || 0);
}

function claveTramoCamino(camino) {
    if (!camino?.origenId || !camino?.destinoId) return null;
    return [camino.origenId, camino.destinoId].sort().join("--");
}

function obtenerTropasEnCaminoActivas() {
    return estado.ejercitos.filter(
        (e) => e.camino && e.desplegado !== false && e.tropas > 0
    );
}

function obtenerEncuentrosEnCaminos() {
    const porTramo = new Map();
    for (const tropa of obtenerTropasEnCaminoActivas()) {
        const clave = claveTramoCamino(tropa.camino);
        if (!clave) continue;
        if (!porTramo.has(clave)) porTramo.set(clave, []);
        porTramo.get(clave).push(tropa);
    }

    const encuentros = [];
    for (const [clave, tropas] of porTramo.entries()) {
        const bandos = new Set(tropas.map((t) => t.propietario));
        if (bandos.size >= 2) {
            encuentros.push({ clave, tropas });
        }
    }
    return encuentros;
}

function obtenerPelotonesEnPunto(puntoId) {
    return estado.ejercitos
        .filter((e) => e.puntoId === puntoId && e.desplegado !== false && e.tropas > 0)
        .sort((a, b) => a.ordenLlegada - b.ordenLlegada);
}

function obtenerParticipantesCombate(puntoId) {
    const presentes = obtenerPelotonesEnPunto(puntoId);
    const bandos = new Set(presentes.map((p) => p.propietario));
    if (bandos.size < 2) {
        return { enCombate: false, atacantes: [], defensores: [] };
    }

    let atacantes = presentes.filter((p) => p.esAtacante === true);
    let defensores = presentes.filter((p) => p.esAtacante !== true);

    if (atacantes.length === 0 || defensores.length === 0) {
        const ultimo = presentes[presentes.length - 1];
        atacantes = presentes.filter((p) => p.propietario === ultimo.propietario);
        defensores = presentes.filter((p) => p.propietario !== ultimo.propietario);
        for (const a of atacantes) a.esAtacante = true;
        for (const d of defensores) d.esAtacante = false;
    }

    return { enCombate: true, atacantes, defensores };
}

function hayCombateEnPunto(puntoId) {
    return obtenerParticipantesCombate(puntoId).enCombate;
}

function limpiarCombateSiTermino(puntoId) {
    const presentes = obtenerPelotonesEnPunto(puntoId);
    const bandos = new Set(presentes.map((p) => p.propietario));
    if (bandos.size < 2) {
        for (const p of presentes) {
            p.esAtacante = false;
        }
        if (estado.ui.combatePuntoId === puntoId) {
            estado.ui.combatePuntoId = null;
        }
    }
}

function sincronizarSeleccionesTrasBajas() {
    const vivos = new Set(estado.ejercitos.map((e) => e.id));
    if (Array.isArray(estado.tropasSeleccionadasIds)) {
        estado.tropasSeleccionadasIds = estado.tropasSeleccionadasIds.filter((id) =>
            vivos.has(id)
        );
    }
    if (estado.tropaSeleccionadaId && !vivos.has(estado.tropaSeleccionadaId)) {
        estado.tropaSeleccionadaId = estado.tropasSeleccionadasIds[0] || null;
        if (!estado.tropaSeleccionadaId) {
            estado.modoMoverTropa = false;
        }
    }
}

function formatearNombrePeloton(propietario) {
    const numero = estado.contadoresPeloton[propietario] || 1;
    estado.contadoresPeloton[propietario] = numero + 1;
    const bandoTexto = ETIQUETA_BANDO[propietario] || "Neutral";
    return `${numero} Pelotón de ${bandoTexto}`;
}

function unidadCumpleRequisitosTecnologia(modelo) {
    if (!modelo || !modelo.requiereTecnologia) return true;
    if (typeof estaTecnologiaInvestigada === "function") {
        return estaTecnologiaInvestigada(invEstado, modelo.requiereTecnologia);
    }
    const nodo = obtenerNodoInvestigacion(modelo.requiereTecnologia);
    return Boolean(nodo && nodo.investigado);
}

function obtenerLocalizacionTexto(tropa) {
    if (tropa.desplegado === false) {
        return "Sin desplegar (requiere punto principal)";
    }
    if (tropa.puntoId) {
        const punto = obtenerPunto(tropa.puntoId);
        return punto ? `Ciudad: ${punto.nombre}` : "Ciudad desconocida";
    }
    if (tropa.camino) {
        const origen = obtenerPunto(tropa.camino.origenId)?.nombre || "origen";
        const destino = obtenerPunto(tropa.camino.destinoId)?.nombre || "destino";
        const turnosTotales = tropa.camino.turnosTotales || 1;
        const turnosRestantes = Math.max(
            0,
            Math.ceil(turnosTotales * (1 - Math.min(1, tropa.camino.progreso)))
        );
        const sufijoCombate = tropa.enCombateCamino ? " · EN COMBATE" : "";
        return `En camino (${origen} → ${destino}, ${turnosRestantes}/${turnosTotales} turno(s))${sufijoCombate}`;
    }
    return "Sin ubicación";
}

function siguienteOrden() {
    const orden = estado.contadorOrden;
    estado.contadorOrden += 1;
    return orden;
}

function alternarPanelLateral() {
    estado.ui.panelOculto = !estado.ui.panelOculto;
    actualizarUI();
}

function cambiarMapa(modoMapa) {
    if (!["conquista", "base", "investigacion"].includes(modoMapa)) return;
    estado.ui.mapaActivo = modoMapa;
    if (modoMapa === "base") {
        estado.modoMoverTropa = false;
        estado.ui.combatePuntoId = null;
        estado.ui.combateCaminoClave = null;
        estado.mensaje = "Mapa de Base: selecciona una construcción para ver su estado.";
    } else if (modoMapa === "investigacion") {
        estado.modoMoverTropa = false;
        estado.ui.combatePuntoId = null;
        estado.ui.combateCaminoClave = null;
        estado.ui.menuEntrenamientoAbierto = false;
        estado.ui.menuFabricacionAbierto = false;
        estado.ui.objetoFichaId = null;
        estado.ui.unidadFichaId = null;
        estado.mensaje = "Mapa de Investigación: explora y desbloquea tecnologías.";
    } else {
        estado.ui.menuEntrenamientoAbierto = false;
        estado.ui.menuFabricacionAbierto = false;
        estado.ui.objetoFichaId = null;
        estado.ui.unidadFichaId = null;
        estado.mensaje =
            "Mapa de Conquista: gestiona tus pelotones desplegados o despliega en un punto principal.";
    }
    actualizarUI();
}

function cambiarTab(nombreTab) {
    if (nombreTab !== "estado" && nombreTab !== "tropas") return;
    estado.ui.tabActiva = nombreTab;
    estado.ui.panelOculto = false;
    actualizarUI();
}

function cerrarPantallaCombate() {
    estado.ui.combatePuntoId = null;
    estado.ui.combateCaminoClave = null;
    actualizarUI();
}

function alternarMenuEntrenamiento(forzarEstado = null) {
    const cuartel = obtenerConstruccionBase("b_ent_prin");
    if (!cuartel || !cuartel.construido) return;

    estado.ui.menuEntrenamientoAbierto =
        typeof forzarEstado === "boolean"
            ? forzarEstado
            : !estado.ui.menuEntrenamientoAbierto;

    if (!estado.ui.menuEntrenamientoAbierto) {
        estado.ui.unidadFichaId = null;
    }
    actualizarUI();
}

function alternarMenuFabricacion(forzarEstado = null) {
    const fabrica = obtenerConstruccionBase("b_fab_sec1");
    if (!fabrica || !fabrica.construido) return;

    estado.ui.menuFabricacionAbierto =
        typeof forzarEstado === "boolean"
            ? forzarEstado
            : !estado.ui.menuFabricacionAbierto;

    if (!estado.ui.menuFabricacionAbierto) {
        estado.ui.objetoFichaId = null;
    }
    actualizarUI();
}

function alternarFichaObjeto(objetoId) {
    if (typeof obtenerObjetoFabricacion !== "function" || !obtenerObjetoFabricacion(objetoId)) {
        return;
    }
    estado.ui.objetoFichaId = estado.ui.objetoFichaId === objetoId ? null : objetoId;
    estado.ui.unidadFichaId = null;
    actualizarUI();
}

function alternarFichaUnidad(tipoUnidadId) {
    if (!tipoUnidadId || typeof obtenerTipoUnidad !== "function") return;
    const unidad = obtenerTipoUnidad(tipoUnidadId);
    if (!unidad || !unidad.id) return;
    estado.ui.unidadFichaId =
        estado.ui.unidadFichaId === tipoUnidadId ? null : tipoUnidadId;
    estado.ui.objetoFichaId = null;
    actualizarUI();
}

function activarModoMover() {
    const grupo = obtenerTropasSeleccionadasValidas();
    const tropaUnica = obtenerTropa(estado.tropaSeleccionadaId);
    const origenValido =
        grupo.length > 0
            ? grupo[0].puntoId
            : tropaUnica &&
                tropaUnica.propietario === "jugador" &&
                tropaUnica.desplegado !== false &&
                tropaUnica.tropas > 0
                ? tropaUnica.puntoId
                : null;

    if (!origenValido) return;

    estado.modoMoverTropa = true;
    const cantidad = grupo.length > 0 ? grupo.length : 1;
    estado.mensaje = `Preparado para mover ${cantidad} pelotón(es). Haz clic en un punto conectado por camino.`;
    actualizarUI();
}

function cancelarModoMover() {
    estado.modoMoverTropa = false;
    estado.mensaje = "Movimiento cancelado.";
    actualizarUI();
}

function ordenarMarchaACiudad(tropaOrGrupo, puntoDestinoId) {
    const lista = Array.isArray(tropaOrGrupo)
        ? tropaOrGrupo
        : obtenerTropasSeleccionadasValidas().length > 0 &&
            obtenerTropasSeleccionadasValidas().some((t) => t.id === tropaOrGrupo?.id)
            ? obtenerTropasSeleccionadasValidas()
            : tropaOrGrupo
                ? [tropaOrGrupo]
                : [];

    const tropasValidas = lista.filter(
        (t) =>
            t &&
            t.propietario === "jugador" &&
            t.desplegado !== false &&
            Boolean(t.puntoId) &&
            t.puntoId !== puntoDestinoId
    );

    if (tropasValidas.length === 0) return false;

    const ciudadOrigenId = tropasValidas[0].puntoId;
    const todasMismaCiudad = tropasValidas.every((t) => t.puntoId === ciudadOrigenId);
    if (!todasMismaCiudad) {
        estado.mensaje = "Error: las tropas seleccionadas no están en la misma ciudad.";
        return false;
    }

    const camino = obtenerCaminoEntre(estado.caminos, ciudadOrigenId, puntoDestinoId);
    if (!camino) {
        estado.mensaje = "Ese punto no tiene conexión directa por camino desde la ubicación actual.";
        return false;
    }

    const destino = obtenerPunto(puntoDestinoId);
    for (const tropa of tropasValidas) {
        const velocidad =
            typeof obtenerVelocidadUnidad === "function"
                ? obtenerVelocidadUnidad(tropa)
                : (tropa.velocidad ?? 1);
        const turnosTotales = calcularTurnosCamino(camino.distancia, velocidad);

        tropa.camino = {
            origenId: ciudadOrigenId,
            destinoId: puntoDestinoId,
            distancia: camino.distancia,
            turnosTotales,
            progreso: 0
        };
        tropa.puntoId = null;
        tropa.esAtacante = false;
        tropa.enCombateCamino = false;
    }

    estado.modoMoverTropa = false;
    estado.puntoSeleccionadoId = puntoDestinoId;
    estado.mensaje =
        tropasValidas.length > 1
            ? `${tropasValidas.length} pelotones marchan hacia ${destino.nombre} (dist. ${camino.distancia}).`
            : `${tropasValidas[0].nombre} marcha hacia ${destino.nombre} (${calcularTurnosCamino(camino.distancia, typeof obtenerVelocidadUnidad === "function" ? obtenerVelocidadUnidad(tropasValidas[0]) : 1)} turno(s), dist. ${camino.distancia}).`;
    return true;
}

function obtenerDestinoPrincipalValido() {
    const puntoSel = obtenerPunto(estado.puntoSeleccionadoId);
    if (
        puntoSel &&
        puntoSel.tipo === "principal" &&
        puntoSel.propietario === "jugador"
    ) {
        return puntoSel;
    }
    return (
        estado.puntosInteres.find(
            (p) => p.tipo === "principal" && p.propietario === "jugador"
        ) || null
    );
}

function desplegarPelotonEnPrincipal() {
    const tropa = obtenerTropa(estado.tropaSeleccionadaId);
    if (!tropa || tropa.propietario !== "jugador" || tropa.desplegado !== false) return;

    const destinoPrincipal = obtenerDestinoPrincipalValido();
    if (!destinoPrincipal) {
        estado.mensaje = "No controlas ningún punto principal para desplegar.";
        actualizarUI();
        return;
    }

    const presentesEnDestino = obtenerPelotonesEnPunto(destinoPrincipal.id);
    const hayHostiles = presentesEnDestino.some(
        (e) => e.propietario !== tropa.propietario
    );

    tropa.desplegado = true;
    tropa.puntoId = destinoPrincipal.id;
    tropa.camino = null;
    tropa.enCombateCamino = false;
    tropa.ordenLlegada = siguienteOrden();
    tropa.esAtacante = hayHostiles;

    if (hayHostiles) {
        for (const p of presentesEnDestino) {
            p.esAtacante = false;
        }
        estado.ui.combatePuntoId = destinoPrincipal.id;
        estado.ui.combateCaminoClave = null;
        estado.mensaje = `${tropa.nombre} desplegado y en combate en ${destinoPrincipal.nombre}.`;
    } else {
        tropa.esAtacante = false;
        estado.mensaje = `${tropa.nombre} desplegado en el punto principal ${destinoPrincipal.nombre}.`;
    }

    estado.modoMoverTropa = false;
    estado.puntoSeleccionadoId = destinoPrincipal.id;
    estado.tropasSeleccionadasIds = [tropa.id];
    actualizarUI();
}

function manejarClicTropa(tropaId, ev = null) {
    const acumular = Boolean(ev && (ev.ctrlKey || ev.metaKey || ev.shiftKey));
    seleccionarPelotonConOpciones(tropaId, { acumular });
}

function manejarClicPunto(puntoId) {
    const punto = obtenerPunto(puntoId);
    if (!punto) return;

    const grupoSeleccionado = obtenerTropasSeleccionadasValidas();
    const tropaActual = obtenerTropa(estado.tropaSeleccionadaId);
    const origenMovimiento =
        grupoSeleccionado.length > 0 ? grupoSeleccionado[0].puntoId : tropaActual?.puntoId;

    if (
        estado.modoMoverTropa &&
        origenMovimiento &&
        estanConectados(estado.caminos, origenMovimiento, puntoId)
    ) {
        const objetivoMovimiento =
            grupoSeleccionado.length > 0 ? grupoSeleccionado : tropaActual;
        ordenarMarchaACiudad(objetivoMovimiento, puntoId);
        actualizarUI();
        return;
    }

    estado.modoMoverTropa = false;
    estado.puntoSeleccionadoId = puntoId;

    const pelotonesEnPunto = obtenerPelotonesEnPunto(puntoId);
    const pelotonJugador = pelotonesEnPunto.find((p) => p.propietario === "jugador");
    if (pelotonJugador) {
        estado.tropaSeleccionadaId = pelotonJugador.id;
        estado.tropasSeleccionadasIds = [pelotonJugador.id];
    } else if (pelotonesEnPunto.length > 0) {
        estado.tropaSeleccionadaId = pelotonesEnPunto[0].id;
        estado.tropasSeleccionadasIds = [];
    }

    if (hayCombateEnPunto(puntoId)) {
        estado.ui.combatePuntoId = puntoId;
        estado.ui.combateCaminoClave = null;
        estado.mensaje = `Combate en curso en ${punto.nombre}.`;
    } else {
        if (estado.ui.combatePuntoId === puntoId) {
            estado.ui.combatePuntoId = null;
        }
        estado.mensaje = `Punto seleccionado: ${punto.nombre}.`;
    }

    actualizarUI();
}

function manejarClicConstruccionBase(construccionId) {
    const construccion = obtenerConstruccionBase(construccionId);
    if (!construccion) return;
    baseEstado.construccionSeleccionadaId = construccion.id;
    if (construccion.id !== "b_ent_prin") {
        estado.ui.menuEntrenamientoAbierto = false;
        estado.ui.unidadFichaId = null;
    }
    if (construccion.id !== "b_fab_sec1") {
        estado.ui.menuFabricacionAbierto = false;
        estado.ui.objetoFichaId = null;
    }
    estado.mensaje = `${construccion.nombre} (${construccion.construido ? "Construida" : "No construida"}).`;
    actualizarUI();
}

function manejarClicNodoInvestigacion(nodoId) {
    const nodo = obtenerNodoInvestigacion(nodoId);
    if (!nodo) return;
    invEstado.nodoSeleccionadoId = nodo.id;
    estado.mensaje = `Nodo de investigación: ${nodo.nombre}.`;
    actualizarUI();
}

function investigarNodoSeleccionado() {
    const nodo = obtenerNodoInvestigacion(invEstado.nodoSeleccionadoId);
    if (!nodo || nodo.investigado) return;

    const faltantes =
        typeof obtenerRequisitosFaltantes === "function"
            ? obtenerRequisitosFaltantes(invEstado, nodo)
            : [];

    if (faltantes.length > 0) {
        estado.mensaje = `Falta investigar: ${faltantes.join(" y ")} antes de ${nodo.nombre}.`;
        actualizarUI();
        return;
    }

    const coste = nodo.costeInvestigacion ?? 0;
    if ((estado.recursos.investigacion || 0) < coste) {
        estado.mensaje = `No tienes suficiente Investigación para ${nodo.nombre} (requiere ${coste}).`;
        actualizarUI();
        return;
    }

    estado.recursos.investigacion -= coste;
    nodo.investigado = true;
    estado.mensaje = `Investigación completada: ${nodo.nombre}.`;
    actualizarUI();
}

function construirPuntoBase() {
    const construccion = obtenerConstruccionBase(baseEstado.construccionSeleccionadaId);
    if (!construccion || construccion.construido) return;
    const coste = construccion.coste ?? 15;
    if (estado.recursos.dinero < coste) return;

    estado.recursos.dinero -= coste;
    construccion.construido = true;
    construccion.propietario = "jugador";
    estado.mensaje = `Construcción completada: ${construccion.nombre} (Coste: ${coste} dinero).`;
    actualizarUI();
}

function calcularEquipoRequeridoUnidad(modelo, efectivos = null) {
    if (!modelo || !modelo.requiereEquipo) return 0;
    const baseEf = efectivos ?? modelo.efectivosBase ?? 40;
    const ratio = modelo.equipoPorEfectivo ?? 1;
    return Math.max(0, Math.round(baseEf * ratio));
}

function entrenarPelotonEnCuartel(tipoUnidadId = "peloton_irregular") {
    const cuartel = obtenerConstruccionBase("b_ent_prin");
    if (!cuartel || !cuartel.construido) return;

    const modelo = obtenerTipoUnidad(tipoUnidadId);

    if (!unidadCumpleRequisitosTecnologia(modelo)) {
        const nombreTec =
            obtenerNodoInvestigacion(modelo.requiereTecnologia)?.nombre ||
            modelo.requiereTecnologia;
        estado.mensaje = `Debes investigar ${nombreTec} para entrenar ${modelo.nombre || modelo.id}.`;
        actualizarUI();
        return;
    }

    const costeDinero = modelo.costeDinero ?? 15;
    const costeEfectivos = modelo.efectivosBase ?? 40;
    const equipoId = modelo.requiereEquipo || null;
    const cantidadEquipo = calcularEquipoRequeridoUnidad(modelo, costeEfectivos);
    const stockEquipo = equipoId ? obtenerStockEquipo(estado.inventario, equipoId) : 0;
    const nombreEquipo = equipoId ? obtenerNombreEquipo(equipoId) : null;

    if (estado.recursos.dinero < costeDinero) {
        estado.mensaje = `Dinero insuficiente para formar ${modelo.nombre || modelo.id} (requiere ${costeDinero}).`;
        actualizarUI();
        return;
    }

    if (estado.recursos.efectivos < costeEfectivos) {
        estado.mensaje = `Efectivos insuficientes para formar ${modelo.nombre || modelo.id} (requiere ${costeEfectivos}).`;
        actualizarUI();
        return;
    }

    if (equipoId && stockEquipo < cantidadEquipo) {
        estado.mensaje = `Equipo insuficiente: necesitas ${cantidadEquipo} ${nombreEquipo} (tienes ${stockEquipo}).`;
        actualizarUI();
        return;
    }

    estado.recursos.dinero -= costeDinero;
    estado.recursos.efectivos -= costeEfectivos;
    if (equipoId && cantidadEquipo > 0) {
        if (!estado.inventario) estado.inventario = {};
        estado.inventario[equipoId] = stockEquipo - cantidadEquipo;
    }

    const nombrePeloton = formatearNombrePeloton("jugador");
    const nombreModelo = modelo.nombre || modelo.etiquetaTipo || modelo.id;

    estado.colaEntrenamiento.push({
        id: `cola_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        nombre: nombrePeloton,
        tipoUnidad: modelo.id,
        tropas: costeEfectivos,
        ataqueBase: modelo.ataqueBase,
        defensaBase: modelo.defensaBase,
        perforacion: modelo.perforacion,
        blindaje: modelo.blindaje,
        velocidad: modelo.velocidad ?? 1,
        efectivosBase: costeEfectivos,
        equipoUsado: equipoId,
        cantidadEquipoUsada: cantidadEquipo,
        imagen: modelo.imagen,
        turnosRestantes: TURNOS_ENTRENAMIENTO_BASE
    });

    const textoEquipo = nombreEquipo ? ` · ${cantidadEquipo} ${nombreEquipo}` : "";
    estado.mensaje = `${nombrePeloton} (${nombreModelo}) añadido a la cola del Cuartel de Mando (${TURNOS_ENTRENAMIENTO_BASE} turnos${textoEquipo}).`;
    actualizarUI();
}

// Solo entrena de uno en uno: únicamente el primer elemento en cola avanza su cuenta atrás.
function avanzarColaEntrenamiento() {
    if (!Array.isArray(estado.colaEntrenamiento) || estado.colaEntrenamiento.length === 0) {
        return;
    }

    const primero = estado.colaEntrenamiento[0];
    primero.turnosRestantes -= 1;

    if (primero.turnosRestantes <= 0) {
        estado.colaEntrenamiento.shift();

        const nuevoPeloton = {
            id: `peloton_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
            nombre: primero.nombre,
            tipoUnidad: primero.tipoUnidad,
            propietario: "jugador",
            tropas: primero.tropas,
            ataqueBase: primero.ataqueBase,
            defensaBase: primero.defensaBase,
            perforacion: primero.perforacion,
            blindaje: primero.blindaje,
            velocidad: primero.velocidad ?? 1,
            efectivosBase: primero.efectivosBase,
            imagen: primero.imagen,
            puntoId: null,
            camino: null,
            desplegado: false,
            enCombateCamino: false,
            ordenLlegada: siguienteOrden(),
            esAtacante: false
        };
        estado.ejercitos.push(nuevoPeloton);
        estado.tropaSeleccionadaId = nuevoPeloton.id;
        estado.mensaje = `${nuevoPeloton.nombre} completó su entrenamiento y está listo para desplegar en un punto principal.`;
    }
}

function objetoEstaDesbloqueado(objeto) {
    if (!objeto) return false;
    if (!objeto.requiereTecnologia) return true;
    if (typeof estaTecnologiaInvestigada === "function") {
        return estaTecnologiaInvestigada(invEstado, objeto.requiereTecnologia);
    }
    const nodo = obtenerNodoInvestigacion(objeto.requiereTecnologia);
    return Boolean(nodo && nodo.investigado);
}

function obtenerCantidadFabricacion(objetoId) {
    const raw = estado.ui?.cantidadesFabricacion?.[objetoId];
    if (raw === 0) return 0;
    const n = Math.floor(Number(raw));
    return Number.isFinite(n) && n >= 1 ? n : 1;
}

function fabricarObjetoArmamento(objetoId, cantidadSolicitada = null) {
    const fabrica = obtenerConstruccionBase("b_fab_sec1");
    if (!fabrica || !fabrica.construido) {
        estado.mensaje = "Debes construir Fábrica de Armamento Ligero primero.";
        actualizarUI();
        return;
    }

    const objeto =
        typeof obtenerObjetoFabricacion === "function"
            ? obtenerObjetoFabricacion(objetoId)
            : null;
    if (!objeto) return;

    if (!objetoEstaDesbloqueado(objeto)) {
        const nombreTec =
            obtenerNodoInvestigacion(objeto.requiereTecnologia)?.nombre ||
            objeto.requiereTecnologia ||
            "la tecnología requerida";
        estado.mensaje = `Debes investigar ${nombreTec} para fabricar ${objeto.nombre}.`;
        actualizarUI();
        return;
    }

    const rawCantidad =
        cantidadSolicitada !== null ? cantidadSolicitada : obtenerCantidadFabricacion(objeto.id);
    const cantidad = Math.floor(Number(rawCantidad));
    if (!Number.isFinite(cantidad) || cantidad < 1) {
        estado.mensaje = `Indica una cantidad válida (mínimo 1) para fabricar ${objeto.nombre}.`;
        actualizarUI();
        return;
    }

    const costeUnitario = objeto.costeMateriales ?? 10;
    const costeTotal = costeUnitario * cantidad;
    const materialesActuales = estado.recursos.materiales || 0;
    if (materialesActuales < costeTotal) {
        estado.mensaje = `Materiales insuficientes para fabricar ${cantidad}x ${objeto.nombre} (requiere ${costeTotal}, tienes ${materialesActuales}).`;
        actualizarUI();
        return;
    }

    estado.recursos.materiales = materialesActuales - costeTotal;
    if (!estado.inventario) estado.inventario = {};
    estado.inventario[objeto.id] = (estado.inventario[objeto.id] || 0) + cantidad;

    estado.mensaje = `Fabricado ${cantidad}x ${objeto.nombre} (Coste: ${costeTotal} Mat. · en almacén: ${estado.inventario[objeto.id]}).`;
    actualizarUI();
}

function resolverCombatesEnCaminos() {
    const encuentros = obtenerEncuentrosEnCaminos();
    const tramosEnCombate = new Set(encuentros.map((enc) => enc.clave));

    for (const tropa of obtenerTropasEnCaminoActivas()) {
        const clave = claveTramoCamino(tropa.camino);
        if (!tramosEnCombate.has(clave)) {
            tropa.enCombateCamino = false;
        }
    }

    if (estado.ui.combateCaminoClave && !tramosEnCombate.has(estado.ui.combateCaminoClave)) {
        estado.ui.combateCaminoClave = null;
    }

    if (encuentros.length === 0) return [];

    const resumen = [];

    for (const { tropas } of encuentros) {
        for (const u of tropas) {
            u.enCombateCamino = true;
            u.esAtacante = true; // En camino ambos son atacantes, ninguno defiende
        }

        const bajasPendientes = new Map(tropas.map((u) => [u.id, 0]));

        for (const unidad of tropas) {
            const enemigos = tropas.filter((e) => e.propietario !== unidad.propietario);
            if (enemigos.length === 0) continue;

            const aportes = enemigos.map((enemigo) => {
                const statsActor = obtenerStatsUnidad(unidad);
                const statsObjetivo = obtenerStatsUnidad(enemigo);
                const baseAtaque =
                    typeof calcularValorAtaquePeloton === "function"
                        ? calcularValorAtaquePeloton(unidad)
                        : calcularValorRolPeloton({ ...unidad, esAtacante: true });
                const reduccionBlindaje = Math.max(
                    0,
                    statsObjetivo.blindaje - statsActor.perforacion
                );
                return {
                    enemigo,
                    valor: Math.max(1, baseAtaque - reduccionBlindaje)
                };
            });

            const sumaValores = aportes.reduce((acc, item) => acc + item.valor, 0);
            const totalAtaque =
                typeof calcularValorAtaquePeloton === "function"
                    ? calcularValorAtaquePeloton(unidad)
                    : calcularValorRolPeloton({ ...unidad, esAtacante: true });

            for (const { enemigo, valor } of aportes) {
                const proporcion =
                    sumaValores > 0 ? Math.round((valor * totalAtaque) / sumaValores) : 0;
                const bajas = Math.min(valor, Math.max(1, proporcion));
                bajasPendientes.set(
                    enemigo.id,
                    (bajasPendientes.get(enemigo.id) || 0) + bajas
                );
            }
        }

        for (const unidad of tropas) {
            const bajas = bajasPendientes.get(unidad.id) || 0;
            unidad.tropas = Math.max(0, unidad.tropas - bajas);
        }

        const muestra = tropas[0]?.camino;
        const tramoNombre = muestra
            ? `${obtenerPunto(muestra.origenId)?.nombre || "origen"} ↔ ${obtenerPunto(muestra.destinoId)?.nombre || "destino"}`
            : "camino";

        const supervivientes = tropas.filter((t) => t.tropas > 0);
        const bandosVivos = new Set(supervivientes.map((t) => t.propietario));

        if (bandosVivos.size === 1) {
            const [ganador] = bandosVivos;
            for (const s of supervivientes) {
                s.enCombateCamino = false;
            }
            resumen.push(`Escaramuza ganada por ${ganador} en ${tramoNombre}`);
        } else if (bandosVivos.size > 1) {
            resumen.push(`Combate en camino (${tramoNombre})`);
        } else {
            resumen.push(`Aniquilación mutua en ${tramoNombre}`);
        }
    }

    estado.ejercitos = estado.ejercitos.filter((e) => e.tropas > 0);
    sincronizarSeleccionesTrasBajas();

    const encuentrosRestantes = new Set(obtenerEncuentrosEnCaminos().map((e) => e.clave));
    if (estado.ui.combateCaminoClave && !encuentrosRestantes.has(estado.ui.combateCaminoClave)) {
        estado.ui.combateCaminoClave = null;
    }

    return resumen;
}

function resolverCombatesEnPuntos() {
    const resumenCombates = [];

    for (const punto of estado.puntosInteres) {
        const { enCombate, atacantes, defensores } = obtenerParticipantesCombate(punto.id);
        if (!enCombate) continue;

        const presentes = [...atacantes, ...defensores];
        const bajasPendientes = new Map(presentes.map((u) => [u.id, 0]));

        for (const unidad of presentes) {
            const enemigos = presentes.filter((e) => e.propietario !== unidad.propietario);
            if (enemigos.length === 0) continue;

            const aportesPorEnemigo = enemigos.map((enemigo) => ({
                enemigo,
                valor:
                    typeof calcularValorContraObjetivo === "function"
                        ? calcularValorContraObjetivo(unidad, enemigo)
                        : calcularValorRolPeloton(unidad)
            }));

            const sumaValores = aportesPorEnemigo.reduce((acc, item) => acc + item.valor, 0);
            const totalRol = calcularValorRolPeloton(unidad);

            for (const { enemigo, valor } of aportesPorEnemigo) {
                const proporcion =
                    sumaValores > 0 ? Math.round((valor * totalRol) / sumaValores) : 0;
                const bajas = Math.min(valor, Math.max(1, proporcion));
                bajasPendientes.set(
                    enemigo.id,
                    (bajasPendientes.get(enemigo.id) || 0) + bajas
                );
            }
        }

        for (const unidad of presentes) {
            const bajas = bajasPendientes.get(unidad.id) || 0;
            unidad.tropas = Math.max(0, unidad.tropas - bajas);
        }

        estado.ejercitos = estado.ejercitos.filter((e) => e.tropas > 0);
        sincronizarSeleccionesTrasBajas();

        const restantes = obtenerPelotonesEnPunto(punto.id);
        const bandosRestantes = new Set(restantes.map((r) => r.propietario));

        if (bandosRestantes.size === 1) {
            const [ganador] = bandosRestantes;
            if (punto.propietario !== ganador) {
                punto.propietario = ganador;
                resumenCombates.push(`${punto.nombre} capturada por ${ganador}`);
            } else {
                resumenCombates.push(`Combate resuelto en ${punto.nombre}`);
            }
            limpiarCombateSiTermino(punto.id);
        } else if (bandosRestantes.size > 1) {
            resumenCombates.push(`Combate en curso en ${punto.nombre}`);
        } else {
            resumenCombates.push(`Bajas mutuas en ${punto.nombre}`);
            limpiarCombateSiTermino(punto.id);
        }
    }

    if (estado.ui.combatePuntoId && !hayCombateEnPunto(estado.ui.combatePuntoId)) {
        estado.ui.combatePuntoId = null;
    }

    if (resumenCombates.length > 0) {
        estado.mensaje = resumenCombates.join(" · ");
    }
}

function calcularProduccionRecursosPorTurno() {
    const porTurno = {
        dinero: 0,
        investigacion: 0,
        materiales: 0,
        efectivos: 0
    };

    for (const [construccionId, prod] of Object.entries(PRODUCCION_BASE_POR_TURNO)) {
        if (construccionId.startsWith("b_eco_") || construccionId.startsWith("b_fab_")) continue;
        const edificio = obtenerConstruccionBase(construccionId);
        if (edificio && edificio.construido) {
            porTurno[prod.recurso] = (porTurno[prod.recurso] || 0) + prod.cantidad;
        }
    }

    if (typeof calcularIngresoTotalDineroBase === "function") {
        porTurno.dinero += calcularIngresoTotalDineroBase(estado.puntosInteres, baseEstado);
    }

    if (typeof calcularIngresoTotalMaterialesBase === "function") {
        porTurno.materiales += calcularIngresoTotalMaterialesBase(estado.puntosInteres, baseEstado);
    }

    return porTurno;
}

function avanzarProduccionBasePorTurno() {
    const porTurno = calcularProduccionRecursosPorTurno();
    for (const [recurso, cantidad] of Object.entries(porTurno)) {
        if (cantidad > 0) {
            estado.recursos[recurso] = (estado.recursos[recurso] || 0) + cantidad;
        }
    }
}

function avanzarTick() {
    try {
        estado.ciclos += 1;

        const tramosBloqueados = new Set(
            obtenerEncuentrosEnCaminos().map((enc) => enc.clave)
        );

        for (const tropa of estado.ejercitos) {
            if (tropa.camino && tropa.desplegado !== false && tropa.tropas > 0) {
                const clave = claveTramoCamino(tropa.camino);
                if (tropa.enCombateCamino || (clave && tramosBloqueados.has(clave))) {
                    continue;
                }

                const velocidad =
                    typeof obtenerVelocidadUnidad === "function"
                        ? obtenerVelocidadUnidad(tropa)
                        : (tropa.velocidad ?? 1);
                const turnosTotales =
                    tropa.camino.turnosTotales ||
                    calcularTurnosCamino(tropa.camino.distancia ?? 4, velocidad);

                tropa.camino.progreso += 1 / turnosTotales;
                if (tropa.camino.progreso >= 0.9999) {
                    const destino = obtenerPunto(tropa.camino.destinoId);
                    if (!destino) {
                        tropa.camino = null;
                        tropa.enCombateCamino = false;
                        continue;
                    }

                    tropa.camino = null;
                    tropa.enCombateCamino = false;
                    tropa.puntoId = destino.id;
                    tropa.ordenLlegada = siguienteOrden();

                    const presentesEnDestino = obtenerPelotonesEnPunto(destino.id).filter(
                        (e) => e.id !== tropa.id
                    );
                    const hayHostiles = presentesEnDestino.some(
                        (e) => e.propietario !== tropa.propietario
                    );

                    if (hayHostiles) {
                        const yaHabiaAtacantesDeEsteBando = presentesEnDestino.some(
                            (e) => e.esAtacante === true && e.propietario === tropa.propietario
                        );
                        if (!yaHabiaAtacantesDeEsteBando) {
                            for (const p of presentesEnDestino) {
                                p.esAtacante = false;
                            }
                        }
                        tropa.esAtacante = true;
                        estado.mensaje = `${tropa.nombre} ataca ${destino.nombre}.`;
                    } else {
                        tropa.esAtacante = false;
                        if (destino.propietario !== tropa.propietario) {
                            destino.propietario = tropa.propietario;
                        }
                        estado.mensaje = `${tropa.nombre} ha llegado a ${destino.nombre}.`;
                    }
                }
            }
        }

        const resumenCaminos = resolverCombatesEnCaminos();
        resolverCombatesEnPuntos();
        if (resumenCaminos.length > 0) {
            estado.mensaje = estado.mensaje
                ? `${estado.mensaje} · ${resumenCaminos.join(" · ")}`
                : resumenCaminos.join(" · ");
        }

        recalcularDominioRegiones(estado.regiones, estado.puntosInteres);
        avanzarProduccionBasePorTurno();
        avanzarColaEntrenamiento();

        sincronizarSeleccionesTrasBajas();
        if (typeof obtenerTropasSeleccionadasValidas === "function") {
            obtenerTropasSeleccionadasValidas();
        }

        actualizarUI();
    } catch (err) {
        console.error("Error en avanzarTick:", err);
    }
}

function badgeHTML(propietario) {
    return `<span class="badge badge-${propietario}">${propietario}</span>`;
}

function renderBarraRecursosCompartidos() {
    const porTurno = calcularProduccionRecursosPorTurno();
    const actualizarIngresoTurno = (el, cantidad) => {
        if (!el) return;
        const valor = Math.max(0, Number(cantidad) || 0);
        el.textContent = `+${valor} x turno`;
        el.classList.toggle("sin-ingreso", valor <= 0);
    };

    elRecDinero.textContent = estado.recursos.dinero;
    elRecInvestigacion.textContent = estado.recursos.investigacion;
    elRecMateriales.textContent = estado.recursos.materiales;
    elRecEfectivos.textContent = estado.recursos.efectivos;

    actualizarIngresoTurno(elRecDineroTurno, porTurno.dinero);
    actualizarIngresoTurno(elRecInvestigacionTurno, porTurno.investigacion);
    actualizarIngresoTurno(elRecMaterialesTurno, porTurno.materiales);
    actualizarIngresoTurno(elRecEfectivosTurno, porTurno.efectivos);
}

function renderTarjetaPelotonCombate(peloton) {
    const modelo = obtenerTipoUnidad(peloton.tipoUnidad);
    const refEfectivos = peloton.efectivosBase ?? modelo.efectivosBase;
    const porcentaje = Math.max(
        0,
        Math.min(100, Math.round((peloton.tropas / refEfectivos) * 100))
    );
    const claseBarra =
        porcentaje > 60 ? "barra-alta" : porcentaje > 25 ? "barra-media" : "barra-baja";

    return `
    <div class="combate-peloton">
      <div class="combate-peloton-top">
        <span>${peloton.nombre}</span>
        <span>${peloton.tropas} / ${refEfectivos} efectivos</span>
      </div>
      <div class="barra-fuerza-fondo">
        <div class="barra-fuerza-relleno ${claseBarra}" style="width: ${porcentaje}%"></div>
      </div>
    </div>
  `;
}

function renderizarPantallaCombate() {
    if (estado.ui.mapaActivo !== "conquista") {
        elPantallaCombate.classList.add("oculto");
        return;
    }

    const caminoClave = estado.ui.combateCaminoClave;
    if (caminoClave) {
        const encuentro = obtenerEncuentrosEnCaminos().find((e) => e.clave === caminoClave);
        if (!encuentro) {
            estado.ui.combateCaminoClave = null;
            elPantallaCombate.classList.add("oculto");
            return;
        }

        const muestra = encuentro.tropas[0]?.camino;
        const origen = obtenerPunto(muestra?.origenId)?.nombre || "origen";
        const destino = obtenerPunto(muestra?.destinoId)?.nombre || "destino";

        const bandosMap = new Map();
        for (const t of encuentro.tropas) {
            if (!bandosMap.has(t.propietario)) bandosMap.set(t.propietario, []);
            bandosMap.get(t.propietario).push(t);
        }
        const grupos = Array.from(bandosMap.entries());

        elPantallaCombate.classList.remove("oculto");
        elCombateTitulo.textContent = `Combate en camino: ${origen} ↔ ${destino}`;
        elCombateSubtitulo.textContent =
            "Encuentro en ruta · Ambos bandos atacan (sin defensor)";

        const renderBandoRuta = ([bando, tropas]) =>
            `<div class="combate-bando-etiqueta">${ETIQUETA_BANDO[bando] || bando} (Atacantes)</div>` +
            tropas.map(renderTarjetaPelotonCombate).join("");

        elCombateAtacantes.innerHTML = grupos[0]
            ? renderBandoRuta(grupos[0])
            : `<p class="texto-suave">Sin fuerzas</p>`;
        elCombateDefensores.innerHTML =
            grupos.slice(1).map(renderBandoRuta).join("") ||
            `<p class="texto-suave">Sin bando rival</p>`;
        return;
    }

    const puntoId = estado.ui.combatePuntoId;
    if (!puntoId) {
        elPantallaCombate.classList.add("oculto");
        return;
    }

    const { enCombate, atacantes, defensores } = obtenerParticipantesCombate(puntoId);
    if (!enCombate) {
        elPantallaCombate.classList.add("oculto");
        estado.ui.combatePuntoId = null;
        return;
    }

    const punto = obtenerPunto(puntoId);
    elPantallaCombate.classList.remove("oculto");
    elCombateTitulo.textContent = `Combate en ${punto ? punto.nombre : "punto"}`;
    elCombateSubtitulo.textContent = `Atacantes: ${atacantes.length} · Defensores: ${defensores.length}`;

    elCombateAtacantes.innerHTML =
        atacantes.map(renderTarjetaPelotonCombate).join("") ||
        `<p class="texto-suave">Sin atacantes</p>`;

    elCombateDefensores.innerHTML =
        defensores.map(renderTarjetaPelotonCombate).join("") ||
        `<p class="texto-suave">Sin defensores</p>`;
}

function renderizarModoMapaYMenus() {
    const modo = estado.ui.mapaActivo;
    const esConquista = modo === "conquista";
    const esBase = modo === "base";
    const esInvestigacion = modo === "investigacion";

    elLayout.classList.toggle("panel-oculto", estado.ui.panelOculto);
    elBtnTogglePanel.textContent = estado.ui.panelOculto ? "Mostrar panel" : "Ocultar panel";

    elTabMapaConquista.classList.toggle("activa", esConquista);
    elTabMapaBase.classList.toggle("activa", esBase || esInvestigacion);
    elTabMapaConquista.setAttribute("aria-selected", String(esConquista));
    elTabMapaBase.setAttribute("aria-selected", String(esBase || esInvestigacion));

    elMapaConquistaSVG.classList.toggle("oculto", !esConquista);
    elMapaBaseSVG.classList.toggle("oculto", !esBase);
    if (elMapaInvestigacionSVG) {
        elMapaInvestigacionSVG.classList.toggle("oculto", !esInvestigacion);
    }

    if (esInvestigacion) {
        elTituloMapa.textContent = "Mapa de Investigación — Árbol Tecnológico";
        elAyudaMapa.textContent =
            "Selecciona un nodo para consultar sus requisitos, coste y desbloqueos.";
        elTabsMenusConquista.classList.add("oculto");
        elCabeceraMenuBase.classList.add("oculto");
        if (elMenuInvestigacion) elMenuInvestigacion.classList.remove("oculto");
        elPanelTabEstado.classList.add("oculto");
        elPanelTabTropas.classList.add("oculto");
    } else if (esBase) {
        elTituloMapa.textContent = "Mapa de Base — Zonas y Construcciones";
        elAyudaMapa.textContent =
            "Selecciona una construcción para gestionar tu base, entrenar tropas, fabricar equipo o investigar.";
        elTabsMenusConquista.classList.add("oculto");
        elCabeceraMenuBase.classList.remove("oculto");
        if (elMenuInvestigacion) elMenuInvestigacion.classList.add("oculto");
        elPanelTabEstado.classList.remove("oculto");
        elPanelTabTropas.classList.add("oculto");
        elEstadoModoConquista.classList.add("oculto");
        elEstadoModoBase.classList.remove("oculto");
    } else {
        elTituloMapa.textContent = "Mapa Estratégico — Pelotones y Caminos";
        elAyudaMapa.textContent =
            "Selecciona un pelotón en el mapa o en la pestaña Tropas, despliega en un punto principal o mueve por caminos.";
        elTabsMenusConquista.classList.remove("oculto");
        elCabeceraMenuBase.classList.add("oculto");
        if (elMenuInvestigacion) elMenuInvestigacion.classList.add("oculto");
        elEstadoModoConquista.classList.remove("oculto");
        elEstadoModoBase.classList.add("oculto");

        const esEstado = estado.ui.tabActiva === "estado";
        elTabEstado.classList.toggle("activa", esEstado);
        elTabTropas.classList.toggle("activa", !esEstado);
        elTabEstado.setAttribute("aria-selected", String(esEstado));
        elTabTropas.setAttribute("aria-selected", String(!esEstado));

        elPanelTabEstado.classList.toggle("oculto", !esEstado);
        elPanelTabTropas.classList.toggle("oculto", esEstado);
    }
}

function renderizarFichaUnidad() {
    if (!elTarjetaInfoUnidad || !elFondoFichaUnidad || !elContenidoFichaUnidad) return;

    const tipoId = estado.ui?.unidadFichaId;
    const unidad =
        tipoId && typeof obtenerTipoUnidad === "function"
            ? obtenerTipoUnidad(tipoId)
            : null;

    if (!unidad || !unidad.id) {
        elTarjetaInfoUnidad.classList.add("oculto");
        elFondoFichaUnidad.classList.add("oculto");
        return;
    }

    const nombreVisible = unidad.nombre || unidad.etiquetaTipo || unidad.id;
    const efectivosBase = unidad.efectivosBase ?? 40;
    const equipoId = unidad.requiereEquipo || null;
    const cantidadEquipo = equipoId
        ? calcularEquipoRequeridoUnidad(unidad, efectivosBase)
        : 0;
    const nombreEquipo = equipoId ? obtenerNombreEquipo(equipoId) : "Ninguno";
    const stockEquipo = equipoId ? obtenerStockEquipo(estado.inventario, equipoId) : 0;
    const reqTec = unidad.requiereTecnologia
        ? (obtenerNodoInvestigacion(unidad.requiereTecnologia)?.nombre || unidad.requiereTecnologia)
        : "Ninguna";


    elContenidoFichaUnidad.innerHTML = `
      <div class="ficha-superior">
        <div class="ficha-marco-foto">
          <img
            src="${unidad.imagenTarjeta}"
            alt="${nombreVisible}"
            class="ficha-foto-objeto propietario-jugador"
          />
        </div>
        <div>
          <h2 class="ficha-titulo">${nombreVisible}</h2>
          <div class="ficha-subtitulo">
            ${unidad.categoria || unidad.etiquetaTipo || "Unidad"} · ${unidad.codigo || unidad.id}
          </div>
          <div class="ficha-metricas-destacadas">
            <div class="ficha-metrica-item">
              <span class="ficha-metrica-valor">${unidad.costeDinero ?? 0}</span>
              <span class="ficha-metrica-etiqueta">Dinero</span>
            </div>
            <div class="ficha-metrica-item">
              <span class="ficha-metrica-valor">${efectivosBase}</span>
              <span class="ficha-metrica-etiqueta">Efectivos</span>
            </div>
            <div class="ficha-metrica-item">
              <span class="ficha-metrica-valor">${unidad.velocidad ?? 1}</span>
              <span class="ficha-metrica-etiqueta">Velocidad</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ficha-cuerpo-columnas">
        <div>
          <div class="ficha-fila-dato"><strong>Ataque:</strong> ${unidad.ataqueBase ?? 0}</div>
          <div class="ficha-fila-dato"><strong>Defensa:</strong> ${unidad.defensaBase ?? 0}</div>
          <div class="ficha-fila-dato"><strong>Perforación:</strong> ${unidad.perforacion ?? 0}</div>
          <div class="ficha-fila-dato"><strong>Blindaje:</strong> ${unidad.blindaje ?? 0}</div>
          <div class="ficha-fila-dato"><strong>Equipo:</strong> ${equipoId ? `${cantidadEquipo} ${nombreEquipo} (${stockEquipo} disp.)` : "Ninguno"}</div>
          <div class="ficha-fila-dato"><strong>Tecnología:</strong> ${reqTec}</div>
        </div>
        <div>
          <div class="ficha-bloque-texto">
            <div class="ficha-bloque-titulo">Resumen</div>
            <p>${unidad.resumen || "Sin descripción táctica."}</p>
          </div>
          <div class="ficha-bloque-texto">
            <div class="ficha-bloque-titulo">Notas</div>
            <p>${unidad.notas || `Tiempo base de formación: ${TURNOS_ENTRENAMIENTO_BASE} turnos.`}</p>
          </div>
        </div>
      </div>
    `;

    elFondoFichaUnidad.classList.remove("oculto");
    elTarjetaInfoUnidad.classList.remove("oculto");
}

function renderizarUnidadesEntrenamiento(cuartelConstruido) {
    if (!elListaUnidadesEntrenamiento) return;

    const tiposBase =
        typeof obtenerTiposUnidadDisponibles === "function"
            ? obtenerTiposUnidadDisponibles()
            : Object.values(TIPOS_UNIDAD);

    const tiposVisibles = tiposBase.filter((unidad) =>
        unidadCumpleRequisitosTecnologia(unidad)
    );

    if (tiposVisibles.length === 0) {
        elListaUnidadesEntrenamiento.innerHTML = `<p class="texto-suave">No hay unidades disponibles.</p>`;
        return;
    }

    elListaUnidadesEntrenamiento.innerHTML = tiposVisibles
        .map((unidad) => {
            const nombreVisible = unidad.nombre || unidad.etiquetaTipo || unidad.id;
            const etiquetaSub = unidad.etiquetaTipo || "Unidad";
            const costeDinero = unidad.costeDinero ?? 0;
            const efectivosBase = unidad.efectivosBase ?? 0;
            const ataque = unidad.ataqueBase ?? 0;
            const defensa = unidad.defensaBase ?? 0;
            const perforacion = unidad.perforacion ?? 0;
            const blindaje = unidad.blindaje ?? 0;
            const velocidad = unidad.velocidad ?? 1;

            const equipoId = unidad.requiereEquipo || null;
            const cantidadEquipo = calcularEquipoRequeridoUnidad(unidad, efectivosBase);
            const nombreEquipo = equipoId ? obtenerNombreEquipo(equipoId) : null;
            const stockEquipo = equipoId ? obtenerStockEquipo(estado.inventario, equipoId) : 0;
            const tieneEquipo = !equipoId || stockEquipo >= cantidadEquipo;

            const puedeEntrenar =
                cuartelConstruido &&
                estado.recursos.dinero >= costeDinero &&
                estado.recursos.efectivos >= efectivosBase &&
                tieneEquipo;

            const textoRequisitoEquipo = equipoId
                ? `<div><strong>Equipo:</strong> ${cantidadEquipo} ${nombreEquipo} (${stockEquipo} disp.)</div>`
                : "";

            const etiquetaBotonEquipo = nombreEquipo ? ` · ${cantidadEquipo} ${nombreEquipo}` : "";

            return `
        <div class="tarjeta-unidad-entrenamiento" data-tipo-unidad="${unidad.id}">
          <div class="tarjeta-unidad-cabecera">
            <img
              src="${unidad.imagen}"
              alt="${nombreVisible}"
              class="tarjeta-unidad-icono propietario-jugador"
            />
            <div class="tarjeta-unidad-titulo">
              <strong>${nombreVisible}</strong>
              <span>${etiquetaSub} · ${TURNOS_ENTRENAMIENTO_BASE} turnos · Vel. ${velocidad}</span>
            </div>
            <button
              type="button"
              class="btn btn-pequeno btn-info-ficha"
              data-ficha-unidad-id="${unidad.id}"
              title="Ver ficha de unidad"
            >
              i
            </button>
          </div>
          <div class="tarjeta-unidad-stats">
            <div><strong>Precio:</strong> ${costeDinero} Dinero</div>
            <div><strong>Efectivos:</strong> ${efectivosBase}</div>
            <div><strong>Ataque:</strong> ${ataque}</div>
            <div><strong>Defensa:</strong> ${defensa}</div>
            <div><strong>Perforación:</strong> ${perforacion}</div>
            <div><strong>Blindaje:</strong> ${blindaje}</div>
            ${textoRequisitoEquipo}
          </div>
          <button
            class="btn btn-entrenar-tipo"
            type="button"
            data-tipo-id="${unidad.id}"
            ${puedeEntrenar ? "" : "disabled"}
          >
            Entrenar (${costeDinero} Dinero · ${efectivosBase} Ef.${etiquetaBotonEquipo})
          </button>
        </div>
      `;
        })
        .join("");

    elListaUnidadesEntrenamiento
        .querySelectorAll(".btn-entrenar-tipo")
        .forEach((btn) => {
            btn.addEventListener("click", () => {
                entrenarPelotonEnCuartel(btn.dataset.tipoId);
            });
        });

    elListaUnidadesEntrenamiento
        .querySelectorAll("[data-ficha-unidad-id]")
        .forEach((btn) => {
            btn.addEventListener("click", (ev) => {
                ev.stopPropagation();
                alternarFichaUnidad(btn.dataset.fichaUnidadId);
            });
        });
}

function renderizarFichaObjeto() {
    if (!elTarjetaInfoObjeto || !elFondoFichaObjeto || !elContenidoFichaObjeto) return;

    const objetoId = estado.ui?.objetoFichaId;
    const objeto =
        objetoId && typeof obtenerObjetoFabricacion === "function"
            ? obtenerObjetoFabricacion(objetoId)
            : null;

    if (!objeto) {
        elTarjetaInfoObjeto.classList.add("oculto");
        elFondoFichaObjeto.classList.add("oculto");
        return;
    }

    const stock = estado.inventario?.[objeto.id] || 0;
    const reqNombre = objeto.requiereTecnologia
        ? (obtenerNodoInvestigacion(objeto.requiereTecnologia)?.nombre || objeto.requiereTecnologia)
        : "Ninguna";

    elContenidoFichaObjeto.innerHTML = `
      <div class="ficha-superior">
        <div class="ficha-marco-foto">
          <img src="${objeto.imagen}" alt="${objeto.nombre}" class="ficha-foto-objeto" />
        </div>
        <div>
          <h2 class="ficha-titulo">${objeto.nombre}</h2>
          <div class="ficha-subtitulo">${objeto.categoria || "Equipamiento"} · ${objeto.codigo || objeto.id}</div>
          <div class="ficha-metricas-destacadas">
            <div class="ficha-metrica-item">
              <span class="ficha-metrica-valor">${objeto.costeMateriales ?? 0}</span>
              <span class="ficha-metrica-etiqueta">Materiales</span>
            </div>
            <div class="ficha-metrica-item">
              <span class="ficha-metrica-valor">${stock}</span>
              <span class="ficha-metrica-etiqueta">En almacén</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ficha-cuerpo-columnas">
        <div>
          <div class="ficha-fila-dato"><strong>Código:</strong> ${objeto.codigo || objeto.id}</div>
          <div class="ficha-fila-dato"><strong>Apilable:</strong> ${objeto.stackeable ? "Sí" : "No"}</div>
          <div class="ficha-fila-dato"><strong>Tecnología:</strong> ${reqNombre}</div>
        </div>
        <div>
          <div class="ficha-bloque-texto">
            <div class="ficha-bloque-titulo">Resumen</div>
            <p>${objeto.resumen || "Sin descripción."}</p>
          </div>
          <div class="ficha-bloque-texto">
            <div class="ficha-bloque-titulo">Notas</div>
            <p>${objeto.notas || "Sin notas adicionales."}</p>
          </div>
        </div>
      </div>
    `;

    elFondoFichaObjeto.classList.remove("oculto");
    elTarjetaInfoObjeto.classList.remove("oculto");
}

function renderizarFabricacionArmamento(fabricaConstruida) {
    if (!elBloqueFabricaArmamento) return;

    elBloqueFabricaArmamento.classList.toggle("oculto", !fabricaConstruida);
    if (!fabricaConstruida) {
        if (elApartadoMenuFabricacion) elApartadoMenuFabricacion.classList.add("oculto");
        if (elTarjetaInfoObjeto) elTarjetaInfoObjeto.classList.add("oculto");
        if (elFondoFichaObjeto) elFondoFichaObjeto.classList.add("oculto");
        return;
    }

    const todosObjetos =
        typeof obtenerObjetosFabricacion === "function" ? obtenerObjetosFabricacion() : [];
    const objetosVisibles = todosObjetos.filter(objetoEstaDesbloqueado);

    if (elResumenAlmacenFabricacion) {
        const resumenStock = objetosVisibles
            .map((obj) => `${obj.nombre}: <strong>${estado.inventario?.[obj.id] || 0}</strong>`)
            .join(" · ");
        elResumenAlmacenFabricacion.innerHTML = resumenStock || "Sin objetos desbloqueados.";
    }

    if (elBtnAbrirMenuFabricacion) {
        elBtnAbrirMenuFabricacion.textContent = estado.ui.menuFabricacionAbierto
            ? "Ocultar Menú de Fabricación"
            : "Menú de Fabricación";
    }

    const menuVisible = Boolean(estado.ui.menuFabricacionAbierto);
    if (elApartadoMenuFabricacion) {
        elApartadoMenuFabricacion.classList.toggle("oculto", !menuVisible);
    }

    if (menuVisible && elListaObjetosFabricacion) {
        const claveActual = objetosVisibles.map((o) => o.id).join(",");
        const necesitaReconstruir = elListaObjetosFabricacion.dataset.claveObjetos !== claveActual;

        const actualizarEstadoFila = (fila, obj) => {
            const stock = estado.inventario?.[obj.id] || 0;
            const cantidad = obtenerCantidadFabricacion(obj.id);
            const cantidadValida = Number.isFinite(cantidad) && cantidad >= 1;
            const costeUnitario = obj.costeMateriales ?? 10;
            const costeTotal = cantidadValida ? costeUnitario * cantidad : 0;
            const materialesActuales = estado.recursos.materiales || 0;
            const puedeFabricar = cantidadValida && materialesActuales >= costeTotal;

            const elMeta = fila.querySelector(".fila-objeto-meta");
            if (elMeta) {
                elMeta.innerHTML = `Coste: ${costeUnitario} Mat./u · Total: <strong>${costeTotal}</strong> Mat. · Stock: <strong>${stock}</strong>`;
            }

            const elInput = fila.querySelector(".input-cantidad-fabricacion");
            if (elInput && typeof document !== "undefined" && document.activeElement !== elInput) {
                elInput.value = String(cantidadValida ? cantidad : 1);
            }

            const elBtnMenos = fila.querySelector("[data-spinner-menos]");
            if (elBtnMenos) {
                elBtnMenos.disabled = !cantidadValida || cantidad <= 1;
            }

            const elBtnFabricar = fila.querySelector("[data-fabricar-id]");
            if (elBtnFabricar) {
                elBtnFabricar.disabled = !puedeFabricar;
                elBtnFabricar.textContent = cantidadValida
                    ? `Fabricar ${cantidad}x (${costeTotal} Mat.)`
                    : "Fabricar";
            }
        };

        if (necesitaReconstruir) {
            elListaObjetosFabricacion.dataset.claveObjetos = claveActual;
            elListaObjetosFabricacion.innerHTML = objetosVisibles
                .map((obj) => {
                    const cantidad = Math.max(1, obtenerCantidadFabricacion(obj.id));
                    return `
          <div class="fila-objeto-fabricacion" data-objeto-id="${obj.id}">
            <div class="fila-objeto-cabecera">
              <strong>${obj.nombre}</strong>
              <button
                type="button"
                class="btn btn-pequeno btn-info-ficha"
                data-ficha-id="${obj.id}"
                title="Ver ficha"
              >
                i
              </button>
            </div>
            <div class="texto-suave fila-objeto-meta"></div>
            <div class="fila-objeto-acciones">
              <label class="etiqueta-cantidad-fabricacion">
                <span>Cant.</span>
                <div class="spinner-cantidad-fabricacion">
                  <button
                    type="button"
                    class="btn-spinner-cantidad"
                    data-spinner-menos="${obj.id}"
                    aria-label="Reducir cantidad de ${obj.nombre}"
                  >−</button>
                  <input
                    type="number"
                    class="input-cantidad-fabricacion"
                    min="1"
                    step="1"
                    value="${cantidad}"
                    data-cantidad-id="${obj.id}"
                    aria-label="Cantidad a fabricar de ${obj.nombre}"
                  />
                  <button
                    type="button"
                    class="btn-spinner-cantidad"
                    data-spinner-mas="${obj.id}"
                    aria-label="Aumentar cantidad de ${obj.nombre}"
                  >+</button>
                </div>
              </label>
              <button
                type="button"
                class="btn btn-pequeno btn-fabricar-objeto"
                data-fabricar-id="${obj.id}"
              >
                Fabricar
              </button>
            </div>
          </div>
        `;
                })
                .join("");

            elListaObjetosFabricacion
                .querySelectorAll(".fila-objeto-fabricacion")
                .forEach((fila) => {
                    const objetoId = fila.dataset.objetoId;
                    const obj = objetosVisibles.find((o) => o.id === objetoId);
                    if (!obj) return;

                    const elInput = fila.querySelector(".input-cantidad-fabricacion");
                    const elBtnMenos = fila.querySelector("[data-spinner-menos]");
                    const elBtnMas = fila.querySelector("[data-spinner-mas]");
                    const elBtnFabricar = fila.querySelector("[data-fabricar-id]");
                    const elBtnFicha = fila.querySelector("[data-ficha-id]");

                    const fijarCantidad = (nuevaCantidad) => {
                        if (!estado.ui.cantidadesFabricacion) estado.ui.cantidadesFabricacion = {};
                        const normalizada = Math.max(1, Math.floor(Number(nuevaCantidad) || 1));
                        estado.ui.cantidadesFabricacion[objetoId] = normalizada;
                        if (elInput) elInput.value = String(normalizada);
                        actualizarEstadoFila(fila, obj);
                    };

                    if (elBtnMenos) {
                        elBtnMenos.addEventListener("click", () => {
                            const actual = Math.max(1, obtenerCantidadFabricacion(objetoId));
                            fijarCantidad(actual - 1);
                        });
                    }

                    if (elBtnMas) {
                        elBtnMas.addEventListener("click", () => {
                            const actual = Math.max(0, obtenerCantidadFabricacion(objetoId));
                            fijarCantidad(actual + 1);
                        });
                    }

                    if (elInput) {
                        elInput.addEventListener("input", () => {
                            if (!estado.ui.cantidadesFabricacion) estado.ui.cantidadesFabricacion = {};
                            const raw = elInput.value.trim();
                            if (raw === "") {
                                estado.ui.cantidadesFabricacion[objetoId] = 0;
                            } else {
                                const parsed = Math.floor(Number(raw));
                                estado.ui.cantidadesFabricacion[objetoId] =
                                    Number.isFinite(parsed) && parsed >= 1 ? parsed : 0;
                            }
                            actualizarEstadoFila(fila, obj);
                        });

                        const normalizarInput = () => fijarCantidad(elInput.value);
                        elInput.addEventListener("change", normalizarInput);
                        elInput.addEventListener("blur", normalizarInput);
                    }

                    if (elBtnFabricar) {
                        elBtnFabricar.addEventListener("click", () => {
                            const cantidadElegida = elInput
                                ? Math.floor(Number(elInput.value))
                                : obtenerCantidadFabricacion(objetoId);
                            fabricarObjetoArmamento(objetoId, cantidadElegida);
                        });
                    }

                    if (elBtnFicha) {
                        elBtnFicha.addEventListener("click", () => alternarFichaObjeto(objetoId));
                    }
                });
        }

        elListaObjetosFabricacion
            .querySelectorAll(".fila-objeto-fabricacion")
            .forEach((fila) => {
                const obj = objetosVisibles.find((o) => o.id === fila.dataset.objetoId);
                if (obj) actualizarEstadoFila(fila, obj);
            });
    } else if (!menuVisible && elListaObjetosFabricacion) {
        elListaObjetosFabricacion.dataset.claveObjetos = "";
    }

    renderizarFichaObjeto();
}

function renderizarMenuBase() {
    const construccion = obtenerConstruccionBase(baseEstado.construccionSeleccionadaId);
    if (!construccion) {
        elDetalleZonaBase.innerHTML = `<p class="texto-suave">Sin zona</p>`;
        elDetalleConstruccionBase.innerHTML = `<p class="texto-suave">Selecciona una construcción.</p>`;
        elBtnConstruirBase.disabled = true;
        elBtnVerInvestigacion.classList.add("oculto");
        elBloqueCuartelEntrenamiento.classList.add("oculto");
        if (elApartadoMenuEntrenamiento) {
            elApartadoMenuEntrenamiento.classList.add("oculto");
        }
        renderizarFabricacionArmamento(false);
        renderizarFichaUnidad();
        return;
    }

    const zona = obtenerZonaBase(construccion.zonaId);
    elDetalleZonaBase.innerHTML = `<p><strong>${zona ? zona.nombre : "Zona"}</strong></p>`;

    const estadoConstruccionTexto = construccion.construido ? "Construida" : "No construida";
    const coste = construccion.coste ?? 15;
    const prodInfo = PRODUCCION_BASE_POR_TURNO[construccion.id];

    let detalleExtra = "";
    if (construccion.id === "b_eco_sec1" && construccion.construido) {
        const actualMercado =
            typeof calcularIngresoMercadoJugador === "function"
                ? calcularIngresoMercadoJugador(estado.puntosInteres, baseEstado)
                : 0;
        detalleExtra = `<p><strong>Aporte actual:</strong> +${actualMercado} Dinero / turno</p>`;
    } else if (construccion.id === "b_eco_sec2" && construccion.construido) {
        const actualCamara =
            typeof calcularIngresoCamaraImpuestos === "function"
                ? calcularIngresoCamaraImpuestos(estado.puntosInteres, baseEstado)
                : 0;
        detalleExtra = `<p><strong>Aporte actual:</strong> +${actualCamara} Dinero / turno</p>`;
    } else if (construccion.id === "b_fab_sec2" && construccion.construido) {
        const desglose =
            typeof calcularDesgloseMaterialesBase === "function"
                ? calcularDesgloseMaterialesBase(estado.puntosInteres, baseEstado)
                : null;
        if (desglose) {
            detalleExtra = `<p><strong>Aporte actual:</strong> +${desglose.aportePlanta} Materiales / turno (+${desglose.ingresoNodos} nodos · +${desglose.bonoPorcentaje} bono 10%)</p>`;
        }
    }

    elDetalleConstruccionBase.innerHTML = `
    <p><strong>Nombre:</strong> ${construccion.nombre}</p>
    <p><strong>Estado:</strong> ${estadoConstruccionTexto}</p>
    ${prodInfo ? `<p><strong>Producción:</strong> ${prodInfo.etiqueta}</p>` : ""}
    ${detalleExtra}
    ${!construccion.construido ? `<p><strong>Coste:</strong> ${coste} Dinero</p>` : ""}
  `;

    elBtnConstruirBase.textContent = construccion.construido
        ? "Ya construida"
        : `Construir (Coste: ${coste} Dinero)`;
    elBtnConstruirBase.disabled =
        construccion.construido || estado.recursos.dinero < coste;

    const esGranArchivo = construccion.id === "b_inv_prin";
    elBtnVerInvestigacion.classList.toggle("oculto", !esGranArchivo);

    const esCuartelMando = construccion.id === "b_ent_prin";
    elBloqueCuartelEntrenamiento.classList.toggle("oculto", !esCuartelMando);

    if (esCuartelMando) {
        if (!estado.colaEntrenamiento || estado.colaEntrenamiento.length === 0) {
            elListaColaEntrenamiento.innerHTML = `<p class="texto-suave">No hay pelotones en cola.</p>`;
        } else {
            elListaColaEntrenamiento.innerHTML = estado.colaEntrenamiento
                .map((item, idx) => {
                    const estadoCola =
                        idx === 0
                            ? `Entrenando · Faltan <strong>${item.turnosRestantes}</strong> turno(s)`
                            : `En espera · <strong>${item.turnosRestantes}</strong> turnos al iniciar`;
                    return `
            <div class="item-cola">
              <span><strong>${item.nombre}</strong> (${item.tropas} ef.)</span>
              <span>${estadoCola}</span>
            </div>
          `;
                })
                .join("");
        }

        if (elBtnAbrirMenuEntrenamiento) {
            elBtnAbrirMenuEntrenamiento.disabled = !construccion.construido;
            elBtnAbrirMenuEntrenamiento.textContent = estado.ui.menuEntrenamientoAbierto
                ? "Ocultar Menú de Entrenamiento"
                : "Menú de Entrenamiento";
        }

        const menuVisible =
            Boolean(construccion.construido) && Boolean(estado.ui.menuEntrenamientoAbierto);
        if (elApartadoMenuEntrenamiento) {
            elApartadoMenuEntrenamiento.classList.toggle("oculto", !menuVisible);
        }
        if (menuVisible) {
            renderizarUnidadesEntrenamiento(construccion.construido);
        }
    } else if (elApartadoMenuEntrenamiento) {
        elApartadoMenuEntrenamiento.classList.add("oculto");
    }

    const esFabricaArmamento = construccion.id === "b_fab_sec1";
    renderizarFabricacionArmamento(Boolean(esFabricaArmamento && construccion.construido));
    renderizarFichaUnidad();
}

function renderizarMenuInvestigacion() {
    if (!elDetalleNodoInvestigacion) return;

    const nodo = obtenerNodoInvestigacion(invEstado.nodoSeleccionadoId);
    if (!nodo) {
        elDetalleNodoInvestigacion.innerHTML = `<p class="texto-suave">Selecciona un nodo.</p>`;
        if (elBtnInvestigarNodo) {
            elBtnInvestigarNodo.disabled = true;
            elBtnInvestigarNodo.textContent = "Investigar";
        }
        return;
    }

    const estaInvestigado = Boolean(nodo.investigado);
    const coste = nodo.costeInvestigacion ?? 0;
    const recursoActual = estado.recursos.investigacion || 0;
    const faltantes =
        typeof obtenerRequisitosFaltantes === "function"
            ? obtenerRequisitosFaltantes(invEstado, nodo)
            : [];
    const requisitosCumplidos = faltantes.length === 0;

    const nombresRequisitos = Array.isArray(nodo.requiere)
        ? nodo.requiere.map((id) => obtenerNodoInvestigacion(id)?.nombre || id)
        : [];

    elDetalleNodoInvestigacion.innerHTML = `
    <p><strong>Nodo:</strong> ${nodo.nombre}</p>
    <p><strong>Tipo:</strong> ${nodo.tipo}</p>
    <p><strong>Estado:</strong> ${estaInvestigado ? "Investigado" : "Sin investigar"}</p>
    ${nombresRequisitos.length > 0
            ? `<p><strong>Requiere:</strong> ${nombresRequisitos.join(" y ")}</p>`
            : ""
        }
    ${!estaInvestigado ? `<p><strong>Coste:</strong> ${coste} Investigación</p>` : ""}
    ${!estaInvestigado && !requisitosCumplidos
            ? `<p class="texto-suave">Pendiente: ${faltantes.join(" y ")}</p>`
            : ""
        }
  `;

    if (elBtnInvestigarNodo) {
        if (estaInvestigado) {
            elBtnInvestigarNodo.disabled = true;
            elBtnInvestigarNodo.textContent = "Ya investigado";
        } else {
            elBtnInvestigarNodo.disabled = !requisitosCumplidos || recursoActual < coste;
            elBtnInvestigarNodo.textContent =
                coste > 0 ? `Investigar (${coste} Inv.)` : "Investigar";
        }
    }
}

function renderizarListaPelotones() {
    elListaPelotones.innerHTML = "";

    if (estado.ejercitos.length === 0) {
        elListaPelotones.innerHTML = `<p class="texto-suave">No hay pelotones activos.</p>`;
        return;
    }

    for (const peloton of estado.ejercitos) {
        const esSeleccionado = esTropaSeleccionada(peloton.id);
        const sinDesplegar = peloton.desplegado === false;
        const stats = obtenerStatsUnidad(peloton);
        const valorRolActual = peloton.enCombateCamino
            ? (typeof calcularValorAtaquePeloton === "function"
                ? calcularValorAtaquePeloton(peloton)
                : calcularValorRolPeloton({ ...peloton, esAtacante: true }))
            : calcularValorRolPeloton(peloton);
        const rolTexto = peloton.enCombateCamino
            ? "Atacando (en camino)"
            : peloton.esAtacante === true
                ? "Atacando"
                : "Defendiendo";
        const velocidad =
            typeof obtenerVelocidadUnidad === "function"
                ? obtenerVelocidadUnidad(peloton)
                : (peloton.velocidad ?? 1);
        const rutaImagen =
            peloton.imagen ||
            (typeof obtenerTipoUnidad === "function"
                ? obtenerTipoUnidad(peloton.tipoUnidad).imagen
                : IMAGEN_COMBATE);

        const item = document.createElement("div");
        item.className = [
            "item-peloton",
            sinDesplegar ? "sin-desplegar" : "",
            esSeleccionado ? "seleccionado" : "",
            esSeleccionado && estado.modoMoverTropa ? "moviendo-activo" : ""
        ]
            .filter(Boolean)
            .join(" ");

        item.innerHTML = `
      <div class="item-peloton-cuerpo">
        <img
          src="${rutaImagen}"
          alt="${peloton.nombre}"
          class="item-peloton-icono propietario-${peloton.propietario}"
        />
        <div class="item-peloton-info">
          <div class="item-peloton-cabecera">
            <span>${peloton.nombre}</span>
            ${badgeHTML(peloton.propietario)}
          </div>
          <div class="item-peloton-meta">
            Efectivos: <strong>${peloton.tropas}</strong> ·
            Atq: <strong>${stats.ataqueBase}</strong> ·
            Def: <strong>${stats.defensaBase}</strong> ·
            Perf/Blin: <strong>${stats.perforacion}/${stats.blindaje}</strong> ·
            Vel: <strong>${velocidad}</strong> ·
            ${rolTexto} (<strong>${valorRolActual}</strong>) ·
            ${obtenerLocalizacionTexto(peloton)}
          </div>
        </div>
      </div>
    `;

        item.addEventListener("click", (ev) =>
            seleccionarPelotonConOpciones(peloton.id, {
                acumular: Boolean(ev.ctrlKey || ev.metaKey || ev.shiftKey)
            })
        );

        elListaPelotones.appendChild(item);
    }
}

function obtenerTropasSeleccionadasValidas() {
    if (!Array.isArray(estado.tropasSeleccionadasIds)) {
        estado.tropasSeleccionadasIds = estado.tropaSeleccionadaId
            ? [estado.tropaSeleccionadaId]
            : [];
    }

    const validas = [];
    let ciudadComun = null;

    for (const id of estado.tropasSeleccionadasIds) {
        const t = obtenerTropa(id);
        if (
            !t ||
            t.propietario !== "jugador" ||
            t.desplegado === false ||
            !t.puntoId ||
            t.tropas <= 0
        ) {
            continue;
        }

        if (ciudadComun === null) {
            ciudadComun = t.puntoId;
            validas.push(t);
        } else if (t.puntoId === ciudadComun) {
            validas.push(t);
        }
    }

    estado.tropasSeleccionadasIds = validas.map((t) => t.id);
    if (validas.length > 0 && !validas.some((t) => t.id === estado.tropaSeleccionadaId)) {
        estado.tropaSeleccionadaId = validas[validas.length - 1].id;
    } else if (validas.length === 0) {
        const actual = obtenerTropa(estado.tropaSeleccionadaId);
        if (!actual || actual.propietario !== "jugador" || actual.desplegado === false || !actual.puntoId) {
            estado.tropasSeleccionadasIds = [];
        }
    }

    return validas;
}

function esTropaSeleccionada(tropaId) {
    const seleccionadas = obtenerTropasSeleccionadasValidas();
    if (seleccionadas.some((t) => t.id === tropaId)) return true;
    return estado.tropaSeleccionadaId === tropaId;
}

function seleccionarPelotonConOpciones(tropaId, { acumular = false } = {}) {
    const tropa = obtenerTropa(tropaId);
    if (!tropa) return;

    estado.modoMoverTropa = false;

    const puedeAcumular =
        acumular &&
        tropa.propietario === "jugador" &&
        tropa.desplegado !== false &&
        Boolean(tropa.puntoId) &&
        tropa.tropas > 0;

    if (puedeAcumular) {
        const actuales = obtenerTropasSeleccionadasValidas();
        const ciudadActual = actuales[0]?.puntoId || null;

        if (ciudadActual && tropa.puntoId !== ciudadActual) {
            estado.mensaje =
                "Solo puedes seleccionar múltiples tropas que estén en la misma ciudad para evitar errores de camino.";
            actualizarUI();
            return;
        }

        const yaEstaba = actuales.some((t) => t.id === tropa.id);
        const nuevaLista = yaEstaba
            ? actuales.filter((t) => t.id !== tropa.id)
            : [...actuales, tropa];

        estado.tropasSeleccionadasIds = nuevaLista.map((t) => t.id);
        estado.tropaSeleccionadaId =
            nuevaLista.length > 0 ? nuevaLista[nuevaLista.length - 1].id : null;
        estado.puntoSeleccionadoId = tropa.puntoId;
        if (hayCombateEnPunto(tropa.puntoId)) {
            estado.ui.combatePuntoId = tropa.puntoId;
            estado.ui.combateCaminoClave = null;
        }
        estado.mensaje =
            nuevaLista.length > 0
                ? `Seleccionadas ${nuevaLista.length} tropa(s) en ${obtenerPunto(tropa.puntoId)?.nombre || "ciudad"}.`
                : "Selección múltiple vaciada.";
        actualizarUI();
        return;
    }

    estado.tropaSeleccionadaId = tropa.id;
    estado.tropasSeleccionadasIds =
        tropa.propietario === "jugador" && tropa.desplegado !== false && tropa.puntoId
            ? [tropa.id]
            : [];

    if (tropa.desplegado !== false && tropa.puntoId) {
        estado.puntoSeleccionadoId = tropa.puntoId;
        if (hayCombateEnPunto(tropa.puntoId)) {
            estado.ui.combatePuntoId = tropa.puntoId;
            estado.ui.combateCaminoClave = null;
        }
    } else if (tropa.desplegado !== false && tropa.camino) {
        const clave = claveTramoCamino(tropa.camino);
        const encuentro = clave
            ? obtenerEncuentrosEnCaminos().find((enc) => enc.clave === clave)
            : null;
        if (encuentro || tropa.enCombateCamino) {
            estado.ui.combateCaminoClave = clave;
            estado.ui.combatePuntoId = null;
        }
    }

    estado.mensaje = `Seleccionado ${tropa.nombre} (${obtenerLocalizacionTexto(tropa)}).`;
    actualizarUI();
}

function seleccionarTodasTropasJugadorEnCiudad(puntoId) {
    if (!puntoId) return;
    const tropasCiudad = obtenerPelotonesEnPunto(puntoId).filter(
        (p) => p.propietario === "jugador" && p.tropas > 0
    );
    if (tropasCiudad.length === 0) return;

    estado.modoMoverTropa = false;
    estado.puntoSeleccionadoId = puntoId;
    estado.tropasSeleccionadasIds = tropasCiudad.map((t) => t.id);
    estado.tropaSeleccionadaId = tropasCiudad[tropasCiudad.length - 1].id;
    estado.mensaje = `Seleccionadas ${tropasCiudad.length} tropa(s) en ${obtenerPunto(puntoId)?.nombre || "la ciudad"}.`;
    actualizarUI();
}

function actualizarUI() {
    recalcularDominioRegiones(estado.regiones, estado.puntosInteres);
    renderBarraRecursosCompartidos();
    renderizarModoMapaYMenus();

    if (estado.ui.mapaActivo === "conquista") {
        renderizarEscena(estado, {
            alClicPunto: manejarClicPunto,
            alClicTropa: manejarClicTropa
        });
        renderizarPantallaCombate();
        renderizarListaPelotones();
    } else if (estado.ui.mapaActivo === "investigacion") {
        if (typeof renderizarMapaInvestigacion === "function") {
            renderizarMapaInvestigacion(invEstado, {
                alClicNodo: manejarClicNodoInvestigacion
            });
        }
        renderizarMenuInvestigacion();
    } else if (typeof renderizarMapaBase === "function") {
        renderizarMapaBase(baseEstado, {
            alClicConstruccion: manejarClicConstruccionBase
        });
        renderizarMenuBase();
    }

    if (typeof renderizarFichaObjeto === "function") {
        renderizarFichaObjeto();
    }
    if (typeof renderizarFichaUnidad === "function") {
        renderizarFichaUnidad();
    }

    elCiclos.textContent = estado.ciclos;
    elMensaje.textContent = estado.mensaje;

    const punto = obtenerPunto(estado.puntoSeleccionadoId);
    if (!punto) {
        elDetalleRegion.innerHTML = `<p class="texto-suave">Sin región</p>`;
        elDetallePunto.innerHTML = `<p class="texto-suave">Selecciona un punto.</p>`;
    } else {
        const region = obtenerRegion(punto.regionId);
        const pelotonesEnPunto = obtenerPelotonesEnPunto(punto.id);

        elDetalleRegion.innerHTML = region
            ? `<p><strong>${region.nombre}</strong> — ${badgeHTML(region.propietario)}</p>`
            : `<p class="texto-suave">Sin región</p>`;

        elDetallePunto.innerHTML = `
      <p><strong>${punto.nombre}</strong> (${punto.tipo}) — ${badgeHTML(punto.propietario)}</p>
      <p><strong>Pelotones dentro:</strong> ${pelotonesEnPunto.length}</p>
    `;
    }

    const grupoSeleccionado = obtenerTropasSeleccionadasValidas();
    const tropa = obtenerTropa(estado.tropaSeleccionadaId);

    const sinDesplegar = Boolean(
        tropa &&
        tropa.propietario === "jugador" &&
        tropa.desplegado === false &&
        tropa.tropas > 0
    );
    const destinoPrincipal = obtenerDestinoPrincipalValido();

    elBtnDesplegarPrincipal.disabled = !sinDesplegar || !destinoPrincipal;
    elBtnDesplegarPrincipal.textContent = destinoPrincipal
        ? `Desplegar en ${destinoPrincipal.nombre}`
        : "Desplegar en principal";

    if (elBtnSeleccionarCiudad) {
        const tropasJugadorCiudad = punto
            ? obtenerPelotonesEnPunto(punto.id).filter(
                (p) => p.propietario === "jugador" && p.tropas > 0
            )
            : [];
        elBtnSeleccionarCiudad.disabled = tropasJugadorCiudad.length < 2;
        elBtnSeleccionarCiudad.textContent =
            tropasJugadorCiudad.length >= 2
                ? `Seleccionar todos (${tropasJugadorCiudad.length})`
                : "Seleccionar todos en ciudad";
    }

    const tieneOrigenValido =
        grupoSeleccionado.length > 0 ||
        Boolean(
            tropa &&
            tropa.propietario === "jugador" &&
            tropa.desplegado !== false &&
            tropa.puntoId &&
            tropa.tropas > 0
        );

    const puedeMover = tieneOrigenValido && !estado.modoMoverTropa;

    elBtnModoMover.disabled = !puedeMover;
    elBtnModoMover.textContent =
        grupoSeleccionado.length > 1
            ? `Mover (${grupoSeleccionado.length})`
            : "Mover";
    elBtnCancelarMover.disabled = !estado.modoMoverTropa;
}

elBtnTogglePanel.addEventListener("click", alternarPanelLateral);
elTabMapaConquista.addEventListener("click", () => cambiarMapa("conquista"));
elTabMapaBase.addEventListener("click", () => cambiarMapa("base"));
elBtnCerrarCombate.addEventListener("click", cerrarPantallaCombate);
elTabEstado.addEventListener("click", () => cambiarTab("estado"));
elTabTropas.addEventListener("click", () => cambiarTab("tropas"));
elBtnConstruirBase.addEventListener("click", construirPuntoBase);
elBtnVerInvestigacion.addEventListener("click", () => cambiarMapa("investigacion"));

if (elBtnInvestigarNodo) {
    elBtnInvestigarNodo.addEventListener("click", investigarNodoSeleccionado);
}
if (elBtnVolverBaseInvestigacion) {
    elBtnVolverBaseInvestigacion.addEventListener("click", () => cambiarMapa("base"));
}
if (elBtnAbrirMenuEntrenamiento) {
    elBtnAbrirMenuEntrenamiento.addEventListener("click", () => alternarMenuEntrenamiento());
}
if (elBtnCerrarMenuEntrenamiento) {
    elBtnCerrarMenuEntrenamiento.addEventListener("click", () =>
        alternarMenuEntrenamiento(false)
    );
}
if (elBtnCerrarFichaUnidad) {
    elBtnCerrarFichaUnidad.addEventListener("click", () => {
        estado.ui.unidadFichaId = null;
        actualizarUI();
    });
}
if (elFondoFichaUnidad) {
    elFondoFichaUnidad.addEventListener("click", () => {
        estado.ui.unidadFichaId = null;
        actualizarUI();
    });
}
if (elBtnAbrirMenuFabricacion) {
    elBtnAbrirMenuFabricacion.addEventListener("click", () => alternarMenuFabricacion());
}
if (elBtnCerrarMenuFabricacion) {
    elBtnCerrarMenuFabricacion.addEventListener("click", () =>
        alternarMenuFabricacion(false)
    );
}
if (elBtnCerrarFichaObjeto) {
    elBtnCerrarFichaObjeto.addEventListener("click", () => {
        estado.ui.objetoFichaId = null;
        actualizarUI();
    });
}
if (elFondoFichaObjeto) {
    elFondoFichaObjeto.addEventListener("click", () => {
        estado.ui.objetoFichaId = null;
        actualizarUI();
    });
}

document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && (estado.ui.objetoFichaId || estado.ui.unidadFichaId)) {
        estado.ui.objetoFichaId = null;
        estado.ui.unidadFichaId = null;
        actualizarUI();
    }
});

elBtnDesplegarPrincipal.addEventListener("click", desplegarPelotonEnPrincipal);
if (elBtnSeleccionarCiudad) {
    elBtnSeleccionarCiudad.addEventListener("click", () => {
        if (estado.puntoSeleccionadoId) {
            seleccionarTodasTropasJugadorEnCiudad(estado.puntoSeleccionadoId);
        }
    });
}
elBtnModoMover.addEventListener("click", activarModoMover);
elBtnCancelarMover.addEventListener("click", cancelarModoMover);

if (typeof inicializarNavegacionMapas === "function") {
    inicializarNavegacionMapas();
}
recalcularDominioRegiones(estado.regiones, estado.puntosInteres);
actualizarUI();
setInterval(avanzarTick, INTERVALO_MS);