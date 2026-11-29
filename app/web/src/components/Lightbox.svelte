<script>
  import { lightbox } from '../lib/lightbox.svelte.js';
  import { photoURL } from '../lib/api.js';
  import Icon from './Icon.svelte';

  const MAX = 4;
  let stage = $state(), closeBtn = $state();
  let scale = $state(1), tx = $state(0), ty = $state(0), anim = $state(false), loaded = $state(false), fade = $state(1);
  let pushed = false, returnFocus = null;
  const pts = new Map();
  let g = null;          // current gesture
  let lastTap = null;    // for double tap

  const n = $derived(lightbox.photos.length);
  const id = $derived(lightbox.photos[lightbox.index]);

  // open/close side effects: back button support, scroll lock, focus
  $effect(() => {
    if (!lightbox.open) return;
    returnFocus = document.activeElement;
    history.pushState({ ggLightbox: true }, '');
    pushed = true;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    queueMicrotask(() => closeBtn?.focus());
    return () => { document.documentElement.style.overflow = prev; returnFocus?.focus?.(); };
  });
  // a new photo starts unzoomed; neighbours are preloaded so swiping feels instant
  $effect(() => {
    if (!lightbox.open) return;
    id; reset(false); loaded = false;
    for (const d of [-1, 1]) { const p = lightbox.photos[lightbox.index + d]; if (p) new Image().src = photoURL(p, false); }
  });

  function onPop() { if (lightbox.open) { pushed = false; lightbox.open = false; } }
  function close() { if (pushed) history.back(); else lightbox.open = false; }
  function step(d) {
    const i = lightbox.index + d;
    if (i >= 0 && i < n) lightbox.index = i;
    else { anim = true; tx = 0; }
  }
  function reset(a = true) { anim = a; scale = 1; tx = 0; ty = 0; fade = 1; }

  function bounds(s) {
    const r = stage.getBoundingClientRect();
    return { x: (r.width * (s - 1)) / 2, y: (r.height * (s - 1)) / 2 };
  }
  function clampT(s, x, y) { const b = bounds(s); return [Math.max(-b.x, Math.min(b.x, x)), Math.max(-b.y, Math.min(b.y, y))]; }
  // zoom to s around a point given relative to the stage centre
  function zoomAt(s, mx, my, base = { s: scale, x: tx, y: ty }) {
    s = Math.max(1, Math.min(MAX, s));
    const k = s / base.s;
    [tx, ty] = clampT(s, mx - (mx - base.x) * k, my - (my - base.y) * k);
    scale = s;
  }
  function rel(e) { const r = stage.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; }

  function down(e) {
    if (e.button > 0) return;
    stage.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    anim = false;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      g = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), mid: rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }), s: scale, x: tx, y: ty };
    } else if (pts.size === 1) {
      g = { kind: scale > 1 ? 'pan' : 'swipe', x0: e.clientX, y0: e.clientY, x: tx, y: ty, moved: false, t: Date.now() };
    }
  }
  function move(e) {
    if (!pts.has(e.pointerId) || !g) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.kind === 'pinch' && pts.size >= 2) {
      const [a, b] = [...pts.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const [mx, my] = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      const s = Math.max(1, Math.min(MAX, g.s * d / g.d));
      const k = s / g.s;
      [tx, ty] = clampT(s, mx - (g.mid[0] - g.x) * k, my - (g.mid[1] - g.y) * k);
      scale = s;
      return;
    }
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (Math.abs(dx) + Math.abs(dy) > 6) g.moved = true;
    if (g.kind === 'pan') [tx, ty] = clampT(scale, g.x + dx, g.y + dy);
    else if (g.kind === 'swipe') {
      if (!g.dir && g.moved) g.dir = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (g.dir === 'x') tx = n > 1 ? dx : dx / 4;
      if (g.dir === 'y') { ty = Math.max(0, dy); fade = Math.max(0.3, 1 - ty / 400); }
    }
  }
  function up(e) {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (!g) return;
    if (g.kind === 'pinch') {
      if (pts.size === 1) { const [p] = [...pts.values()]; g = { kind: scale > 1 ? 'pan' : 'swipe', x0: p.x, y0: p.y, x: tx, y: ty, moved: true }; }
      else g = null;
      if (scale < 1.05) reset();
      return;
    }
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0, kind = g.kind, moved = g.moved;
    g = null;
    if (kind === 'swipe' && moved) {
      anim = true;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { step(dx < 0 ? 1 : -1); return; }
      if (dy > 90 && Math.abs(dy) > Math.abs(dx)) { close(); return; }
      tx = 0; ty = 0; fade = 1;
      return;
    }
    if (!moved) tap(e);
  }
  function tap(e) {
    const now = Date.now();
    if (lastTap && now - lastTap.t < 300 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
      lastTap = null;
      anim = true;
      if (scale > 1) reset(); else { const [mx, my] = rel(e); zoomAt(2.5, mx, my); }
    } else lastTap = { t: now, x: e.clientX, y: e.clientY };
  }
  function wheel(e) {
    e.preventDefault();
    anim = false;
    const [mx, my] = rel(e);
    zoomAt(scale * Math.exp(-e.deltaY / 300), mx, my);
  }
  function key(e) {
    if (!lightbox.open) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'Tab') {
      // keep focus inside the viewer
      const f = [...document.querySelectorAll('.lb button:not([disabled])')];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1)?.focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0]?.focus(); }
    }
  }
</script>

<svelte:window onpopstate={onPop} onkeydown={key} />

{#if lightbox.open && id}
  <div class="lb" role="dialog" aria-modal="true" aria-label="Foto im Vollbild">
    <div class="lb-bg" style="opacity:{fade}"></div>
    <div class="lb-top">
      <span class="lb-count" aria-live="polite">{n > 1 ? `${lightbox.index + 1} / ${n}` : ''}</span>
      <button class="lb-btn" bind:this={closeBtn} onclick={close} aria-label="Schließen"><Icon name="close" size={22} /></button>
    </div>
    <div class="lb-stage" bind:this={stage} onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} onwheel={wheel}>
      {#if !loaded}<div class="spinner lb-spin" role="status" aria-label="Lädt"></div>{/if}
      {#key id}
        <img src={photoURL(id, false)} alt={lightbox.alt ? `Foto von ${lightbox.alt}` : 'Foto'} draggable="false" onload={() => (loaded = true)}
          class:anim style="transform:translate({tx}px,{ty}px) scale({scale})">
      {/key}
    </div>
    {#if n > 1}
      <button class="lb-btn lb-nav lb-prev" onclick={() => step(-1)} disabled={lightbox.index === 0} aria-label="Vorheriges Foto"><Icon name="back" size={24} /></button>
      <button class="lb-btn lb-nav lb-next" onclick={() => step(1)} disabled={lightbox.index === n - 1} aria-label="Nächstes Foto"><Icon name="next" size={24} /></button>
    {/if}
    <p class="lb-hint">{scale > 1 ? 'Doppelt tippen zum Verkleinern' : 'Doppelt tippen oder mit zwei Fingern zoomen'}</p>
  </div>
{/if}
