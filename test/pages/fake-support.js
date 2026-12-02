// Like the real pages: a click puts the "alert" into full screen. The outcome is written to
// <body data-fs> so that the smoke test can tell "full screen refused" from "taken out of it".
document.getElementById('scan').addEventListener('click', () => {
  document.body.dataset.fs = 'asked';
  document.getElementById('alert').requestFullscreen().then(
    () => {
      document.body.dataset.fs = 'entered';
    },
    (e) => {
      document.body.dataset.fs = `refused: ${e && e.message}`;
    },
  );
});
