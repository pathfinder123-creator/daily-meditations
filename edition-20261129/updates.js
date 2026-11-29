if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  let controlled = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (controlled && !reloading) {
      reloading = true;
      location.reload();
    }
    controlled = true;
  });
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(registration => {
    const check = () => registration.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
    addEventListener('pageshow', check);
    addEventListener('online', check);
    check();
  }).catch(() => {});
}
