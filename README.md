# Del fogón al evento · Experiencia inmersiva

Proyecto final de **Tecnologías Inmersivas (PROG 409, código 28200)** · Universidad Autónoma de Chiriquí · II semestre 2026 · Prof. Alexis Flores Franco.

**Integrantes:** Iván Nicholson, Royer Girón, Jan Camarena e Ismael Mariano.

**Lugar y aliado:** Servicios de Alimentación de Chiriquí, S.A. (David, Chiriquí), empresa familiar de banquetes para bodas, 15 años y reuniones. La comida se prepara en bandejas en la cocina que construyó el abuelo, se traslada al evento, se coloca en chafing dishes y se sirve en el plato de cada invitado.

**URL publicada:** https://saucy507.github.io/banquete-inmersivo/  
**Repositorio:** https://github.com/Saucy507/banquete-inmersivo

## Qué incluye

| Parte | Archivo | Qué hace |
| --- | --- | --- |
| Navegación | `index.html` | Inicio con la ruta «del fogón al evento», acceso a las tres experiencias, encuesta TAM (utilidad y facilidad 1 a 5) y botón «Cotizar por WhatsApp». Cada página tiene «← Inicio». |
| Entorno 360° | `recorrido.html` + `puntos.json` + `assets/360/` | Fotos 360° reales de una cocina y de un salón de eventos (`a-sky`). El usuario mira alrededor con el giroscopio (o arrastrando) y toca 7 puntos colocados sobre la foto: entrada, nevera, estufa y horno, despensa, mesa de bandejas, despacho y el salón, donde aparece el buffet 3D montado sobre la foto. Puntos por toque o mirada de 1,5 s, barra de puntos, panel de información, HUD de avance y fundido al cambiar de lugar. |
| Modelo 3D | `assets/modelos/*.glb`, `buffet.js`, `visor.html` | Chafing dish (base y tapa con bisagra que se abre al tocarla) y plato servido (arroz con pollo, pernil, ensalada de papa y tajada). `visor.html` permite girar el buffet y verlo sin cámara. |
| Capa RA | `ra.html` + `assets/marcador/` | MindAR 1.2.5 + A-Frame 1.5.0. Sobre la página 1 del catálogo aparecen el buffet, el plato y dos elementos informativos (servicio y cotización). Maneja permiso negado, falta de HTTPS y cámara que no responde (20 s) con «Reintentar», «Ver en 3D sin cámara» y «Volver al inicio». |
| Configuración | `config.js` | Nombre del negocio y número de WhatsApp. |

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio y sube **todo el contenido** de esta carpeta (no la carpeta en sí).
2. En GitHub: **Settings › Pages › Source: Deploy from a branch › main / (root)**.
3. Espera uno o dos minutos y abre `https://<usuario>.github.io/<repositorio>/`.
4. Escribe el número de WhatsApp del negocio en `config.js` (campo `whatsapp`, ej. `50766667777`).
5. Imprime `assets/marcador/marcador-imprimir.pdf`: es la página del catálogo que activa la RA.

La cámara y el giroscopio solo funcionan con **HTTPS** (GitHub Pages lo da). Para probar en la computadora: `python -m http.server` y abrir `http://localhost:8000`.

## Flujo de trabajo con Git

Cada tarea en una rama `feature/` o `fix/` que se une a `main` con pull request:

```
feature/recorrido-cocina   → cocina navegable y puntos.json
feature/buffet-3d          → modelos .glb, buffet.js y visor.html
feature/capa-ra            → ra.html, marcador y manejo de errores de cámara
docs/entrega-final         → README, tablero, pruebas e issues
```

## Cómo cambiar el contenido

- **Textos y posiciones de los puntos:** `puntos.json` (`posicion` en metros, `giro` en grados hacia donde mira el visitante al llegar).
- **Fotos 360°:** `assets/360/cocina.jpg` y `assets/360/salon.jpg` (equirectangulares 2:1, 4096 × 2048). Para usar la cocina real del negocio, reemplazar `cocina.jpg` y ajustar `yaw` (grados a la derecha del centro de la foto) y `pitch` (grados hacia arriba) de cada punto en `puntos.json`.
- **Comidas de los chafing dishes:** lista `COMIDAS` en `buffet.js`.
- **Marcador:** reemplazar `assets/marcador/marcador.png` y volver a compilar `marcador.mind` con el compilador de MindAR.

## Créditos técnicos

A-Frame 1.5.0 (MIT) y MindAR 1.2.5 (MIT), cargados desde jsDelivr. Fotos 360° de muestra, que no son el local del negocio: la cocina es la del restaurante escuela de Kehtna Kutsehariduskeskus (Estonia), foto de [Lauri Veerde](https://commons.wikimedia.org/wiki/File:Kehtna_Kutsehariduskeskus_005-kokad_pano.jpg) con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), reducida a 3840 × 1920 px (`assets/360/cocina.jpg` se comparte con la misma licencia); el salón es «Warm Restaurant» de [Poly Haven](https://polyhaven.com) (CC0). Modelos 3D, texturas y marcador hechos para este proyecto.
