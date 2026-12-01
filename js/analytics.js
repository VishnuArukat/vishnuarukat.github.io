/*
 * Google Analytics 4 loader (single place to configure).
 * Replace the ID below with your GA4 Measurement ID (Admin > Data streams > Web, looks like G-ABC123XYZ9).
 * Until a real ID is set, nothing is loaded and no requests are made.
 * (The old UA-109086799-1 ID is Universal Analytics, which Google shut down in 2023.)
 */
(function () {
  var GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
  if (!/^G-[A-Z0-9]{8,12}$/.test(GA_MEASUREMENT_ID) || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') { return; }
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
})();
