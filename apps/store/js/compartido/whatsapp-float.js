/**
 * whatsapp-float.js — Configura el href del boton flotante de WhatsApp
 * desde STORE_CONFIG.whatsappUrl. Cargar en todas las paginas DESPUES de
 * config-tienda.js. Requiere un <a class="whatsapp-float" href="#"> en el HTML.
 */
(function () {
  var cfg = window.STORE_CONFIG || {};
  if (!cfg.whatsappUrl) return;
  var enlaces = document.querySelectorAll('a.whatsapp-float');
  for (var i = 0; i < enlaces.length; i++) {
    enlaces[i].setAttribute('href', cfg.whatsappUrl);
  }
})();
