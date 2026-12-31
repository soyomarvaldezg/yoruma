/* ---------- pet ---------- */
/* Prompt-pet fallback: `> o_o` stays visible until Bloub reports a ready frame
   and remains the face whenever WebGL 2, motion or the player is unavailable. */
(function () {
  const pet = document.querySelector('[data-yoruma-pet]');
  if (!pet) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const faces = ['is-happy', 'is-surprised', 'is-wink'];
  let next = 0;
  let blinkOff = 0;
  let faceOff = 0;

  /** True while a click reaction is held, so blinking does not overwrite it. */
  function reacting() {
    return faces.some(name => pet.classList.contains(name));
  }

  function blink() {
    if (reduce.matches || reacting()) return;
    pet.classList.add('is-blink');
    clearTimeout(blinkOff);
    blinkOff = setTimeout(() => pet.classList.remove('is-blink'), 120);
  }

  let initial = 0;
  function tick() {
    blink();
    initial += 1;
    setTimeout(tick, initial < 3 ? 550 : 1500);
  }
  tick();

  pet.addEventListener('click', () => {
    faces.forEach(name => pet.classList.remove(name));
    pet.classList.add(faces[next]);
    next = (next + 1) % faces.length;
    clearTimeout(faceOff);
    faceOff = setTimeout(() => faces.forEach(name => pet.classList.remove(name)), 1400);
  });
})();

/* ---------- Bloub mascot ---------- */
/* The new pet is the ValdezData Bloub avatar: squircle, matrix, Fiber LEDs.
   index.html loads classic scripts only (the app is usually opened from
   file://, where ES modules are blocked), so the vendored player bundle is
   injected on demand and the prompt pet remains if anything fails. */
(function () {
  const root = document.querySelector('[data-vd-bloub-pet]');
  if (!root) return;
  const canvas = root.querySelector('[data-vd-bloub-canvas]');
  const trigger = root.querySelector('[data-vd-bloub-trigger]');
  if (!canvas || !trigger) return;

  // Brand contract: dark graphite panel with Fiber #08829C LEDs in both themes.
  const BASE_OPTIONS = {
    shape: 'squircle',
    material: 'matrix',
    color: '#08829C',
    theme: 'dark',
    state: 'idle',
    follow: true,
  };
  // Click reactions, in order, mirroring the prompt pet's three faces.
  const GESTURES = ['wink', 'nod', 'tilt'];
  // Rare idle gestures; the top bar is small, so keep them subtle.
  const IDLE_GESTURES = ['peek', 'glance'];
  const IDLE_MIN_MS = 14000;
  const IDLE_MAX_MS = 24000;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 700px)');
  // The classic bundle publishes its exports on the window object.
  const win = /** @type {any} */ (window);

  let avatar = null;
  /** Generation counter cancels an in-flight load after teardown. */
  let generation = 0;
  let clickIndex = 0;
  let idleIndex = 0;
  let idleTimer = 0;
  /** Cached classic-script load so the player is fetched at most once. */
  let loader = null;

  /** Read a positive pixel size from a data attribute with a safe fallback. */
  function readSize(key, fallback) {
    const value = Number(root.dataset[key]);
    return Number.isFinite(value) && value > 0 ? value : fallback;
  }

  const size = readSize('vdBloubSize', 32);
  const compactSize = readSize('vdBloubCompactSize', 28);

  function stopIdleGesture() {
    window.clearTimeout(idleTimer);
    idleTimer = 0;
  }

  /** Schedule the next hero-style idle gesture with a random 14-24 s gap. */
  function scheduleIdleGesture() {
    if (!avatar || idleTimer) return;
    const delay = IDLE_MIN_MS + Math.random() * (IDLE_MAX_MS - IDLE_MIN_MS);
    idleTimer = window.setTimeout(() => {
      idleTimer = 0;
      if (!avatar) return;
      // Hidden tabs skip the gesture but keep the cadence alive.
      if (!document.hidden) {
        avatar.play(IDLE_GESTURES[idleIndex % IDLE_GESTURES.length]);
        idleIndex += 1;
      }
      scheduleIdleGesture();
    }, delay);
  }

  /** Restore the prompt pet and release the WebGL context. */
  function teardown() {
    generation += 1;
    stopIdleGesture();
    root.classList.remove('is-bloub');
    avatar?.destroy();
    avatar = null;
  }

  /** Reveal the canvas only after the first ready frame has drawn. */
  function showBloub() {
    root.classList.add('is-bloub');
    scheduleIdleGesture();
  }

  function onRenderStatus(status) {
    if (status === 'ready') showBloub();
    else if (status === 'error' || status === 'unavailable') teardown();
  }

  function onMaterialError() {
    teardown();
  }

  /** Avatar options for the current viewport; update() replaces all fields. */
  function options() {
    return {
      ...BASE_OPTIONS,
      size: compact.matches ? compactSize : size,
      onRenderStatus,
      onMaterialError,
    };
  }

  /** Load the vendored classic bundle once; failures leave the prompt pet. */
  function loadPlayer() {
    if (win.Bloub && typeof win.Bloub.mountAvatar === 'function') {
      return Promise.resolve(win.Bloub);
    }
    if (!loader) {
      loader = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'js/bloub-player.js';
        script.async = true;
        script.onload = () => {
          if (win.Bloub && typeof win.Bloub.mountAvatar === 'function') {
            resolve(win.Bloub);
          } else {
            reject(new Error('Bloub player missing'));
          }
        };
        script.onerror = () => reject(new Error('Bloub player failed to load'));
        document.head.appendChild(script);
      });
      // A later motion-preference change may retry after a failed load.
      loader.catch(() => { loader = null; });
    }
    return loader;
  }

  /** Mount Bloub on the hidden canvas; the prompt pet stays if it cannot. */
  async function mount() {
    if (avatar || reduceMotion.matches) return;
    const mine = ++generation;
    let player;
    try {
      player = await loadPlayer();
    } catch {
      return;
    }
    // A preference change or teardown may have happened while loading.
    if (mine !== generation || avatar || reduceMotion.matches) return;
    try {
      avatar = player.mountAvatar(canvas, options());
    } catch {
      teardown();
    }
  }

  // Each click cycles one gesture; native button activation (Enter/Space)
  // fires the same click event, so no extra keyboard listener is needed.
  trigger.addEventListener('click', () => {
    if (!avatar) return;
    avatar.play(GESTURES[clickIndex % GESTURES.length]);
    clickIndex += 1;
  });

  // Resize the WebGL avatar when crossing the compact breakpoint.
  compact.addEventListener('change', () => {
    if (avatar) avatar.update(options());
  });

  // Honor live reduced-motion changes: tear down or remount immediately.
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) teardown();
    else mount();
  });

  mount();
})();
