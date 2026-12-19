const SVG_NS = "http://www.w3.org/2000/svg";

function crearSVG(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, v);
    }
    return el;
}

function normalizarCamino(camino) {
    if (!camino) return null;
    if (Array.isArray(camino)) {
        return {
            desde: camino[0],
            hasta: camino[1],
            distancia: camino[2] ?? 4
        };
    }
    return {
        desde: camino.desde ?? camino.origen ?? camino[0],
        hasta: camino.hasta ?? camino.destino ?? camino[1],
        distancia: camino.distancia ?? 4,
        maritimo: Boolean(camino.maritimo)
    };
}

function obtenerCaminoEntre(caminos, idA, idB) {
    if (!idA || !idB || idA === idB || !Array.isArray(caminos)) return null;
    for (const raw of caminos) {
        const c = normalizarCamino(raw);
        if (!c) continue;
        if ((c.desde === idA && c.hasta === idB) || (c.desde === idB && c.hasta === idA)) {
            return c;
        }
    }
    return null;
}

function estanConectados(caminos, idA, idB) {
    return Boolean(obtenerCaminoEntre(caminos, idA, idB));
}

function obtenerPosicionTropa(tropa, mapaPuntos) {
    if (tropa.puntoId) {
        const p = mapaPuntos.get(tropa.puntoId);
        return p ? { x: p.x, y: p.y } : { x: 0, y: 0 };
    }

    if (tropa.camino) {
        const origen = mapaPuntos.get(tropa.camino.origenId);
        const destino = mapaPuntos.get(tropa.camino.destinoId);
        if (origen && destino) {
            const t = Math.max(0, Math.min(1, tropa.camino.progreso));
            return {
                x: origen.x + (destino.x - origen.x) * t,
                y: origen.y + (destino.y - origen.y) * t
            };
        }
    }

    return { x: 0, y: 0 };
}

function spriteDeTropa(tropa) {
    if (tropa.imagen) return tropa.imagen;
    if (typeof obtenerTipoUnidad === "function") {
        return obtenerTipoUnidad(tropa.tipoUnidad).imagen;
    }
    return IMAGEN_COMBATE;
}

function renderizarEscena(estado, callbacks) {
    const { alClicPunto, alClicTropa } = callbacks;

    const capaRegiones = document.getElementById("capa-regiones");
    const capaCaminos = document.getElementById("capa-caminos");
    const capaPuntos = document.getElementById("capa-puntos");
    const capaTropas = document.getElementById("capa-tropas");
    const capaEtiquetas = document.getElementById("capa-etiquetas");

    capaRegiones.innerHTML = "";
    capaCaminos.innerHTML = "";
    capaPuntos.innerHTML = "";
    capaTropas.innerHTML = "";
    capaEtiquetas.innerHTML = "";

    const mapaPuntos = new Map(estado.puntosInteres.map((p) => [p.id, p]));

    const tropaSeleccionada =
        estado.ejercitos.find((e) => e.id === estado.tropaSeleccionadaId) || null;
    const idsSeleccionados = Array.isArray(estado.tropasSeleccionadasIds)
        ? estado.tropasSeleccionadasIds
        : [];
    const esIdSeleccionado = (id) =>
        (tropaSeleccionada && tropaSeleccionada.id === id) ||
        idsSeleccionados.includes(id);
    const primeraSeleccionada =
        idsSeleccionados.map((id) => estado.ejercitos.find((e) => e.id === id)).find(Boolean) ||
        tropaSeleccionada;

    const puntoOrigenMovimiento =
        estado.modoMoverTropa &&
            primeraSeleccionada &&
            primeraSeleccionada.desplegado !== false &&
            primeraSeleccionada.puntoId
            ? primeraSeleccionada.puntoId
            : null;

    // 1. Islas decorativas, regiones y estrechos
    if (typeof ISLAS_DECORATIVAS !== "undefined" && Array.isArray(ISLAS_DECORATIVAS)) {
        for (const puntosPoligono of ISLAS_DECORATIVAS) {
            capaRegiones.appendChild(
                crearSVG("polygon", {
                    points: puntosPoligono,
                    class: "region decorativa"
                })
            );
        }
    }

    if (typeof ETIQUETAS_ESTRECHOS !== "undefined" && Array.isArray(ETIQUETAS_ESTRECHOS)) {
        for (const est of ETIQUETAS_ESTRECHOS) {
            const tEst = crearSVG("text", {
                x: est.x,
                y: est.y,
                class: "etiqueta-estrecho"
            });
            tEst.textContent = est.nombre;
            capaEtiquetas.appendChild(tEst);
        }
    }

    for (const reg of estado.regiones) {
        const pol = crearSVG("polygon", {
            points: reg.puntosPoligono,
            class: `region propietario-${reg.propietario}`
        });
        capaRegiones.appendChild(pol);

        const estadoTexto =
            reg.propietario === "neutral"
                ? "Neutral (falta principal + secundario)"
                : `Control: ${reg.propietario.toUpperCase()}`;

        const tNombre = crearSVG("text", {
            x: reg.etiquetaPos.x,
            y: reg.etiquetaPos.y,
            class: "etiqueta-region"
        });
        tNombre.textContent = reg.nombre;

        const tEstado = crearSVG("text", {
            x: reg.etiquetaPos.x,
            y: reg.etiquetaPos.y + 16,
            class: "etiqueta-region-estado"
        });
        tEstado.textContent = estadoTexto;

        capaEtiquetas.appendChild(tNombre);
        capaEtiquetas.appendChild(tEstado);
    }

    // 2. Caminos entre ciudades
    for (const rawCamino of estado.caminos) {
        const c = normalizarCamino(rawCamino);
        if (!c) continue;
        const pA = mapaPuntos.get(c.desde);
        const pB = mapaPuntos.get(c.hasta);
        if (!pA || !pB) continue;

        const disponibleDesdeOrigen =
            puntoOrigenMovimiento !== null &&
            ((c.desde === puntoOrigenMovimiento && estanConectados(estado.caminos, c.desde, c.hasta)) ||
                (c.hasta === puntoOrigenMovimiento && estanConectados(estado.caminos, c.desde, c.hasta)));

        const linea = crearSVG("line", {
            x1: pA.x,
            y1: pA.y,
            x2: pB.x,
            y2: pB.y,
            class: [
                "camino",
                c.maritimo ? "camino-maritimo" : "",
                disponibleDesdeOrigen ? "camino-disponible" : ""
            ]
                .filter(Boolean)
                .join(" ")
        });
        capaCaminos.appendChild(linea);
    }

    // 3. Ciudades / Puntos de interés
    for (const p of estado.puntosInteres) {
        const tamano = p.tipo === "principal" ? 36 : 26;
        const esSeleccionado = p.id === estado.puntoSeleccionadoId;
        const esDestinoValido =
            puntoOrigenMovimiento !== null &&
            estanConectados(estado.caminos, puntoOrigenMovimiento, p.id);

        const grupo = crearSVG("g", {
            class: [
                "punto-grupo",
                esSeleccionado ? "seleccionado" : "",
                esDestinoValido ? "destino-valido" : ""
            ]
                .filter(Boolean)
                .join(" "),
            "data-id": p.id
        });

        const halo = crearSVG("circle", {
            cx: p.x,
            cy: p.y,
            r: tamano * 0.62,
            class: "punto-halo"
        });

        const img = crearSVG("image", {
            href: IMAGENES_PUNTOS[p.tipo],
            x: p.x - tamano / 2,
            y: p.y - tamano / 2,
            width: tamano,
            height: tamano,
            class: `icono-tinte propietario-${p.propietario}`
        });

        const label = crearSVG("text", {
            x: p.x,
            y: p.y - tamano / 2 - 8,
            class: "etiqueta-punto"
        });
        label.textContent = p.nombre;

        grupo.addEventListener("click", () => alClicPunto(p.id));
        grupo.appendChild(halo);
        grupo.appendChild(img);
        capaPuntos.appendChild(grupo);
        capaEtiquetas.appendChild(label);
    }

    // 4. Pelotones desplegados dentro de ciudades
    for (const p of estado.puntosInteres) {
        const tamanoCiudad = p.tipo === "principal" ? 36 : 26;
        const pelotonesEnPunto = estado.ejercitos
            .filter((e) => e.puntoId === p.id && e.desplegado !== false && e.tropas > 0)
            .sort((a, b) => a.ordenLlegada - b.ordenLlegada);

        if (pelotonesEnPunto.length === 0) continue;

        const bandosPresentes = new Set(pelotonesEnPunto.map((u) => u.propietario));
        const tamMini = 22;

        if (bandosPresentes.size >= 2) {
            const { atacantes, defensores } =
                typeof obtenerParticipantesCombate === "function"
                    ? obtenerParticipantesCombate(p.id)
                    : {
                        atacantes: pelotonesEnPunto.filter((u) => u.esAtacante === true),
                        defensores: pelotonesEnPunto.filter((u) => u.esAtacante !== true)
                    };

            const listaAtk =
                atacantes.length > 0
                    ? atacantes
                    : [pelotonesEnPunto[pelotonesEnPunto.length - 1]];
            const listaDef =
                defensores.length > 0
                    ? defensores
                    : pelotonesEnPunto.filter((u) => u.propietario !== listaAtk[0].propietario);

            const atacanteRepresentante = listaAtk[0];
            const defensorRepresentante = listaDef[0] || pelotonesEnPunto[0];

            const centroX = p.x;
            const filaY = p.y + tamanoCiudad * 0.5 + tamMini * 0.55;
            const separacion = tamMini + 6;
            const izqX = centroX - separacion;
            const derX = centroX + separacion;

            const atkSel = listaAtk.some((t) => esIdSeleccionado(t.id));
            const gAtk = crearSVG("g", {
                class: [
                    "tropa-grupo",
                    atkSel ? "tropa-seleccionada" : "",
                    atkSel && estado.modoMoverTropa ? "modo-mover-activa" : ""
                ]
                    .filter(Boolean)
                    .join(" "),
                "data-id": atacanteRepresentante.id
            });

            gAtk.appendChild(
                crearSVG("circle", {
                    cx: izqX,
                    cy: filaY,
                    r: tamMini * 0.62,
                    class: "tropa-halo"
                })
            );
            gAtk.appendChild(
                crearSVG("image", {
                    href: spriteDeTropa(atacanteRepresentante),
                    x: izqX - tamMini / 2,
                    y: filaY - tamMini / 2,
                    width: tamMini,
                    height: tamMini,
                    class: `icono-tinte propietario-${atacanteRepresentante.propietario}`
                })
            );
            gAtk.addEventListener("click", (ev) => {
                ev.stopPropagation();
                alClicTropa(atacanteRepresentante.id, ev);
            });

            const txtAtk = crearSVG("text", {
                x: izqX,
                y: filaY + tamMini / 2 + 11,
                class: "etiqueta-tropa"
            });
            txtAtk.textContent = `(${listaAtk.length})`;

            const imgCentro = crearSVG("image", {
                href: IMAGEN_COMBATE,
                x: centroX - tamMini / 2,
                y: filaY - tamMini / 2,
                width: tamMini,
                height: tamMini,
                class: "icono-combate"
            });

            const defSel = listaDef.some((t) => esIdSeleccionado(t.id));
            const gDef = crearSVG("g", {
                class: [
                    "tropa-grupo",
                    defSel ? "tropa-seleccionada" : "",
                    defSel && estado.modoMoverTropa ? "modo-mover-activa" : ""
                ]
                    .filter(Boolean)
                    .join(" "),
                "data-id": defensorRepresentante.id
            });

            gDef.appendChild(
                crearSVG("circle", {
                    cx: derX,
                    cy: filaY,
                    r: tamMini * 0.62,
                    class: "tropa-halo"
                })
            );
            gDef.appendChild(
                crearSVG("image", {
                    href: spriteDeTropa(defensorRepresentante),
                    x: derX - tamMini / 2,
                    y: filaY - tamMini / 2,
                    width: tamMini,
                    height: tamMini,
                    class: `icono-tinte propietario-${defensorRepresentante.propietario}`
                })
            );
            gDef.addEventListener("click", (ev) => {
                ev.stopPropagation();
                alClicTropa(defensorRepresentante.id, ev);
            });

            const txtDef = crearSVG("text", {
                x: derX,
                y: filaY + tamMini / 2 + 11,
                class: "etiqueta-tropa"
            });
            txtDef.textContent = `(${listaDef.length})`;

            capaTropas.appendChild(gAtk);
            capaTropas.appendChild(imgCentro);
            capaTropas.appendChild(gDef);
            capaEtiquetas.appendChild(txtAtk);
            capaEtiquetas.appendChild(txtDef);
            continue;
        }

        const primerPeloton = pelotonesEnPunto[0];
        const miniX = p.x + tamanoCiudad * 0.34;
        const miniY = p.y + tamanoCiudad * 0.38;

        const estaSeleccionada = pelotonesEnPunto.some((t) => esIdSeleccionado(t.id));

        const gTropa = crearSVG("g", {
            class: [
                "tropa-grupo",
                estaSeleccionada ? "tropa-seleccionada" : "",
                estaSeleccionada && estado.modoMoverTropa ? "modo-mover-activa" : ""
            ]
                .filter(Boolean)
                .join(" "),
            "data-id": primerPeloton.id
        });

        const haloMini = crearSVG("circle", {
            cx: miniX,
            cy: miniY,
            r: tamMini * 0.62,
            class: "tropa-halo"
        });

        const imgMini = crearSVG("image", {
            href: spriteDeTropa(primerPeloton),
            x: miniX - tamMini / 2,
            y: miniY - tamMini / 2,
            width: tamMini,
            height: tamMini,
            class: `icono-tinte propietario-${primerPeloton.propietario}`
        });

        const txtTropas = crearSVG("text", {
            x: miniX,
            y: miniY + tamMini / 2 + 11,
            class: "etiqueta-tropa"
        });
        txtTropas.textContent =
            pelotonesEnPunto.length > 1
                ? `${primerPeloton.tropas} (+${pelotonesEnPunto.length - 1})`
                : `${primerPeloton.tropas}`;

        gTropa.addEventListener("click", (ev) => {
            ev.stopPropagation();
            alClicTropa(primerPeloton.id, ev);
        });

        gTropa.appendChild(haloMini);
        gTropa.appendChild(imgMini);
        capaTropas.appendChild(gTropa);
        capaEtiquetas.appendChild(txtTropas);
    }

    // 5. Pelotones desplegados en marcha por un camino
    for (const tropa of estado.ejercitos) {
        if (!tropa.camino || tropa.desplegado === false || tropa.tropas <= 0) continue;

        const pos = obtenerPosicionTropa(tropa, mapaPuntos);
        const tamMarcha = 26;
        const enCombateRuta = Boolean(tropa.enCombateCamino);

        const gMarcha = crearSVG("g", {
            class: [
                "tropa-grupo",
                esIdSeleccionado(tropa.id) ? "tropa-seleccionada" : "",
                esIdSeleccionado(tropa.id) && estado.modoMoverTropa ? "modo-mover-activa" : "",
                enCombateRuta ? "en-combate-camino" : ""
            ]
                .filter(Boolean)
                .join(" "),
            "data-id": tropa.id
        });

        const halo = crearSVG("circle", {
            cx: pos.x,
            cy: pos.y,
            r: tamMarcha * 0.62,
            class: "tropa-halo"
        });

        const img = crearSVG("image", {
            href: spriteDeTropa(tropa),
            x: pos.x - tamMarcha / 2,
            y: pos.y - tamMarcha / 2,
            width: tamMarcha,
            height: tamMarcha,
            class: `icono-tinte propietario-${tropa.propietario}`
        });

        const txt = crearSVG("text", {
            x: pos.x,
            y: pos.y + tamMarcha / 2 + 12,
            class: "etiqueta-tropa"
        });
        txt.textContent = `${tropa.tropas}`;

        gMarcha.addEventListener("click", (ev) => {
            ev.stopPropagation();
            alClicTropa(tropa.id, ev);
        });

        gMarcha.appendChild(halo);
        gMarcha.appendChild(img);
        capaTropas.appendChild(gMarcha);

        if (enCombateRuta) {
            const iconoCombateRuta = crearSVG("image", {
                href: IMAGEN_COMBATE,
                x: pos.x - 8,
                y: pos.y - tamMarcha / 2 - 16,
                width: 16,
                height: 16,
                class: "icono-combate"
            });
            capaTropas.appendChild(iconoCombateRuta);
        }

        capaEtiquetas.appendChild(txt);
    }
}

function renderizarMapaBase(baseEstado, callbacks) {
    const { alClicConstruccion } = callbacks;

    const capaRegiones = document.getElementById("base-capa-regiones");
    const capaConexiones = document.getElementById("base-capa-conexiones");
    const capaConstrucciones = document.getElementById("base-capa-construcciones");
    const capaEtiquetas = document.getElementById("base-capa-etiquetas");

    if (!capaRegiones || !capaConexiones || !capaConstrucciones || !capaEtiquetas) return;

    capaRegiones.innerHTML = "";
    capaConexiones.innerHTML = "";
    capaConstrucciones.innerHTML = "";
    capaEtiquetas.innerHTML = "";

    const mapaConstrucciones = new Map(
        baseEstado.construcciones.map((c) => [c.id, c])
    );

    for (const zona of baseEstado.zonas) {
        const construidasEnZona = baseEstado.construcciones.filter(
            (c) => c.zonaId === zona.id && c.construido
        ).length;

        const pol = crearSVG("polygon", {
            points: zona.puntosPoligono,
            class: `region propietario-${construidasEnZona > 0 ? "jugador" : "neutral"}`
        });
        capaRegiones.appendChild(pol);

        const tNombre = crearSVG("text", {
            x: zona.etiquetaPos.x,
            y: zona.etiquetaPos.y,
            class: "etiqueta-region"
        });
        tNombre.textContent = zona.nombre;

        capaEtiquetas.appendChild(tNombre);
    }

    for (const [idA, idB] of baseEstado.conexiones) {
        const cA = mapaConstrucciones.get(idA);
        const cB = mapaConstrucciones.get(idB);
        if (!cA || !cB) continue;

        const linea = crearSVG("line", {
            x1: cA.x,
            y1: cA.y,
            x2: cB.x,
            y2: cB.y,
            class: "camino"
        });
        capaConexiones.appendChild(linea);
    }

    for (const c of baseEstado.construcciones) {
        const tamano = c.tipo === "principal" ? 44 : 34;
        const esSeleccionada = c.id === baseEstado.construccionSeleccionadaId;
        const bandoVisual = c.construido ? "jugador" : "neutral";

        const grupo = crearSVG("g", {
            class: ["punto-grupo", esSeleccionada ? "seleccionado" : ""]
                .filter(Boolean)
                .join(" "),
            "data-id": c.id
        });

        const halo = crearSVG("circle", {
            cx: c.x,
            cy: c.y,
            r: tamano * 0.62,
            class: "punto-halo"
        });

        const img = crearSVG("image", {
            href: IMAGENES_PUNTOS[c.tipo] || IMAGENES_PUNTOS.secundario,
            x: c.x - tamano / 2,
            y: c.y - tamano / 2,
            width: tamano,
            height: tamano,
            class: `icono-tinte propietario-${bandoVisual}`
        });

        const label = crearSVG("text", {
            x: c.x,
            y: c.y - tamano / 2 - 8,
            class: "etiqueta-punto"
        });
        label.textContent = c.nombre;

        grupo.addEventListener("click", () => alClicConstruccion(c.id));
        grupo.appendChild(halo);
        grupo.appendChild(img);
        capaConstrucciones.appendChild(grupo);
        capaEtiquetas.appendChild(label);
    }
}

function renderizarMapaInvestigacion(invEstado, callbacks = {}) {
    const { alClicNodo } = callbacks;

    const capaConexiones = document.getElementById("inv-capa-conexiones");
    const capaNodos = document.getElementById("inv-capa-nodos");
    const capaEtiquetas = document.getElementById("inv-capa-etiquetas");

    if (!capaConexiones || !capaNodos || !capaEtiquetas) return;

    capaConexiones.innerHTML = "";
    capaNodos.innerHTML = "";
    capaEtiquetas.innerHTML = "";

    const mapaNodos = new Map(invEstado.nodos.map((n) => [n.id, n]));

    for (const [idA, idB] of invEstado.conexiones) {
        const nA = mapaNodos.get(idA);
        const nB = mapaNodos.get(idB);
        if (!nA || !nB) continue;

        const linea = crearSVG("line", {
            x1: nA.x,
            y1: nA.y,
            x2: nB.x,
            y2: nB.y,
            class: "camino"
        });
        capaConexiones.appendChild(linea);
    }

    for (const nodo of invEstado.nodos) {
        const tamano = nodo.tipo === "principal" ? 46 : 36;
        const esSeleccionado = nodo.id === invEstado.nodoSeleccionadoId;
        const estaInvestigado = Boolean(nodo.investigado);
        const rutaIcono =
            nodo.imagen ||
            (typeof IMAGENES_PUNTOS === "object"
                ? IMAGENES_PUNTOS[nodo.tipo] || IMAGENES_PUNTOS.secundario
                : "");

        const grupo = crearSVG("g", {
            class: ["punto-grupo", esSeleccionado ? "seleccionado" : ""]
                .filter(Boolean)
                .join(" "),
            "data-id": nodo.id
        });

        const anilloEstado = crearSVG("circle", {
            cx: nodo.x,
            cy: nodo.y,
            r: tamano * 0.58,
            fill: estaInvestigado ? "rgba(47, 125, 209, 0.22)" : "rgba(110, 122, 142, 0.10)",
            stroke: estaInvestigado ? "#6cb2ff" : "#5b687d",
            "stroke-width": estaInvestigado ? "2.5" : "1.5",
            "stroke-dasharray": estaInvestigado ? "none" : "4 3"
        });

        const halo = crearSVG("circle", {
            cx: nodo.x,
            cy: nodo.y,
            r: tamano * 0.66,
            class: "punto-halo"
        });

        const img = crearSVG("image", {
            href: rutaIcono,
            x: nodo.x - tamano / 2,
            y: nodo.y - tamano / 2,
            width: tamano,
            height: tamano,
            opacity: estaInvestigado ? "1" : "0.6"
        });

        const label = crearSVG("text", {
            x: nodo.x,
            y: nodo.y - tamano / 2 - 10,
            class: "etiqueta-punto"
        });
        label.textContent = `${nodo.nombre} (${estaInvestigado ? "Investigado" : "Sin investigar"})`;

        grupo.addEventListener("click", () => {
            if (typeof alClicNodo === "function") {
                alClicNodo(nodo.id);
            }
        });

        grupo.appendChild(halo);
        grupo.appendChild(anilloEstado);
        grupo.appendChild(img);
        capaNodos.appendChild(grupo);
        capaEtiquetas.appendChild(label);
    }
}

const ZOOM_MIN_MAPA = 0.25;
const ZOOM_MAX_MAPA = 6;
const UMBRAL_ARRASTRE_PX = 5;
const vistasMapas = new Map();

function parsearViewBoxSVG(svg) {
    const raw = (svg.getAttribute("viewBox") || "").trim();
    const partes = raw.split(/[\s,]+/).map(Number);
    if (partes.length === 4 && partes.every(Number.isFinite) && partes[2] > 0 && partes[3] > 0) {
        return {
            x: partes[0],
            y: partes[1],
            width: partes[2],
            height: partes[3]
        };
    }
    return { x: 0, y: 0, width: 900, height: 540 };
}

function obtenerLimitesContenidoSVG(svg, vista) {
    let minX = vista.baseX;
    let minY = vista.baseY;
    let maxX = vista.baseX + vista.baseWidth;
    let maxY = vista.baseY + vista.baseHeight;

    if (typeof svg.getBBox === "function") {
        try {
            const bbox = svg.getBBox();
            if (bbox && bbox.width > 0 && bbox.height > 0) {
                minX = Math.min(minX, bbox.x);
                minY = Math.min(minY, bbox.y);
                maxX = Math.max(maxX, bbox.x + bbox.width);
                maxY = Math.max(maxY, bbox.y + bbox.height);
            }
        } catch {
            // Ignorar si el SVG está oculto (display: none)
        }
    }

    return { minX, minY, maxX, maxY };
}

function aplicarViewBoxSVG(svg, vista) {
    const { minX, minY, maxX, maxY } = obtenerLimitesContenidoSVG(svg, vista);
    const centroX = Math.max(minX, Math.min(maxX, vista.x + vista.width / 2));
    const centroY = Math.max(minY, Math.min(maxY, vista.y + vista.height / 2));

    vista.x = centroX - vista.width / 2;
    vista.y = centroY - vista.height / 2;

    svg.setAttribute(
        "viewBox",
        `${vista.x.toFixed(2)} ${vista.y.toFixed(2)} ${vista.width.toFixed(2)} ${vista.height.toFixed(2)}`
    );
}

function obtenerCajaRenderSVG(svg, vista) {
    if (typeof svg.getBoundingClientRect !== "function") return null;
    const rect = svg.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;

    const escala = Math.min(rect.width / vista.width, rect.height / vista.height);
    if (!Number.isFinite(escala) || escala <= 0) return null;

    const anchoRender = vista.width * escala;
    const altoRender = vista.height * escala;
    const offsetX = rect.left + (rect.width - anchoRender) / 2;
    const offsetY = rect.top + (rect.height - altoRender) / 2;

    return { rect, escala, anchoRender, altoRender, offsetX, offsetY };
}

function inicializarPanZoomSVG(svg) {
    if (!svg || vistasMapas.has(svg)) return;

    const vb = parsearViewBoxSVG(svg);
    const vista = {
        x: vb.x,
        y: vb.y,
        width: vb.width,
        height: vb.height,
        baseX: vb.x,
        baseY: vb.y,
        baseWidth: vb.width,
        baseHeight: vb.height
    };
    vistasMapas.set(svg, vista);

    let presionado = false;
    let arrastrando = false;
    let suprimirSiguienteClick = false;
    let pointerIdActivo = null;
    let inicioClienteX = 0;
    let inicioClienteY = 0;
    let inicioVistaX = 0;
    let inicioVistaY = 0;
    let escalaArrastre = 1;

    const alMoverPuntero = (ev) => {
        if (!presionado || (pointerIdActivo !== null && ev.pointerId !== pointerIdActivo)) return;

        const dxPx = ev.clientX - inicioClienteX;
        const dyPx = ev.clientY - inicioClienteY;

        if (!arrastrando) {
            if (Math.hypot(dxPx, dyPx) < UMBRAL_ARRASTRE_PX) return;
            arrastrando = true;
            svg.classList.add("mapa-arrastrando");
        }

        const caja = obtenerCajaRenderSVG(svg, vista);
        const escala = caja ? caja.escala : escalaArrastre;
        vista.x = inicioVistaX - dxPx / escala;
        vista.y = inicioVistaY - dyPx / escala;
        aplicarViewBoxSVG(svg, vista);
    };

    const finalizarArrastre = (ev) => {
        if (!presionado || (pointerIdActivo !== null && ev.pointerId !== pointerIdActivo)) return;

        const huboArrastre = arrastrando;
        presionado = false;
        arrastrando = false;
        pointerIdActivo = null;
        svg.classList.remove("mapa-arrastrando");

        if (typeof window !== "undefined") {
            window.removeEventListener("pointermove", alMoverPuntero);
            window.removeEventListener("pointerup", finalizarArrastre);
            window.removeEventListener("pointercancel", finalizarArrastre);
        }

        if (huboArrastre) {
            suprimirSiguienteClick = true;
            setTimeout(() => {
                suprimirSiguienteClick = false;
            }, 60);
        }
    };

    svg.addEventListener("dragstart", (ev) => ev.preventDefault());

    svg.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0) return;

        const caja = obtenerCajaRenderSVG(svg, vista);
        if (!caja) return;

        presionado = true;
        arrastrando = false;
        suprimirSiguienteClick = false;
        pointerIdActivo = ev.pointerId ?? null;
        inicioClienteX = ev.clientX;
        inicioClienteY = ev.clientY;
        inicioVistaX = vista.x;
        inicioVistaY = vista.y;
        escalaArrastre = caja.escala;

        if (typeof window !== "undefined") {
            window.addEventListener("pointermove", alMoverPuntero);
            window.addEventListener("pointerup", finalizarArrastre);
            window.addEventListener("pointercancel", finalizarArrastre);
        }
    });

    svg.addEventListener(
        "click",
        (ev) => {
            if (suprimirSiguienteClick) {
                suprimirSiguienteClick = false;
                ev.stopPropagation();
                ev.preventDefault();
            }
        },
        true
    );

    svg.addEventListener(
        "wheel",
        (ev) => {
            ev.preventDefault();

            const caja = obtenerCajaRenderSVG(svg, vista);
            if (!caja) return;

            const u = (ev.clientX - caja.offsetX) / caja.anchoRender;
            const v = (ev.clientY - caja.offsetY) / caja.altoRender;
            const mundoX = vista.x + u * vista.width;
            const mundoY = vista.y + v * vista.height;

            const deltaNorm =
                ev.deltaMode === 1
                    ? ev.deltaY * 16
                    : ev.deltaMode === 2
                        ? ev.deltaY * 100
                        : ev.deltaY;
            const deltaLimitado = Math.max(-250, Math.min(250, deltaNorm));
            const factor = Math.exp(deltaLimitado * 0.0015);

            const zoomActual = vista.baseWidth / vista.width;
            const nuevoZoom = Math.max(
                ZOOM_MIN_MAPA,
                Math.min(ZOOM_MAX_MAPA, zoomActual / factor)
            );
            const nuevaWidth = vista.baseWidth / nuevoZoom;
            const nuevaHeight = vista.baseHeight / nuevoZoom;

            vista.x = mundoX - u * nuevaWidth;
            vista.y = mundoY - v * nuevaHeight;
            vista.width = nuevaWidth;
            vista.height = nuevaHeight;
            aplicarViewBoxSVG(svg, vista);
        },
        { passive: false }
    );
}

function inicializarNavegacionMapas() {
    const ids = ["mapa-svg", "mapa-base-svg", "mapa-investigacion-svg"];
    for (const id of ids) {
        const svg = document.getElementById(id);
        if (svg) {
            inicializarPanZoomSVG(svg);
        }
    }
}

function resetearVistaMapa(svgId) {
    const svg = document.getElementById(svgId);
    const vista = svg ? vistasMapas.get(svg) : null;
    if (!svg || !vista) return;

    vista.x = vista.baseX;
    vista.y = vista.baseY;
    vista.width = vista.baseWidth;
    vista.height = vista.baseHeight;
    aplicarViewBoxSVG(svg, vista);
}