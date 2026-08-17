/**
 * config-tienda.js — Configuracion centralizada de la tienda virtual
 * ==================================================================
 * TODOS los datos de branding, contacto y redes sociales de la tienda
 * se editan AQUI. Cargar en todas las paginas ANTES de:
 *   - navbar-store.js / footer-store.js (leer STORE_CONFIG.nombre, redes, contacto)
 *   - js/paginas/producto.js (leer STORE_CONFIG.nombre para <title>)
 *   - index.html (reseñas, CTA instagram, whatsapp float)
 *
 * Valores actuales son de EJEMPLO. Reemplazar por los datos reales de Nexorashop.
 */

window.STORE_CONFIG = {
  // ───── Branding ─────
  nombre: 'Nexorashop',                 // Nombre comercial de la tienda
  nombreLegal: 'Nexorashop SAS',        // Razon social (para paginas legales)
  tagline: 'Productos fisicos y digitales con los mejores precios del mercado. Compras seguras, envios confiables y un equipo comprometido con tu satisfaccion.',
  logotipo: 'img/icon2.svg',            // Ruta del logo del cliente (desde raiz del store)
  copyright: 'Nexorashop',

  // ───── Contacto ─────
  email: 'contacto@nexorashop.co',
  telefono: '+57 300 000 0000',
  telefonoWhatsapp: '+57 300 000 0000', // Texto mostrado en footer
  whatsappUrl: 'https://wa.me/573000000000', // Numero sin espacios ni +
  direccion: 'Medellin, Colombia',      // Ciudad / ubicacion

  // ───── Redes sociales (usar # si el cliente no tiene) ─────
  redes: {
    facebook: 'https://www.facebook.com/nexorashop',
    instagram: 'https://www.instagram.com/nexorashop',
    tiktok: 'https://www.tiktok.com/@nexorashop',
    threads: 'https://www.threads.com/@nexorashop',
    youtube: 'https://www.youtube.com/@nexorashop'
  },

  // ───── Seccion Instagram del index (feed embebido) ─────
  // Con true la seccion usa los embeds de index.html; con false se oculta
  // hasta que el cliente configure su cuenta de Instagram del embed.
  mostrarSeccionInstagram: false,
  instagramHandle: '@nexorashop',       // Handle mostrado en la seccion Instagram

  // ───── Texto de pie de pagina legal ─────
  notaLegal: 'Powered by Kubit'
};