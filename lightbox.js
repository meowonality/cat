// Click a gallery image to zoom it to the screen. Click again or press Esc to close.
(() => {
  const style = document.createElement("style");
  style.textContent = `
    #zoom { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none;
            margin: 0; padding: 0; border: 0; background: rgba(0,0,0,0); cursor: zoom-out;
            overflow: hidden; transition: background .25s; }
    #zoom::backdrop { background: transparent; }
    #zoom.show { background: rgba(0,0,0,.7); } /* last number: 0 = clear, 1 = solid */
    #zoom img { position: absolute; margin: 0; max-width: none; max-height: none;
                transition: transform .25s ease; transform-origin: top left; }
    a[href*="images/"] img { cursor: zoom-in; }
    @media (prefers-reduced-motion: reduce) { #zoom, #zoom img { transition: none; } }
  `;
  document.head.appendChild(style);

  const box = document.createElement("dialog");
  box.id = "zoom";
  const big = document.createElement("img");
  box.appendChild(big);
  document.body.appendChild(box);

  let thumb = null;
  let timer = null;

  // Size the big image to fill the screen without stretching it
  function place() {
    const nw = big.naturalWidth || thumb.naturalWidth;
    const nh = big.naturalHeight || thumb.naturalHeight;
    const scale = Math.min(box.clientWidth * 0.95 / nw, box.clientHeight * 0.95 / nh);
    const w = nw * scale, h = nh * scale;
    Object.assign(big.style, {
      width: w + "px", height: h + "px",
      left: (box.clientWidth - w) / 2 + "px",
      top: (box.clientHeight - h) / 2 + "px"
    });
  }

  // The transform that puts the big image back on top of the small one
  function toThumb() {
    const a = thumb.getBoundingClientRect();
    const b = { left: parseFloat(big.style.left), top: parseFloat(big.style.top),
                width: parseFloat(big.style.width), height: parseFloat(big.style.height) };
    return `translate(${a.left - b.left}px, ${a.top - b.top}px) ` +
           `scale(${a.width / b.width}, ${a.height / b.height})`;
  }

  async function open(img, src) {
    clearTimeout(timer);
    thumb = img;
    big.src = src;
    big.alt = img.alt;
    try { await big.decode(); } catch (e) {}
    if (box.open) return;
    box.showModal();
    place();
    big.style.transition = "none";
    big.style.transform = toThumb();
    big.getBoundingClientRect(); // apply the start position first
    big.style.transition = "";
    big.style.transform = "none";
    box.classList.add("show");
  }

  function close() {
    if (!box.classList.contains("show")) return;
    box.classList.remove("show");
    big.style.transform = toThumb();
    timer = setTimeout(() => box.close(), 250);
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href*="images/"]');
    const img = link && link.querySelector("img");
    if (!img || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    open(img, link.href);
  });

  box.addEventListener("click", close);
  box.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  window.addEventListener("resize", () => { if (box.open) place(); });
})();
