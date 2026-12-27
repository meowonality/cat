// Tilted, softly blurred, moving "meowo" background
(() => {
  const TEXT = "meowo ";   // the word that repeats
  const BLUR = "7.5px";      // bigger = blurrier
  const SPEED = 500;        // seconds per loop, bigger = slower
  const TILT = "-6deg";    // same slant as your design

  const style = document.createElement("style");
  style.textContent = `
    html { background: #ffecec; }
    body { background: transparent; }
    #meowo-bg { position: fixed; inset: -25%; z-index: -1; overflow: hidden;
                pointer-events: none; transform: rotate(${TILT}); text-align: left; }
    #meowo-bg div { width: max-content; white-space: pre; font: 48px/52px Verdana, sans-serif;
                    color: transparent; text-shadow: 0 0 ${BLUR} #f7c4c4;
                    animation: meowo-slide ${SPEED}s linear infinite; }
    @keyframes meowo-slide { to { transform: translateX(-50%); } }
    @media (prefers-reduced-motion: reduce) { #meowo-bg div { animation: none; } }
  `;
  document.head.appendChild(style);

  const bg = document.createElement("div");
  bg.id = "meowo-bg";
  bg.setAttribute("aria-hidden", "true");

  const rows = Math.ceil(Math.max(screen.width, screen.height) * 1.6 / 52);
  const line = TEXT.repeat(30);
  for (let i = 0; i < rows; i++) {
    const row = document.createElement("div");
    row.textContent = line + line; // doubled so the loop has no jump
    row.style.animationDelay = -((Date.now() / 1000 + i * 7) % SPEED) + "s"; // continues across pages
    bg.appendChild(row);
  }
  document.body.appendChild(bg);
})();
