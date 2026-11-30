// Adjustable size / opacity / blur for Spicy Lyric Translator's translation lines.
// Open from the avatar menu (top right): "翻译样式".
(function sltTranslationStyle() {
  if (!window.Spicetify?.PopupModal || !Spicetify.Menu || !document.head) {
    setTimeout(sltTranslationStyle, 300);
    return;
  }

  const KEY = "slt-translation-style";
  const DEFAULTS = { size: 80, opacity: 100, blur: false };

  function load() {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch {
      return { ...DEFAULTS };
    }
  }
  function save(cfg) {
    try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch {}
  }

  let cfg = load();
  const style = document.createElement("style");
  style.id = "slt-translation-style";
  document.head.appendChild(style);

  // Same opacity for every state (current, sung, not yet sung).
  const T = ".slt-interleaved-translation";
  function apply() {
    const op = (cfg.opacity / 100).toFixed(2);
    const sc = (cfg.size / 100).toFixed(2);
    style.textContent = `
${T} {
  --slt-overlay-font-scale: ${(cfg.size / 100).toFixed(2)} !important;
  color: rgba(255, 255, 255, 1) !important;
}
${T}, ${T}.Sung, ${T}.NotSung, ${T}.Active, ${T}.active,
.line.Sung + ${T}, .line.NotSung + ${T}, .line.Active + ${T},
#SpicyLyricsPage .LyricsContent .line.Sung:not(.musical-line) + ${T},
#SpicyLyricsPage .LyricsContent .line.NotSung:not(.musical-line) + ${T},
#SpicyLyricsPage .LyricsContent ${T}.Sung,
#SpicyLyricsPage .LyricsContent ${T}.NotSung {
  opacity: ${op} !important;
  --Vocal-NotSung-opacity: ${op};
  --Vocal-Sung-opacity: ${op};
  --Vocal-Active-opacity: ${op};
}
${cfg.blur ? "" : `${T}, ${T}.Sung, ${T}.NotSung, .line.Sung + ${T}, .line.NotSung + ${T},
.slt-sync-translation .slt-sync-line { filter: none !important; }`}

/* Word-synced translations use a fixed 0.75em size (per layout), not the scale variable. */
.slt-sync-translation, ${T}.slt-sync-translation { font-size: calc(0.75em * ${sc}) !important; }
#SpicyLyricsPage.ForcedCompactMode .slt-sync-translation { font-size: calc(0.85em * ${sc}) !important; }
html body .spicy-pip-wrapper .slt-sync-translation { font-size: calc(0.8em * ${sc}) !important; }
html body.SpicySidebarLyrics__Active .slt-sync-translation,
html body #SpicyLyricsPage.CardMode .slt-sync-translation { font-size: calc(0.65em * ${sc}) !important; }

/* Lines not being sung: no per-word dimming, no fading gradient. The line being sung keeps its word highlight. */
.line:not(.Active) + .slt-sync-translation:not(.active):not(.Active) {
  --gradient-alpha: 1 !important;
  --gradient-alpha-end: 1 !important;
}
.line:not(.Active) + .slt-sync-translation:not(.active):not(.Active) .slt-sync-word,
.line:not(.Active) + .slt-sync-translation:not(.active):not(.Active) .slt-sync-line {
  opacity: 1 !important;
}
`;
  }
  apply();

  function row(label, input, valueEl) {
    const r = document.createElement("label");
    r.style.cssText = "display:flex;align-items:center;gap:12px;margin:14px 0;";
    const l = document.createElement("span");
    l.textContent = label;
    l.style.cssText = "width:84px;flex:none;";
    r.append(l, input);
    if (valueEl) r.append(valueEl);
    return r;
  }

  function slider(min, max, step, value, unit, onInput) {
    const input = document.createElement("input");
    Object.assign(input, { type: "range", min, max, step, value });
    input.style.cssText = "flex:1;accent-color:#1db954;";
    const out = document.createElement("span");
    out.style.cssText = "width:48px;text-align:right;font-variant-numeric:tabular-nums;";
    out.textContent = value + unit;
    input.addEventListener("input", () => {
      out.textContent = input.value + unit;
      onInput(Number(input.value));
    });
    return [input, out];
  }

  function openPanel() {
    const box = document.createElement("div");
    box.style.cssText = "padding:4px 2px;min-width:360px;";

    const [sizeIn, sizeOut] = slider(40, 150, 5, cfg.size, "%", (v) => { cfg.size = v; apply(); save(cfg); });
    const [opIn, opOut] = slider(20, 100, 5, cfg.opacity, "%", (v) => { cfg.opacity = v; apply(); save(cfg); });

    const blur = document.createElement("input");
    blur.type = "checkbox";
    blur.checked = cfg.blur;
    blur.style.cssText = "accent-color:#1db954;width:18px;height:18px;";
    blur.addEventListener("change", () => { cfg.blur = blur.checked; apply(); save(cfg); });

    const hint = document.createElement("div");
    hint.style.cssText = "opacity:.7;font-size:12px;margin-top:6px;line-height:1.5;";
    hint.textContent = "只影响翻译行，原歌词不变。拖动后立即生效，设置会自动保存。";

    const reset = document.createElement("button");
    reset.textContent = "恢复默认";
    reset.style.cssText = "margin-top:14px;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:transparent;color:inherit;cursor:pointer;";
    reset.addEventListener("click", () => {
      cfg = { ...DEFAULTS };
      save(cfg);
      apply();
      sizeIn.value = cfg.size; sizeOut.textContent = cfg.size + "%";
      opIn.value = cfg.opacity; opOut.textContent = cfg.opacity + "%";
      blur.checked = cfg.blur;
    });

    box.append(
      row("字体大小", sizeIn, sizeOut),
      row("不透明度", opIn, opOut),
      row("非当前行模糊", blur),
      hint,
      reset
    );
    Spicetify.PopupModal.display({ title: "翻译样式", content: box, isLarge: false });
  }

  new Spicetify.Menu.Item("翻译样式", false, openPanel).register();
  window.SLTTranslationStyle = { open: openPanel };
})();
