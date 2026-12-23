/**
 * KasirQu Official Public Sales Configuration
 *
 * ATURAN KEAMANAN & PRIVASI:
 * 1. Jangan pernah menaruh nomor rekening bank, nomor e-wallet pribadi, kredensial admin, atau rahasia server di file publik ini.
 * 2. Seluruh pemesanan resmi dilayani secara manual melalui WhatsApp resmi Xodetech.
 */
(function (global) {
  'use strict';

  var WA_INTL = '6285123852023';
  var WA_LOCAL = '085123852023';
  var WA_TEXT = 'Halo Xodetech, saya tertarik membeli aplikasi KasirQu. Mohon informasi mengenai harga, pembayaran, dan pengiriman installer. Terima kasih.';

  global.KASIRQU_SITE_CONFIG = Object.freeze({
    productName: 'KasirQu',
    productTagline: 'Café & Restaurant Management System',
    priceIdr: 199000,
    priceFormatted: 'Rp199.000',

    orderChannel: Object.freeze({
      provider: 'Xodetech',
      channel: 'WhatsApp',
      phoneLocal: WA_LOCAL,
      phoneIntl: WA_INTL,
      defaultMessage: WA_TEXT,
      whatsappUrl: 'https://wa.me/' + WA_INTL + '?text=' + encodeURIComponent(WA_TEXT)
    }),

    deliveryMethod: 'Installer KasirQu dikirim melalui email setelah pembayaran terverifikasi.',
    repositoryUrl: 'https://github.com/Chaxyzzzz/KasirQu',
    expectedPublicUrl: 'https://chaxyzzzz.github.io/KasirQu/'
  });
})(window);
