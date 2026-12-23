/**
 * KasirQu Public Sales Website — Pricing & Official WhatsApp CTA Synchronizer
 * Hydrates official price (Rp199.000) and Xodetech WhatsApp order links from KASIRQU_SITE_CONFIG.
 */
(function () {
  'use strict';

  function formatIdr(num) {
    return 'Rp' + Number(num || 199000).toLocaleString('id-ID');
  }

  function initOrderSynchronization() {
    var cfg = window.KASIRQU_SITE_CONFIG || {};
    var priceDisplay = cfg.priceFormatted || formatIdr(cfg.priceIdr || 199000);
    var orderCfg = cfg.orderChannel || {};
    var waUrl = orderCfg.whatsappUrl ||
      'https://wa.me/6285123852023?text=Halo%20Xodetech%2C%20saya%20tertarik%20membeli%20aplikasi%20KasirQu.%20Mohon%20informasi%20mengenai%20harga%2C%20pembayaran%2C%20dan%20pengiriman%20installer.%20Terima%20kasih.';

    document.querySelectorAll('[data-config-price]').forEach(function (el) {
      el.textContent = priceDisplay;
    });

    document.querySelectorAll('[data-whatsapp-order]').forEach(function (link) {
      if (link.tagName === 'A') {
        link.setAttribute('href', waUrl);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initOrderSynchronization);
})();
