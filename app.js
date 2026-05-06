if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/service-worker.js')
      .then(() => console.log('SW funcionando'))
      .catch(() => console.log('Erro no SW'));
  }