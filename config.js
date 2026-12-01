// Configuración del negocio. Cambia estos valores sin tocar el resto del código.
window.CONFIG = {
  negocio: "Servicios de Alimentación de Chiriquí, S.A.",
  ciudad: "David, Chiriquí, Panamá",
  // Número de WhatsApp con código de país, sin + ni espacios (ej.: "50766667777").
  // Si queda vacío, WhatsApp abre para que el cliente elija el contacto.
  whatsapp: "50762596196",
  mensajeBase: "Hola, vi la experiencia inmersiva y quiero cotizar mi evento.",
  versionAframe: "1.5.0",
  versionMindar: "1.2.5"
};

window.enlaceWhatsApp = function (extra) {
  const texto = encodeURIComponent(window.CONFIG.mensajeBase + (extra ? "\n" + extra : ""));
  const num = (window.CONFIG.whatsapp || "").replace(/\D/g, "");
  return "https://wa.me/" + num + "?text=" + texto;
};
