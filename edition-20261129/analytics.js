(() => {
  const measurementId = 'G-1CVGP3R8E1';
  const appUrl = 'https://pathfinder123-creator.github.io/daily-meditations/';
  if (!/^G-[A-Z0-9]+$/.test(measurementId) || !location.href.startsWith(appUrl)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId, {allow_google_signals:false, allow_ad_personalization_signals:false});
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
})();
