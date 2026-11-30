// Mirage's tint scanner tags wide elements with a gradient background as
// .m-tint-img and forces `background-image: none !important`. Spicy Lyrics draws
// the active line as transparent text filled by a gradient, so a tagged active
// line (usually one that wraps to two rows) becomes nearly invisible.
// Restore Spicy Lyrics' own gradient on lines Mirage tagged.
(function mirageSpicyLyricsFix() {
  if (!document.head) {
    setTimeout(mirageSpicyLyricsFix, 100);
    return;
  }
  if (document.getElementById("mirage-spicy-lyrics-fix")) return;
  const P = "#SpicyLyricsPage.SpicyRenderer .LyricsContainer .LyricsContent";
  const style = document.createElement("style");
  style.id = "mirage-spicy-lyrics-fix";
  style.textContent = `
${P} .line.Active.m-tint-img,
${P} .line.static.m-tint-img {
  background-image: linear-gradient(var(--gradient-degrees), rgba(255,255,255,var(--gradient-alpha)) var(--gradient-position), rgba(255,255,255,var(--gradient-alpha-end)) calc(var(--gradient-position) + 20% + var(--gradient-offset))) !important;
}
${P} .SpicyLyricsScrollContainer[data-lyrics-type="Syllable"] .line.Active.m-tint-img,
${P} .line.musical-line.Active.m-tint-img {
  background-image: none !important;
}`;
  document.head.appendChild(style);
})();
