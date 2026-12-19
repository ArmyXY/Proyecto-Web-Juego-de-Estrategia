const IMAGENES_PUNTOS = {
    principal: "resources/principal.png",
    secundario: "resources/secundario.png"
};

// Islas Salomón (Guadalcanal, Malaita, Makira, Nggela, Russell, San Jorge y Ulawa)
// Regla de regiones: islas grandes en 3 regiones; pequeñas/medianas en 1 o 2.
// Cada región contiene exactamente 1 punto principal y al menos 2 secundarios.
const REGIONES_INICIALES = [
    // Guadalcanal (isla grande -> 3 regiones)
    {
        id: "gc_oeste",
        nombre: "Guadalcanal Oeste",
        propietario: "neutral",
        bonoRegionDinero: 12,
        puntosPoligono: "395,418 435,425 472,452 515,478 555,492 585,498 570,648 515,642 465,622 415,585 385,542 362,495 360,455 375,428",
        etiquetaPos: { x: 472, y: 545 }
    },
    {
        id: "gc_centro",
        nombre: "Guadalcanal Centro",
        propietario: "neutral",
        bonoRegionDinero: 12,
        puntosPoligono: "585,498 632,504 685,488 725,502 748,512 728,676 675,665 620,655 570,648",
        etiquetaPos: { x: 662, y: 575 }
    },
    {
        id: "gc_este",
        nombre: "Guadalcanal Este",
        propietario: "neutral",
        bonoRegionDinero: 12,
        puntosPoligono: "748,512 795,518 828,538 842,572 868,610 902,642 918,668 892,684 845,692 785,686 728,676",
        etiquetaPos: { x: 822, y: 598 }
    },

    // Malaita + Maramasike (isla grande -> 3 regiones)
    {
        id: "mal_norte",
        nombre: "Malaita Norte",
        propietario: "neutral",
        bonoRegionDinero: 12,
        puntosPoligono: "808,35 858,28 892,58 912,102 932,148 952,200 842,232 825,182 812,132 798,85",
        etiquetaPos: { x: 874, y: 120 }
    },
    {
        id: "mal_centro",
        nombre: "Malaita Centro",
        propietario: "neutral",
        bonoRegionDinero: 12,
        puntosPoligono: "842,232 952,200 978,248 1005,295 1032,338 1055,378 956,415 920,375 888,332 860,282",
        etiquetaPos: { x: 948, y: 304 }
    },
    {
        id: "mal_sur",
        nombre: "Malaita Sur",
        propietario: "neutral",
        bonoRegionDinero: 12,
        puntosPoligono: "956,415 1055,378 1086,422 1118,468 1152,515 1188,565 1196,605 1168,612 1135,582 1098,545 1055,505 1012,462",
        etiquetaPos: { x: 1085, y: 492 }
    },

    // Makira / San Cristóbal (isla mediana/grande en captura -> 2 regiones)
    {
        id: "mak_oeste",
        nombre: "Makira Oeste",
        propietario: "neutral",
        bonoRegionDinero: 11,
        puntosPoligono: "1075,818 1125,818 1175,842 1242,868 1212,960 1135,960 1098,925 1068,885 1045,848",
        etiquetaPos: { x: 1142, y: 932 }
    },
    {
        id: "mak_este",
        nombre: "Makira Este",
        propietario: "neutral",
        bonoRegionDinero: 11,
        puntosPoligono: "1242,868 1305,892 1375,918 1455,942 1468,965 1212,960",
        etiquetaPos: { x: 1345, y: 902 }
    },

    // Islas pequeñas -> 1 región cada una
    {
        id: "nggela",
        nombre: "Islas Nggela",
        propietario: "neutral",
        bonoRegionDinero: 10,
        puntosPoligono: "568,312 605,295 655,305 702,322 722,348 708,372 672,374 635,355 595,356 565,338",
        etiquetaPos: { x: 642, y: 274 }
    },
    {
        id: "russell",
        nombre: "Islas Russell",
        propietario: "neutral",
        bonoRegionDinero: 10,
        puntosPoligono: "135,315 178,288 228,295 256,322 238,352 190,356 142,342",
        etiquetaPos: { x: 194, y: 266 }
    },
    {
        id: "isabel_sur",
        nombre: "San Jorge (Isabel)",
        propietario: "neutral",
        bonoRegionDinero: 10,
        puntosPoligono: "315,20 455,20 495,52 485,88 442,102 395,112 355,95 332,55",
        etiquetaPos: { x: 408, y: 128 }
    },
    {
        id: "ulawa",
        nombre: "Isla Ulawa",
        propietario: "neutral",
        bonoRegionDinero: 9,
        puntosPoligono: "1325,612 1358,595 1392,612 1398,668 1372,695 1335,682 1318,645",
        etiquetaPos: { x: 1358, y: 576 }
    }
];

const ISLAS_DECORATIVAS = [
    // Isla de Savo (en el Estrecho del Fondo de Hierro)
    "452,388 468,382 478,395 466,408 450,400",
    // Islotes al oeste de Russell
    "34,302 48,296 52,310 38,314",
    // Islote al norte de Nggela
    "535,248 552,242 560,258 544,264",
    // Islotes frente a Makira
    "1246,796 1262,790 1272,812 1252,816"
];

const ETIQUETAS_ESTRECHOS = [
    { nombre: "Estrecho del Fondo de Hierro", x: 565, y: 420 },
    { nombre: "Estrecho Indispensable", x: 760, y: 245 }
];

const CIUDADES_INICIALES = [
    // --- Guadalcanal Oeste (1 principal + 3 secundarias) ---
    { id: "gc_o_honiara", regionId: "gc_oeste", nombre: "Honiara", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 510, y: 495 },
    { id: "gc_o_haliupai", regionId: "gc_oeste", nombre: "Haliupai", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 388, y: 472 },
    { id: "gc_o_tangarare", regionId: "gc_oeste", nombre: "Tangarare", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 405, y: 548 },
    { id: "gc_o_nduindui", regionId: "gc_oeste", nombre: "Nduindui", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 500, y: 615 },

    // --- Guadalcanal Centro (1 principal + 3 secundarias) ---
    { id: "gc_c_aola", regionId: "gc_centro", nombre: "Aola", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 715, y: 535 },
    { id: "gc_c_tenakea", regionId: "gc_centro", nombre: "Tenakea", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 638, y: 525 },
    { id: "gc_c_nalitata", regionId: "gc_centro", nombre: "Nalitata", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 605, y: 590 },
    { id: "gc_c_kokomu", regionId: "gc_centro", nombre: "Kokomu", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 678, y: 635 },

    // --- Guadalcanal Este (1 principal + 3 secundarias) ---
    { id: "gc_e_veramakuru", regionId: "gc_este", nombre: "Veramakuru", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 828, y: 662 },
    { id: "gc_e_ruasura", regionId: "gc_este", nombre: "Rua Sura", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 792, y: 545 },
    { id: "gc_e_koetungi", regionId: "gc_este", nombre: "Koetungi", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 865, y: 622 },
    { id: "gc_e_avuavu", regionId: "gc_este", nombre: "Avu Avu", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 755, y: 652 },

    // --- Malaita Norte (1 principal + 2 secundarias) ---
    { id: "mal_n_auki", regionId: "mal_norte", nombre: "Auki", tipo: "principal", propietario: "jugador", dineroPorTurno: 6, x: 855, y: 158 },
    { id: "mal_n_fauabu", regionId: "mal_norte", nombre: "Fauabu", tipo: "secundario", propietario: "jugador", dineroPorTurno: 3, x: 838, y: 78 },
    { id: "mal_n_uruilangi", regionId: "mal_norte", nombre: "Uruilangi", tipo: "secundario", propietario: "jugador", dineroPorTurno: 2, x: 912, y: 155 },

    // --- Malaita Centro (1 principal + 3 secundarias) ---
    { id: "mal_c_olomburi", regionId: "mal_centro", nombre: "Olomburi", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 985, y: 295 },
    { id: "mal_c_bina", regionId: "mal_centro", nombre: "Bina", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 882, y: 255 },
    { id: "mal_c_kwaifala", regionId: "mal_centro", nombre: "Kwaifala", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 926, y: 332 },
    { id: "mal_c_hauhui", regionId: "mal_centro", nombre: "Hauhui", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 1005, y: 375 },

    // --- Malaita Sur (1 principal + 2 secundarias) ---
    { id: "mal_s_saa", regionId: "mal_sur", nombre: "Sa'a", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 1162, y: 582 },
    { id: "mal_s_maasupa", regionId: "mal_sur", nombre: "Maasupa", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 1062, y: 445 },
    { id: "mal_s_rokera", regionId: "mal_sur", nombre: "Rokera", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 1115, y: 535 },

    // --- Makira Oeste (1 principal + 2 secundarias) ---
    { id: "mak_o_wango", regionId: "mak_oeste", nombre: "Wango", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 1185, y: 878 },
    { id: "mak_o_aringana", regionId: "mak_oeste", nombre: "Aringana", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 1098, y: 842 },
    { id: "mak_o_tawaraha", regionId: "mak_oeste", nombre: "Tawaraha", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 1092, y: 902 },

    // --- Makira Este (1 principal + 2 secundarias) ---
    { id: "mak_e_kirakira", regionId: "mak_este", nombre: "Kirakira", tipo: "principal", propietario: "rival", dineroPorTurno: 6, x: 1338, y: 928 },
    { id: "mak_e_kaokaona", regionId: "mak_este", nombre: "Kaokaona", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 1265, y: 905 },
    { id: "mak_e_naparaoinawa", regionId: "mak_este", nombre: "Naparaoinawa", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 1418, y: 950 },

    // --- Islas Nggela (1 principal + 2 secundarias) ---
    { id: "ngg_tulagi", regionId: "nggela", nombre: "Tulagi", tipo: "principal", propietario: "rival", dineroPorTurno: 5, x: 598, y: 332 },
    { id: "ngg_siota", regionId: "nggela", nombre: "Siota", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 652, y: 325 },
    { id: "ngg_pile", regionId: "nggela", nombre: "Nggela Pile", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 696, y: 352 },

    // --- Islas Russell (1 principal + 2 secundarias) ---
    { id: "rus_yandina", regionId: "russell", nombre: "Yandina", tipo: "principal", propietario: "rival", dineroPorTurno: 5, x: 222, y: 324 },
    { id: "rus_pipisala", regionId: "russell", nombre: "Pipisala", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 175, y: 306 },
    { id: "rus_losioleme", regionId: "russell", nombre: "Losioleme", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 155, y: 335 },

    // --- San Jorge / Isabel Sur (1 principal + 2 secundarias) ---
    { id: "isa_sanjorge", regionId: "isabel_sur", nombre: "San Jorge", tipo: "principal", propietario: "rival", dineroPorTurno: 5, x: 375, y: 65 },
    { id: "isa_kamaosi", regionId: "isabel_sur", nombre: "Kamaosi", tipo: "secundario", propietario: "rival", dineroPorTurno: 3, x: 448, y: 46 },
    { id: "isa_sepi", regionId: "isabel_sur", nombre: "Sepi", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 465, y: 84 },

    // --- Isla Ulawa (1 principal + 2 secundarias) ---
    { id: "ulw_aroaha", regionId: "ulawa", nombre: "Aroaha", tipo: "principal", propietario: "rival", dineroPorTurno: 5, x: 1358, y: 625 },
    { id: "ulw_madoa", regionId: "ulawa", nombre: "Madoa", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 1342, y: 658 },
    { id: "ulw_ahia", regionId: "ulawa", nombre: "Ahi'a", tipo: "secundario", propietario: "rival", dineroPorTurno: 2, x: 1380, y: 662 }
];

const CAMINOS_INICIALES = [
    // Guadalcanal (rutas terrestres)
    { desde: "gc_o_haliupai", hasta: "gc_o_honiara", distancia: 5 },
    { desde: "gc_o_haliupai", hasta: "gc_o_tangarare", distancia: 4 },
    { desde: "gc_o_tangarare", hasta: "gc_o_nduindui", distancia: 5 },
    { desde: "gc_o_honiara", hasta: "gc_o_nduindui", distancia: 6 },
    { desde: "gc_o_honiara", hasta: "gc_c_tenakea", distancia: 5 },
    { desde: "gc_o_nduindui", hasta: "gc_c_nalitata", distancia: 5 },
    { desde: "gc_c_tenakea", hasta: "gc_c_aola", distancia: 4 },
    { desde: "gc_c_tenakea", hasta: "gc_c_nalitata", distancia: 4 },
    { desde: "gc_c_nalitata", hasta: "gc_c_kokomu", distancia: 4 },
    { desde: "gc_c_aola", hasta: "gc_c_kokomu", distancia: 5 },
    { desde: "gc_c_aola", hasta: "gc_e_ruasura", distancia: 4 },
    { desde: "gc_c_kokomu", hasta: "gc_e_avuavu", distancia: 4 },
    { desde: "gc_e_ruasura", hasta: "gc_e_koetungi", distancia: 5 },
    { desde: "gc_e_ruasura", hasta: "gc_e_avuavu", distancia: 5 },
    { desde: "gc_e_koetungi", hasta: "gc_e_veramakuru", distancia: 4 },
    { desde: "gc_e_avuavu", hasta: "gc_e_veramakuru", distancia: 4 },

    // Malaita (rutas terrestres)
    { desde: "mal_n_fauabu", hasta: "mal_n_auki", distancia: 4 },
    { desde: "mal_n_fauabu", hasta: "mal_n_uruilangi", distancia: 4 },
    { desde: "mal_n_auki", hasta: "mal_n_uruilangi", distancia: 3 },
    { desde: "mal_n_auki", hasta: "mal_c_bina", distancia: 5 },
    { desde: "mal_n_uruilangi", hasta: "mal_c_olomburi", distancia: 6 },
    { desde: "mal_c_bina", hasta: "mal_c_olomburi", distancia: 5 },
    { desde: "mal_c_bina", hasta: "mal_c_kwaifala", distancia: 4 },
    { desde: "mal_c_kwaifala", hasta: "mal_c_olomburi", distancia: 4 },
    { desde: "mal_c_kwaifala", hasta: "mal_c_hauhui", distancia: 4 },
    { desde: "mal_c_olomburi", hasta: "mal_c_hauhui", distancia: 4 },
    { desde: "mal_c_hauhui", hasta: "mal_s_maasupa", distancia: 5 },
    { desde: "mal_s_maasupa", hasta: "mal_s_rokera", distancia: 5 },
    { desde: "mal_s_maasupa", hasta: "mal_s_saa", distancia: 6 },
    { desde: "mal_s_rokera", hasta: "mal_s_saa", distancia: 4 },

    // Makira (rutas terrestres)
    { desde: "mak_o_aringana", hasta: "mak_o_tawaraha", distancia: 3 },
    { desde: "mak_o_aringana", hasta: "mak_o_wango", distancia: 5 },
    { desde: "mak_o_tawaraha", hasta: "mak_o_wango", distancia: 4 },
    { desde: "mak_o_wango", hasta: "mak_e_kaokaona", distancia: 4 },
    { desde: "mak_e_kaokaona", hasta: "mak_e_kirakira", distancia: 4 },
    { desde: "mak_e_kirakira", hasta: "mak_e_naparaoinawa", distancia: 4 },

    // Nggela, Russell, San Jorge y Ulawa (rutas terrestres)
    { desde: "ngg_tulagi", hasta: "ngg_siota", distancia: 3 },
    { desde: "ngg_siota", hasta: "ngg_pile", distancia: 3 },
    { desde: "ngg_tulagi", hasta: "ngg_pile", distancia: 4 },
    { desde: "rus_pipisala", hasta: "rus_losioleme", distancia: 3 },
    { desde: "rus_pipisala", hasta: "rus_yandina", distancia: 3 },
    { desde: "rus_losioleme", hasta: "rus_yandina", distancia: 3 },
    { desde: "isa_sanjorge", hasta: "isa_kamaosi", distancia: 4 },
    { desde: "isa_kamaosi", hasta: "isa_sepi", distancia: 3 },
    { desde: "isa_sanjorge", hasta: "isa_sepi", distancia: 4 },
    { desde: "ulw_aroaha", hasta: "ulw_madoa", distancia: 3 },
    { desde: "ulw_madoa", hasta: "ulw_ahia", distancia: 3 },
    { desde: "ulw_aroaha", hasta: "ulw_ahia", distancia: 3 },

    // Rutas marítimas entre islas
    { desde: "rus_yandina", hasta: "gc_o_haliupai", distancia: 9, maritimo: true },
    { desde: "rus_yandina", hasta: "isa_sanjorge", distancia: 12, maritimo: true },
    { desde: "isa_sepi", hasta: "ngg_tulagi", distancia: 11, maritimo: true },
    { desde: "isa_kamaosi", hasta: "mal_n_fauabu", distancia: 14, maritimo: true },
    { desde: "ngg_tulagi", hasta: "gc_o_honiara", distancia: 8, maritimo: true },
    { desde: "ngg_pile", hasta: "gc_c_aola", distancia: 8, maritimo: true },
    { desde: "ngg_siota", hasta: "mal_n_auki", distancia: 10, maritimo: true },
    { desde: "ngg_pile", hasta: "mal_c_bina", distancia: 9, maritimo: true },
    { desde: "mal_s_rokera", hasta: "gc_e_koetungi", distancia: 11, maritimo: true },
    { desde: "mal_s_saa", hasta: "ulw_aroaha", distancia: 9, maritimo: true },
    { desde: "mal_s_saa", hasta: "mak_o_wango", distancia: 13, maritimo: true },
    { desde: "ulw_ahia", hasta: "mak_e_kaokaona", distancia: 11, maritimo: true },
    { desde: "mak_o_aringana", hasta: "gc_e_veramakuru", distancia: 11, maritimo: true }
];

function normalizarCamino(camino) {
    if (!camino) return null;
    if (Array.isArray(camino)) {
        return {
            desde: camino[0],
            hasta: camino[1],
            distancia: camino[2] ?? 2,
            maritimo: Boolean(camino[3])
        };
    }
    return {
        desde: camino.desde ?? camino.origen ?? camino[0],
        hasta: camino.hasta ?? camino.destino ?? camino[1],
        distancia: camino.distancia ?? 2,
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

function calcularTurnosCamino(distancia, velocidad = 1) {
    const dist = Math.max(1, Number(distancia) || 1);
    const vel = Math.max(0.25, Number(velocidad) || 1);
    return Math.max(1, Math.ceil(dist / vel));
}

function calcularPropietarioRegion(regionId, puntosInteres) {
    const puntosDeRegion = puntosInteres.filter((p) => p.regionId === regionId);

    for (const faccion of ["jugador", "rival"]) {
        const tienePrincipal = puntosDeRegion.some(
            (p) => p.tipo === "principal" && p.propietario === faccion
        );
        const tieneSecundario = puntosDeRegion.some(
            (p) => p.tipo === "secundario" && p.propietario === faccion
        );
        if (tienePrincipal && tieneSecundario) {
            return faccion;
        }
    }

    return "neutral";
}

function recalcularDominioRegiones(regiones, puntosInteres) {
    for (const reg of regiones) {
        reg.propietario = calcularPropietarioRegion(reg.id, puntosInteres);
    }
}

function calcularDineroCiudadesJugador(puntosInteres) {
    return puntosInteres
        .filter((p) => p.propietario === "jugador")
        .reduce((acc, p) => acc + (p.dineroPorTurno || 0), 0);
}
