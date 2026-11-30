// Mirage "calm" mode pauses every animation under .Root. Spotify's cover images
// (queue, some lists) start at opacity 0 and fade in with an animation, so a
// paused animation leaves them invisible. Let image animations run so they show.
(function mirageCalmImageFix() {
  if (!document.head) {
    setTimeout(mirageCalmImageFix, 100);
    return;
  }
  if (document.getElementById("mirage-calm-image-fix")) return;
  const style = document.createElement("style");
  style.id = "mirage-calm-image-fix";
  style.textContent =
    "html.mirage-calm .Root img { animation-play-state: running !important; }";
  document.head.appendChild(style);
})();
