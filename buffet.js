// Utilidades compartidas para construir objetos de A-Frame con poco código.
(function () {
  function crear(padre, tag, attrs) {
    const el = document.createElement(tag);
    for (const k in attrs) el.setAttribute(k, typeof attrs[k] === "object" ? AFRAME.utils.styleParser.stringify(attrs[k]) : attrs[k]);
    padre.appendChild(el);
    return el;
  }
  const v = (x, y, z) => x + " " + y + " " + z;

  // Alimentos de cada chafing dish
  const COMIDAS = [
    { id: "arroz", nombre: "Arroz con pollo", color: "#e2aa3c", granos: "#f3c565" },
    { id: "pernil", nombre: "Pernil al horno", color: "#8c4828", granos: "#a85a33" },
    { id: "papa", nombre: "Ensalada de papa", color: "#efe3bb", granos: "#c94a3a" },
    { id: "tajadas", nombre: "Tajadas de plátano", color: "#d9822b", granos: "#b4621a" }
  ];

  // Chafing dish: base y tapa (.glb) + capa de comida. La tapa gira sobre su bisagra trasera.
  function chafing(padre, x, comida, opciones) {
    const op = opciones || {};
    const g = crear(padre, "a-entity", { position: v(x, 0, 0), class: "chafing" });
    crear(g, "a-entity", { "gltf-model": "#m-chafing-base" });
    const comidaEl = crear(g, "a-box", { position: v(0, 0.226, 0), width: 0.54, height: 0.012, depth: 0.32,
      material: "color: " + comida.color + "; roughness: 0.9" });
    // textura simple de la comida
    for (let i = 0; i < 10; i++) {
      crear(g, "a-sphere", { radius: 0.018, position: v(-0.23 + (i % 5) * 0.115, 0.232, -0.09 + Math.floor(i / 5) * 0.17),
        scale: "1 0.45 1", material: "color: " + comida.granos + "; roughness: 1" });
    }
    const tapa = crear(g, "a-entity", { position: v(0, 0.228, -0.18), class: "clickable tapa", "data-comida": comida.nombre,
      "gltf-model": "#m-chafing-tapa",
      "animation__abrir": "property: rotation; to: -105 0 0; dur: 700; easing: easeOutCubic; startEvents: abrir",
      "animation__cerrar": "property: rotation; to: 0 0 0; dur: 600; easing: easeInOutCubic; startEvents: cerrar" });
    tapa.dataset.abierta = "0";
    tapa.addEventListener("click", () => alternar(tapa, op.alAbrir));
    return { grupo: g, tapa, comidaEl };
  }

  function alternar(tapa, alAbrir) {
    const abierta = tapa.dataset.abierta === "1";
    tapa.dataset.abierta = abierta ? "0" : "1";
    tapa.emit(abierta ? "cerrar" : "abrir");
    if (!abierta && alAbrir) alAbrir(tapa.dataset.comida);
  }

  // Línea de buffet: mesa con mantel, chafing dishes y plato servido.
  function buffet(padre, opciones) {
    const op = Object.assign({ cantidad: 3, mesa: true, plato: true }, opciones);
    const lista = COMIDAS.slice(0, op.cantidad);
    const ancho = lista.length * 0.66 + 0.5;
    const raiz = crear(padre, "a-entity", { class: "buffet" });
    let alto = 0;
    if (op.mesa) {
      alto = 0.76;
      crear(raiz, "a-box", { position: v(0, alto / 2, 0), width: ancho, height: alto, depth: 0.8, material: "color: #fbfaf6; roughness: 0.95" });
      crear(raiz, "a-box", { position: v(0, alto * 0.42, 0.405), width: ancho + 0.01, height: alto * 0.62, depth: 0.01, material: "color: #1f5c46; roughness: 1" });
    }
    const fila = crear(raiz, "a-entity", { position: v(0, alto, -0.05) });
    const piezas = lista.map((c, i) => chafing(fila, (i - (lista.length - 1) / 2) * 0.66, c, op));
    let plato = null;
    if (op.plato) {
      plato = crear(raiz, "a-entity", { "gltf-model": "#m-plato", position: v(ancho / 2 - 0.25, alto + 0.002, 0.28), scale: "1 1 1", class: "plato" });
    }
    return { raiz, piezas, plato, ancho };
  }

  window.Buffet = { crear, v, COMIDAS, chafing, buffet, alternar };
})();
