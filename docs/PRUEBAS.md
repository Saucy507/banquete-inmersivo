# Hoja de pruebas

## A. Pruebas internas (equipo)

Chrome de escritorio y emulación de celular (390 × 844, vertical), servidor local. Lo que necesita celular real (cámara, giroscopio, datos móviles) queda como pendiente en dispositivo.

| N.° | Tipo | Qué se prueba | Resultado | Gravedad | Observación |
| --- | --- | --- | --- | --- | --- |
| 1 | Funcional | La URL abre el inicio con instrucciones | Sí | — | Ruta «del fogón al evento» y tres experiencias. |
| 2 | Funcional | Se ve la cocina en todas direcciones | Sí | — | Fotos 360° reales de cocina y salón; se mira con giroscopio o arrastrando. |
| 3 | Funcional | Los puntos del recorrido responden | Sí | — | 7 puntos sobre la foto: toque, mirada 1,5 s y botones; fundido al pasar al salón. |
| 4 | Funcional | Modelo 3D completo, con materiales y a escala | Sí | — | Tapas se abren al tocarlas; plato servido visible. |
| 5 | Funcional | Al apuntar al marcador aparece la capa RA | Pendiente en dispositivo | — | Sin cámara se muestra el aviso con Reintentar, Ver en 3D y Volver. |
| 6 | Funcional | Cada botón responde y se vuelve al inicio | Sí | — | «← Inicio» queda encima de toda capa. |
| 7 | Rendimiento | Carga con datos móviles | Pendiente en dispositivo | — | Recorrido ≈ 1,9 MB; RA ≈ 4,4 MB (marcador 0,95 MB). |
| 8 | Rendimiento | Sin tirones al girar | Sí (escritorio) | — | Falta confirmar con giroscopio. |
| 9 | Usabilidad | Un usuario nuevo entiende qué hacer | Sí | — | Instrucciones en inicio, intro del recorrido y RA. |
| 10 | Usabilidad | Textos legibles, sin mareo | Sí | — | Panel HTML ajustado al ancho; teletransporte con fundido. |
| 11 | Compatibilidad | Igual en segundo celular o navegador | Pendiente | — | Probar Android (Chrome) e iPhone (Safari). |

## B. Resultado TAM de la prueba cruzada

| Usuario | Utilidad (1-5) | Facilidad (1-5) | Dónde dudó | Qué le gustó |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

## C. Hoja de pruebas cruzadas recibida

Adjuntar aquí la hoja que entregue el equipo probador.

## D. Hallazgos de la revisión antes de publicar

| Id | Gravedad | Hallazgo | Estado |
| --- | --- | --- | --- |
| H4 | Mayor | `visor.html` en celular vertical: el buffet salía cortado por los lados y el plato servido no se veía (la cámara estaba encuadrada para pantalla horizontal). | Corregido: la cámara se aleja según el ancho de la pantalla (función `encuadrar`). |
| H5 | Menor | Recorrido, punto «Bandejas» en vertical: el letrero «Mesa de bandejas» queda cortado a los lados. | Pendiente (se lee girando el celular). |
| H6 | Menor | `config.js` sin número de WhatsApp: el botón abre WhatsApp para elegir contacto. | Pendiente: poner el número del negocio. |
| H7 | Mayor | El recorrido mostraba una cocina modelada en 3D; se pidió que fuera una cocina de la vida real. | Corregido: fotos 360° reales (cocina industrial de Lauri Veerde, CC BY-SA 4.0; salón de Poly Haven, CC0) con los puntos colocados sobre la foto. |
| H8 | Mayor | La foto 360° era de la cocina de una casa; se pidió una cocina donde se preparen banquetes. | Corregido: foto de una cocina industrial (Lauri Veerde, CC BY-SA 4.0) con los puntos reubicados. |
| H9 | Mayor | Al tocar los círculos naranjas del recorrido no pasaba nada: solo respondían los botones de abajo, y el cursor de mirada reabría el panel del punto actual cada 1,5 s. | Corregido: área de toque en cada círculo, la vista gira suavemente hasta el punto tocado y la mirada ya no reactiva el punto actual. |
