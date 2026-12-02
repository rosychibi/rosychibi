/* Pasang mode terang/gelap sebelum halaman digambar, supaya tidak berkedip. */
try {
  var m = localStorage.getItem('rc-mode');
  if (m === 'dark' || m === 'light') document.documentElement.dataset.mode = m;
} catch (e) {}
