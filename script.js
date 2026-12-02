/* ==========================================================================
   PERSONALIZED SURPRISE WEBSITE — SCRIPT
   Pure Vanilla JavaScript · Zero External Dependencies
   ========================================================================== */

/**
 * EASY CUSTOMIZATION CONFIG
 * Edit any text or message below to personalize the website.
 */
const CUSTOMIZE_CONFIG = {
  revealHeadingHTML:
    'Every Dot Holds <span class="text-gradient">Your Smile</span>',

  letterSalutation: "Hey there,",
  letterMessage:
    "I wanted to build a small surprise gift just for you — not an ordinary message that scrolls away, but a little corner of the internet made purely to remind you how special you are.\n\nI only had these 3 photos of you with me, so I wove them right into this little world — because even three frames are more than enough to show how effortlessly you brighten everything around you.\n\nIf you liked this little surprise gift I made for you, it honestly means the world to me. Seeing that genuine smile on your face is the best thing ever.\n\nI always pray to God to keep you smiling, healthy, and surrounded by endless peace and happiness — today and always.",
  letterSignoff: "— Always cheering for your happiness",

  nightQuote:
    '"Some people enter your life quietly and suddenly become the brightest constellation in your sky — turning ordinary evenings into memories worth keeping forever."',

  surpriseTitle: "Pure Grace, Effortless Light",
  surpriseMessage:
    "Just like white — calm, pure, and effortlessly timeless — you carry a spirit as free and graceful as a wild horse, bringing warmth wherever you go. Whether it’s your golden-hour confidence or your quiet, genuine smile, having a friend like you makes every ordinary day feel special."
};

/* ==========================================================================
   WEB AUDIO SYNTHESIZER (SUBTLE SOUND EFFECTS WITH MUTE OPTION)
   ========================================================================== */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(state) {
    this.enabled = state;
    if (state) {
      this.ensureContext();
      this.playWishChime(587.33, 0.08);
    }
  }

  playTone({ freq = 440, type = "sine", duration = 0.12, gainPeak = 0.05, delay = 0 }) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playShimmer() {
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => {
      this.playTone({
        freq: n,
        type: "sine",
        duration: 0.45,
        gainPeak: 0.04,
        delay: idx * 0.08
      });
    });
  }

  playWishChime(baseFreq = 783.99, peak = 0.055) {
    this.playTone({ freq: baseFreq, type: "sine", duration: 0.55, gainPeak: peak });
    this.playTone({ freq: baseFreq * 1.5, type: "sine", duration: 0.65, gainPeak: peak * 0.6, delay: 0.06 });
  }

  playSurpriseChord() {
    const chord = [349.23, 440.0, 523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      this.playTone({
        freq,
        type: "sine",
        duration: 0.9,
        gainPeak: 0.05,
        delay: i * 0.09
      });
    });
  }
}

const soundEngine = new SoundEngine();

/* ==========================================================================
   APPLY CUSTOMIZABLE TEXT TO DOM
   ========================================================================== */
function applyCustomContent() {
  const setHtml = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setHtml("revealHeading", CUSTOMIZE_CONFIG.revealHeadingHTML);
  setText("letterSalutation", CUSTOMIZE_CONFIG.letterSalutation);
  setText("letterSignoff", CUSTOMIZE_CONFIG.letterSignoff);
  setText("nightQuote", CUSTOMIZE_CONFIG.nightQuote);
  setText("whiteSurpriseTitle", CUSTOMIZE_CONFIG.surpriseTitle);
  setText("whiteSurpriseText", CUSTOMIZE_CONFIG.surpriseMessage);
}

/* ==========================================================================
   GLOBAL UI CONTROLS: CURSOR GLOW, SOUND TOGGLE, SCROLL PROGRESS & DOTS
   ========================================================================== */
function initGlobalChrome() {
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
        cursorGlow.classList.add("is-visible");
      },
      { passive: true }
    );
  }

  const soundToggle = document.getElementById("soundToggle");
  const soundIcon = document.getElementById("soundIcon");
  const soundLabel = document.getElementById("soundLabel");

  soundToggle?.addEventListener("click", () => {
    const next = !soundEngine.enabled;
    soundEngine.setEnabled(next);
    soundToggle.setAttribute("aria-pressed", String(next));
    if (soundIcon) soundIcon.textContent = next ? "🔊" : "🔇";
    if (soundLabel) soundLabel.textContent = next ? "Sound On" : "Sound Off";
  });

  const progressBar = document.getElementById("scrollProgressBar");
  const updateScrollProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  const sections = document.querySelectorAll("section[data-section]");
  const dots = document.querySelectorAll(".section-dot");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const name = entry.target.getAttribute("data-section");
          dots.forEach((dot) => {
            dot.classList.toggle("is-active", dot.getAttribute("data-section") === name);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  const animTargets = document.querySelectorAll("[data-animate]");
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.16 }
  );
  animTargets.forEach((el) => animObserver.observe(el));
}

/* ==========================================================================
   SHARED PIXEL SAMPLER (HTTP + FILE:// DATA-URI FALLBACK)
   ========================================================================== */
function sampleImagePixels(imgEl, width, height, fallbackDataUri) {
  return new Promise((resolve) => {
    const sampleFromImage = (sourceImg) => {
      try {
        const off = document.createElement("canvas");
        off.width = width;
        off.height = height;
        const offCtx = off.getContext("2d");

        // Cover-fit drawing so wider frames never stretch or squish facial proportions
        const sw = sourceImg.naturalWidth || sourceImg.width || width;
        const sh = sourceImg.naturalHeight || sourceImg.height || height;
        const srcRatio = sw / sh;
        const dstRatio = width / height;
        let drawW = width;
        let drawH = height;
        let dx = 0;
        let dy = 0;

        if (dstRatio > srcRatio) {
          drawW = width;
          drawH = width / srcRatio;
          dy = -(drawH - height) * 0.22; // keep head & smile framed cleanly
        } else if (dstRatio < srcRatio) {
          drawH = height;
          drawW = height * srcRatio;
          dx = -(drawW - width) * 0.5;
        }

        offCtx.drawImage(sourceImg, dx, dy, drawW, drawH);
        const data = offCtx.getImageData(0, 0, width, height).data;
        resolve(data);
        return true;
      } catch {
        return false;
      }
    };

    const tryFallbackDataUri = () => {
      if (typeof fallbackDataUri === "string") {
        const fallbackImg = new Image();
        fallbackImg.onload = () => {
          if (!sampleFromImage(fallbackImg)) resolve(null);
        };
        fallbackImg.onerror = () => resolve(null);
        fallbackImg.src = fallbackDataUri;
      } else {
        resolve(null);
      }
    };

    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      if (!sampleFromImage(imgEl)) {
        tryFallbackDataUri();
      }
    } else if (imgEl) {
      imgEl.addEventListener(
        "load",
        () => {
          if (!sampleFromImage(imgEl)) {
            tryFallbackDataUri();
          }
        },
        { once: true }
      );
      imgEl.addEventListener("error", tryFallbackDataUri, { once: true });
    } else {
      tryFallbackDataUri();
    }
  });
}

/* ==========================================================================
   SECTION 1: FULL-SCREEN GSAP 3D DOT-SPHERE -> HORSE -> FRIEND PORTRAIT MORPH
   1) Full-screen rotating 3D sphere of dots ("gol dot").
   2) Smoothly morphs in full-screen 3D into ONLY the White Horse dot sculpture.
   3) Smoothly morphs & settles into the Friend's Portrait card.
   ========================================================================== */
class DotPortraitEngine {
  constructor() {
    this.frame = document.getElementById("portraitFrame");
    this.card = document.getElementById("portraitCard");
    this.img = document.getElementById("portraitImg");
    this.canvas = document.getElementById("pixelRevealCanvas");
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
    this.introCanvas = document.getElementById("fullScreenIntroCanvas");
    this.introCtx = this.introCanvas ? this.introCanvas.getContext("2d") : null;

    this.dots = [];
    this.step = 4;
    this.width = 0;
    this.height = 0;
    this.pW = 0;
    this.animating = false;
    this.rafId = null;
    this.rippleRaf = null;
    this.timeline = null;
    this.pointer = { x: -999, y: -999, nx: 0, ny: 0, active: false };
    this.smoothPointer = { x: -999, y: -999, nx: 0, ny: 0 };

    this.setupTilt();
    this.setupPointerRipple();
    this.setupControls();
  }

  setupTilt() {
    // Full-screen canvas uses interactive pointer ripple across all dots
  }

  setupPointerRipple() {
    if (!this.canvas) return;

    const tickSmooth = () => {
      this.rippleRaf = null;
      if (this.animating || this.dots.length === 0) return;

      const targetX = this.pointer.active ? this.pointer.x : this.width * 0.5;
      const targetY = this.pointer.active ? this.pointer.y : this.height * 0.5;
      const targetNx = this.pointer.active ? this.pointer.nx : 0;
      const targetNy = this.pointer.active ? this.pointer.ny : 0;

      if (this.smoothPointer.x < -500) {
        this.smoothPointer.x = targetX;
        this.smoothPointer.y = targetY;
      }

      // Smooth exponential lerp for silky 60fps eye-gaze & ripple follow
      this.smoothPointer.x += (targetX - this.smoothPointer.x) * 0.14;
      this.smoothPointer.y += (targetY - this.smoothPointer.y) * 0.14;
      this.smoothPointer.nx += (targetNx - this.smoothPointer.nx) * 0.12;
      this.smoothPointer.ny += (targetNy - this.smoothPointer.ny) * 0.12;

      this.drawStaticMatrix();

      const settled =
        Math.abs(targetX - this.smoothPointer.x) < 0.25 &&
        Math.abs(targetY - this.smoothPointer.y) < 0.25 &&
        Math.abs(targetNx - this.smoothPointer.nx) < 0.002 &&
        Math.abs(targetNy - this.smoothPointer.ny) < 0.002;

      if (!settled) {
        this.rippleRaf = requestAnimationFrame(tickSmooth);
      }
    };

    const scheduleSmooth = () => {
      if (this.animating || this.rippleRaf || this.dots.length === 0) return;
      this.rippleRaf = requestAnimationFrame(tickSmooth);
    };

    const updatePointer = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.pointer.x = x;
      this.pointer.y = y;
      this.pointer.nx = Math.max(-1, Math.min(1, (x / (rect.width || 1) - 0.5) * 2));
      this.pointer.ny = Math.max(-1, Math.min(1, (y / (rect.height || 1) - 0.5) * 2));
      this.pointer.active = true;
      scheduleSmooth();
    };

    this.canvas.addEventListener("pointermove", updatePointer, { passive: true });
    this.canvas.addEventListener("pointerdown", updatePointer, { passive: true });
    this.canvas.addEventListener("pointerleave", () => {
      this.pointer.active = false;
      this.pointer.nx = 0;
      this.pointer.ny = 0;
      scheduleSmooth();
    });
  }

  setupControls() {
    document.getElementById("replayPixelsBtn")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      this.startReveal();
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!this.animating) {
          this.loadAndBuild().then(() => this.drawStaticMatrix());
        }
      }, 180);
    });
  }

  async loadAndBuild() {
    if (!this.canvas || !this.ctx || !this.frame) return false;
    const w = this.frame.clientWidth;
    const h = this.frame.clientHeight;
    if (!w || !h) return false;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = w;
    this.height = h;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Portrait region: full-bleed on phones, centered full-height on widescreen desktop
    const isWidescreen = w / h > 0.85;
    const pW = isWidescreen ? Math.min(w, Math.round(h * 0.68)) : w;
    const pH = h;
    const pLeft = Math.round((w - pW) * 0.5);
    this.pW = pW;

    // Exact eye & face coordinates mapped through cover-fit (557x1024 -> pW x pH)
    const srcRatio = 557 / 1024;
    const dstRatio = pW / pH;
    let drawW = pW;
    let drawH = pH;
    let drawDy = 0;
    if (dstRatio > srcRatio) {
      drawH = pW / srcRatio;
      drawDy = -(drawH - pH) * 0.22;
    }
    const eye1X = pLeft + 0.465 * drawW;
    const eye1Y = drawDy + 0.345 * drawH;
    const eye2X = pLeft + 0.585 * drawW;
    const eye2Y = drawDy + 0.335 * drawH;
    const eyeR2 = Math.pow(drawW * 0.042, 2);
    const faceX = pLeft + 0.525 * drawW;
    const faceY = drawDy + 0.36 * drawH;
    const faceR2 = Math.pow(drawW * 0.22, 2);

    // Sample Friend Portrait at pW x pH, and White Horse at its natural 399x501 ratio
    const horseGridW = 140;
    const horseGridH = 176;
    const [friendData, horseData] = await Promise.all([
      sampleImagePixels(this.img, pW, pH, window.__PORTRAIT_DATA_URI__),
      sampleImagePixels(null, horseGridW, horseGridH, window.__HORSE_DATA_URI__)
    ]);
    if (!friendData) return false;

    // Extract ONLY the pure white horse points (no brick wall / background rectangle)
    const horsePoints = [];
    if (horseData) {
      for (let hy = 0; hy < horseGridH; hy += 2) {
        const yRatio = hy / horseGridH;
        if (yRatio < 0.14 || yRatio > 0.89) continue;
        for (let hx = 0; hx < horseGridW; hx += 2) {
          const xRatio = hx / horseGridW;
          if (xRatio < 0.08 || xRatio > 0.88) continue;
          const idx = (hy * horseGridW + hx) * 4;
          const r = horseData[idx];
          const g = horseData[idx + 1];
          const b = horseData[idx + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);

          if (lum > 0.54 && chroma < 46) {
            horsePoints.push({
              nx: xRatio - 0.5,
              ny: yRatio - 0.52,
              nz: (lum - 0.72) * 0.18,
              r: Math.min(255, Math.round(r * 1.06)),
              g: Math.min(255, Math.round(g * 1.05)),
              b: Math.min(255, Math.round(b * 1.04)),
              alpha: Math.min(1, 0.55 + (lum - 0.54) * 1.1)
            });
          }
        }
      }
    }

    // Balanced ~96-column grid (~7,500 active dots total) for locked 60fps speed + crisp face
    const step = Math.max(4.4, pW / 96);
    this.step = step;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const dots = [];

    let rowIdx = 0;
    for (let y = 0; y < h; y += step) {
      let colIdx = 0;
      for (let x = 0; x < w; x += step) {
        const cx = x + step * 0.5;
        const cy = y + step * 0.5;
        const localX = cx - pLeft;
        const inPortrait = localX >= 0 && localX < pW;

        // On widescreen wings outside portrait, keep sparser ambient dots for 60fps speed
        if (!inPortrait && (rowIdx % 2 !== 0 || colIdx % 2 !== 0)) {
          colIdx++;
          continue;
        }

        let fr = 24, fg = 22, fb = 30, fLum = 0.15, fAlpha = 0.22, fRadius = step * 0.22;
        let gazeWeight = 0;

        if (inPortrait) {
          const sx = Math.min(pW - 1, Math.round(localX));
          const sy = Math.min(pH - 1, Math.round(cy));
          const idx = (sy * pW + sx) * 4;

          const rawR = friendData[idx];
          const rawG = friendData[idx + 1];
          const rawB = friendData[idx + 2];
          const rawLum = (0.299 * rawR + 0.587 * rawG + 0.114 * rawB) / 255;
          const chroma = Math.max(rawR, rawG, rawB) - Math.min(rawR, rawG, rawB);
          const warmth = rawR - rawB;

          // Map screen pixel back to normalized source photo coordinates (0..1)
          const uSrc = localX / drawW;
          const vSrc = (cy - drawDy) / drawH;
          const inFaceCore =
            Math.pow((uSrc - 0.53) / 0.15, 2) + Math.pow((vSrc - 0.35) / 0.13, 2) < 1;
          const inHand =
            uSrc > 0.17 && uSrc < 0.36 && vSrc > 0.51 && vSrc < 0.69 && warmth > 12;

          // Detect neutral grey marble wall, top-left marble vein, & dark right wall strip
          const isNeutralWall = !inFaceCore && !inHand && chroma < 28 && warmth < 20 && rawLum > 0.20;
          const isTopLeftWall = !inFaceCore && uSrc < 0.44 && vSrc < 0.30 && rawLum > 0.25;
          const isRightDarkWall = uSrc > 0.71 && vSrc < 0.52 && warmth < 14;
          const isTopEmptyWall = vSrc < 0.19 && chroma < 32;

          if (isNeutralWall || isTopLeftWall || isRightDarkWall || isTopEmptyWall) {
            // Skip half the background wall dots for 60fps speed & clean dark backdrop
            if (rowIdx % 2 !== 0 || colIdx % 2 !== 0) {
              colIdx++;
              continue;
            }
            fr = 32;
            fg = 34;
            fb = 44;
            fAlpha = 0.09;
            fRadius = step * 0.22;
          } else {
            fr = Math.min(255, Math.round(Math.pow(rawR / 255, 0.72) * 255));
            fg = Math.min(255, Math.round(Math.pow(rawG / 255, 0.72) * 255));
            fb = Math.min(255, Math.round(Math.pow(rawB / 255, 0.72) * 255));
            fLum = (0.299 * fr + 0.587 * fg + 0.114 * fb) / 255;
            fRadius = step * (0.34 + 0.16 * fLum);
            fAlpha = 0.75 + 0.25 * fLum;

            // Smooth, gap-free 3D gaze & face micro-parallax
            const dEye1 = (cx - eye1X) * (cx - eye1X) + (cy - eye1Y) * (cy - eye1Y);
            const dEye2 = (cx - eye2X) * (cx - eye2X) + (cy - eye2Y) * (cy - eye2Y);
            if (dEye1 < eyeR2 || dEye2 < eyeR2) {
              gazeWeight = 0.45;
            } else {
              const dFace = (cx - faceX) * (cx - faceX) + (cy - faceY) * (cy - faceY);
              if (dFace < faceR2) {
                gazeWeight = 0.22 * (1 - dFace / faceR2);
              }
            }
          }
        } else {
          // Ambient full-screen warm dot-matrix field extending seamlessly to screen edges
          const distRatio = Math.min(1, Math.abs(cx - w * 0.5) / (w * 0.55));
          const wave = 0.5 + 0.5 * Math.sin(cx * 0.012 + cy * 0.01);
          fr = Math.round(62 + wave * 42);
          fg = Math.round(42 + wave * 28);
          fb = Math.round(48 + wave * 22);
          fAlpha = (0.32 - distRatio * 0.18) * (0.65 + 0.35 * wave);
          fRadius = step * (0.28 + 0.14 * wave);
        }

        dots.push({
          tx: cx,
          ty: cy,
          uFlX: 0,
          uFlY: 0,
          uFlZ: 0,
          flR: 230,
          flG: 24,
          flB: 46,
          hnx: 0,
          hny: 0,
          hnz: 0,
          hr: 250,
          hg: 242,
          hb: 228,
          hAlpha: 0.06,
          fr,
          fg,
          fb,
          fRadius,
          fAlpha,
          fColor: `rgb(${fr}, ${fg}, ${fb})`,
          gazeWeight,
          arcZ: (Math.random() - 0.5) * 240
        });

        colIdx++;
      }
      rowIdx++;
    }

    // Second pass: assign 3D Red Rose + Stem + 2 Leaves & Pure White Horse using exact dot count
    const actualTotal = dots.length;
    for (let i = 0; i < actualTotal; i++) {
      const d = dots[i];
      const t = (i + 0.5) / actualTotal;

      if (t < 0.62) {
        // 1) Upward-Blooming 3D Red Rose Head (top, y from -0.54 to -0.06)
        const rt = t / 0.62;
        const u = goldenAngle * i;
        const v = Math.sqrt(rt);
        const petalWave = 0.65 + 0.35 * Math.sin(3 * u + v * 6.5);
        const rRose = 0.42 * Math.pow(v, 0.75) * petalWave;

        d.uFlX = rRose * Math.cos(u);
        d.uFlZ = rRose * Math.sin(u);
        // Outer petals rise UP (-Y), center bud sits snugly inside cup
        d.uFlY = -0.14 - Math.pow(v, 0.9) * 0.34 - Math.sin(5 * u) * 0.04 * v;

        if (v < 0.24) {
          d.flR = 155; d.flG = 10; d.flB = 28; // deep velvet crimson center
        } else if (v > 0.76) {
          d.flR = 255; d.flG = 42; d.flB = 68; // bright scarlet petal tips
        } else {
          const shade = 0.76 + 0.24 * petalWave;
          d.flR = Math.round(238 * shade);
          d.flG = Math.round(20 * shade);
          d.flB = Math.round(42 * shade);
        }
      } else if (t < 0.78) {
        // 2) Curved Green Stem ("dali") directly below rose head
        const st = (t - 0.62) / 0.16;
        const angle = (i * 2.4) % (Math.PI * 2);
        const stemThick = 0.024 * (1 - st * 0.15);
        const curveX = Math.sin(st * Math.PI) * 0.05;

        d.uFlX = curveX + Math.cos(angle) * stemThick;
        d.uFlY = -0.12 + st * 0.80;
        d.uFlZ = Math.sin(angle) * stemThick;

        const greenShade = 0.8 + 0.2 * Math.cos(angle);
        d.flR = Math.round(42 * greenShade);
        d.flG = Math.round(172 * greenShade);
        d.flB = Math.round(64 * greenShade);
      } else {
        // 3) Two Lush Green Leaves ("2 pan") on left & right of stem
        const ltAll = (t - 0.78) / 0.22;
        const isLeft = ltAll < 0.5;
        const lt = isLeft ? ltAll * 2 : (ltAll - 0.5) * 2;
        const uLeaf = Math.pow(lt, 0.72);
        const side = isLeft ? -1 : 1;
        const across = ((i % 19) / 18 - 0.5) * 2;
        const leafWidth = Math.sin(uLeaf * Math.PI) * 0.13;

        const attachY = isLeft ? 0.20 : 0.36;
        const attachX = Math.sin(((attachY + 0.12) / 0.80) * Math.PI) * 0.05;

        d.uFlX = attachX + side * (uLeaf * 0.34) + across * 0.02;
        d.uFlY = attachY - uLeaf * 0.12 + across * leafWidth + Math.pow(uLeaf, 2) * 0.08;
        d.uFlZ = side * 0.04 + across * 0.04 + Math.sin(uLeaf * Math.PI) * 0.05;

        const vein = 1 - Math.min(1, Math.abs(across) * 1.1);
        d.flR = Math.round(44 + vein * 38);
        d.flG = Math.round(176 + vein * 48);
        d.flB = Math.round(62 + vein * 30);
      }

      // Assign pure white horse point (or faint ambient stardust)
      if (horsePoints.length > 0 && i % 4 !== 0) {
        const hp = horsePoints[(i * 7) % horsePoints.length];
        d.hnx = hp.nx;
        d.hny = hp.ny;
        d.hnz = hp.nz;
        d.hr = hp.r;
        d.hg = hp.g;
        d.hb = hp.b;
        d.hAlpha = hp.alpha;
      } else {
        d.hnx = (Math.random() - 0.5) * 1.5;
        d.hny = (Math.random() - 0.5) * 1.3;
        d.hnz = (Math.random() - 0.5) * 0.6;
        d.hAlpha = 0.08;
      }
    }

    this.dots = dots;
    return true;
  }

  renderFullScreen3D(state, vw, vh, frameRect) {
    if (!this.introCtx) return;
    const ctx = this.introCtx;
    const cx = vw * 0.5;
    const cy = vh * 0.5;
    const fov = Math.max(580, Math.min(vw, vh) * 0.95);

    // Rich dark backdrop during full-screen intro so dots glow cleanly
    ctx.clearRect(0, 0, vw, vh);
    ctx.fillStyle = `rgba(7, 9, 16, ${state.bgAlpha})`;
    ctx.fillRect(0, 0, vw, vh);

    const flowerR = Math.min(vw, vh) * 0.42;
    const horseScale = Math.min(vw * 0.82, vh * 0.72);
    const horseW = horseScale * (399 / 501);
    const horseH = horseScale;

    const cosY = Math.cos(state.rotY);
    const sinY = Math.sin(state.rotY);
    const cosX = Math.cos(state.rotX);
    const sinX = Math.sin(state.rotX);

    const horseMix = state.horseMix;
    const friendMix = state.friendMix;
    const arcLift = Math.sin(friendMix * Math.PI); // smooth 3D depth arc during transition

    for (const d of this.dots) {
      // 1) Rotating 3D Red Flower in full screen
      const sx0 = d.uFlX * flowerR;
      const sy0 = d.uFlY * flowerR;
      const sz0 = d.uFlZ * flowerR;

      const srx = sx0 * cosY - sz0 * sinY;
      const srz1 = sx0 * sinY + sz0 * cosY;
      const sry = sy0 * cosX - srz1 * sinX;
      const srz = sy0 * sinX + srz1 * cosX;

      const flowerX = cx + srx;
      const flowerY = cy + sry;
      const flowerZ = srz;

      // 2) Pure White Horse floating in 3D space (gentle 3D rotation)
      const hx0 = d.hnx * horseW;
      const hy0 = d.hny * horseH;
      const hz0 = d.hnz * horseW;
      const hCos = Math.cos(state.horseRotY);
      const hSin = Math.sin(state.horseRotY);
      const horseX = cx + (hx0 * hCos - hz0 * hSin);
      const horseY = cy + hy0;
      const horseZ = hx0 * hSin + hz0 * hCos;

      // 3) Target position inside the actual Portrait Frame on screen
      const targetX = frameRect.left + d.tx;
      const targetY = frameRect.top + d.ty;

      // Smooth interpolation: 3D Red Flower -> Horse -> Friend Portrait
      const midX = flowerX + (horseX - flowerX) * horseMix;
      const midY = flowerY + (horseY - flowerY) * horseMix;
      const midZ = flowerZ + (horseZ - flowerZ) * horseMix;

      const x = midX + (targetX - midX) * friendMix;
      const y = midY + (targetY - midY) * friendMix;
      const z = midZ * (1 - friendMix) + d.arcZ * arcLift;

      const denom = Math.max(140, fov + z);
      const scale = fov / denom;
      const px = cx + (x - cx) * scale;
      const py = cy + (y - cy) * scale;

      if (px < -12 || px > vw + 12 || py < -12 || py > vh + 12) continue;

      // Smooth color transition: Proper Red Flower -> Pure White Horse -> Friend Portrait
      const hR = d.flR + (d.hr - d.flR) * horseMix;
      const hG = d.flG + (d.hg - d.flG) * horseMix;
      const hB = d.flB + (d.hb - d.flB) * horseMix;

      const r = Math.round(hR + (d.fr - hR) * friendMix);
      const g = Math.round(hG + (d.fg - hG) * friendMix);
      const b = Math.round(hB + (d.fb - hB) * friendMix);

      const spAlpha = Math.min(1, Math.max(0.22, 0.72 - z / 460));
      const hAlpha = spAlpha + (d.hAlpha - spAlpha) * horseMix;
      const alpha = hAlpha + (d.fAlpha - hAlpha) * friendMix;

      const spRad = this.step * 0.36;
      const hRad = spRad + (this.step * 0.42 - spRad) * horseMix;
      const rad = (hRad + (d.fRadius - hRad) * friendMix) * Math.min(1.55, Math.max(0.45, scale));

      ctx.globalAlpha = alpha;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  drawStaticMatrix() {
    if (!this.ctx || !this.width || !this.height) return;
    const ctx = this.ctx;

    ctx.fillStyle = "#070910";
    ctx.fillRect(0, 0, this.width, this.height);

    const px = this.smoothPointer.x;
    const py = this.smoothPointer.y;
    const nx = this.smoothPointer.nx;
    const ny = this.smoothPointer.ny;
    const hasPointer = this.pointer.active || Math.abs(nx) > 0.01 || Math.abs(ny) > 0.01;
    const rippleRadius = 74;
    const rippleR2 = rippleRadius * rippleRadius;
    const gazeShiftX = nx * Math.max(2.5, this.pW * 0.005);
    const gazeShiftY = ny * Math.max(2.0, this.pW * 0.004);

    for (const d of this.dots) {
      let scale = 1;
      let alpha = d.fAlpha;
      let ox = d.tx + d.gazeWeight * gazeShiftX;
      let oy = d.ty + d.gazeWeight * gazeShiftY;

      if (hasPointer) {
        const dx = ox - px;
        const dy = oy - py;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < rippleR2 && dist2 > 0.01) {
          const dist = Math.sqrt(dist2);
          const factor = 1 - dist / rippleRadius;
          scale = 1 + factor * 0.42;
          alpha = Math.min(1, alpha + factor * 0.25);
          ox += (dx / dist) * factor * 2.5;
          oy += (dy / dist) * factor * 2.5;
        }
      }

      ctx.globalAlpha = alpha;
      ctx.fillStyle = d.fColor;
      ctx.beginPath();
      ctx.arc(ox, oy, d.fRadius * scale, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  async startReveal() {
    if (this.timeline) {
      this.timeline.kill();
      this.timeline = null;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const ok = await this.loadAndBuild();
    if (!ok) return;

    // Pre-draw static portrait on the frame canvas underneath so handoff is seamless
    this.drawStaticMatrix();

    if (!this.introCanvas || !this.introCtx) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = 1; // 1x DPR on full-screen 3D intro canvas for locked 60fps speed
    this.introCanvas.width = vw * dpr;
    this.introCanvas.height = vh * dpr;
    this.introCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.introCanvas.classList.remove("is-fading");
    this.introCanvas.hidden = false;

    this.animating = true;
    soundEngine.playShimmer();

    const state = {
      rotY: -0.35,
      rotX: -0.22,
      horseMix: 0,
      horseRotY: -0.20,
      friendMix: 0,
      bgAlpha: 0.96
    };

    const renderFrame = () => {
      const rect = this.frame.getBoundingClientRect();
      this.renderFullScreen3D(state, vw, vh, rect);
    };

    const finishIntro = () => {
      this.animating = false;
      this.timeline = null;
      this.introCanvas.classList.add("is-fading");
      setTimeout(() => {
        if (!this.animating) this.introCanvas.hidden = true;
      }, 480);
    };

    if (typeof window.gsap !== "undefined") {
      const gsap = window.gsap;
      const tl = gsap.timeline({
        onUpdate: renderFrame,
        onComplete: finishIntro
      });

      this.timeline = tl;

      // Stage 1 (0s - 1.35s): Fast & Smooth Full-Screen 3D Red Rose + Stem + 2 Leaves
      tl.to(state, {
        rotY: 0.38,
        rotX: -0.06,
        duration: 1.35,
        ease: "sine.inOut"
      }, 0);

      // Stage 2 (1.05s - 2.25s): Smooth 3D Morph -> Pure White Horse Dot Sculpture
      tl.to(state, {
        horseMix: 1,
        duration: 1.2,
        ease: "power2.inOut"
      }, 1.05);

      // Gentle 3D float on the Horse
      tl.to(state, {
        horseRotY: 0.16,
        duration: 1.35,
        ease: "sine.inOut"
      }, 1.75);

      // Stage 3 (3.0s - 4.25s): Smooth 3D Morph -> Friend's Portrait Frame
      tl.add(() => soundEngine.playWishChime(659.25, 0.045), 3.0);

      tl.to(state, {
        friendMix: 1,
        duration: 1.25,
        ease: "power3.inOut"
      }, 3.0);

      tl.to(state, {
        bgAlpha: 0,
        duration: 0.65,
        ease: "power2.out"
      }, 3.6);

      return;
    }

    // Offline fallback
    const startTime = performance.now();
    const totalMs = 5200;
    const animateFallback = (now) => {
      const t = Math.min(1, (now - startTime) / totalMs);
      state.rotY = t * Math.PI * 1.2;
      state.horseMix = Math.min(1, Math.max(0, (t - 0.22) / 0.28));
      state.horseRotY = -0.2 + Math.min(1, Math.max(0, (t - 0.4) / 0.35)) * 0.35;
      state.friendMix = Math.min(1, Math.max(0, (t - 0.68) / 0.32));
      state.bgAlpha = Math.max(0, 1 - Math.max(0, (t - 0.82) / 0.18));
      renderFrame();

      if (t < 1) {
        this.rafId = requestAnimationFrame(animateFallback);
      } else {
        this.rafId = null;
        finishIntro();
      }
    };
    this.rafId = requestAnimationFrame(animateFallback);
  }
}

/* ==========================================================================
   SECTION 2: SPECIAL MESSAGE (TYPEWRITER + WARM EMBERS)
   ========================================================================== */
function initEmberBackground() {
  const canvas = document.getElementById("emberCanvas");
  const section = document.getElementById("message");
  if (!canvas || !section) return;

  const ctx = canvas.getContext("2d");
  let embers = [];
  let isActive = false;
  let rafId = null;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = section.clientWidth * dpr;
    canvas.height = section.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    embers = Array.from({ length: 34 }, () => ({
      x: Math.random() * section.clientWidth,
      y: Math.random() * section.clientHeight,
      r: 1.2 + Math.random() * 2.6,
      vy: 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.3,
      alpha: 0.2 + Math.random() * 0.45,
      gold: Math.random() > 0.45
    }));
  };

  resize();
  window.addEventListener("resize", resize);

  const observer = new IntersectionObserver(
    (entries) => {
      isActive = entries[0].isIntersecting;
      if (isActive && !rafId) loop();
    },
    { threshold: 0.05 }
  );
  observer.observe(section);

  function loop() {
    if (!isActive) {
      rafId = null;
      return;
    }
    const w = section.clientWidth;
    const h = section.clientHeight;
    ctx.clearRect(0, 0, w, h);

    for (const e of embers) {
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = e.gold
        ? `rgba(245, 201, 139, ${e.alpha})`
        : `rgba(224, 112, 96, ${e.alpha})`;
      ctx.fill();

      e.y -= e.vy;
      e.x += e.vx;
      if (e.y < -10) {
        e.y = h + 10;
        e.x = Math.random() * w;
      }
    }
    rafId = requestAnimationFrame(loop);
  }
}

function initLetterTyper() {
  initEmberBackground();

  const section = document.getElementById("message");
  const typedEl = document.getElementById("letterTyped");
  const caretEl = document.getElementById("letterCaret");
  const replayBtn = document.getElementById("replayLetterBtn");
  const text = CUSTOMIZE_CONFIG.letterMessage;

  let timerId = null;
  let hasStarted = false;

  function startTyping() {
    if (!typedEl || !caretEl) return;
    if (timerId) clearTimeout(timerId);

    let index = 0;
    typedEl.textContent = "";
    caretEl.classList.remove("is-done");

    const step = () => {
      if (index < text.length) {
        const ch = text[index];
        typedEl.textContent += ch;
        index += 1;

        const delay = ch === "\n" ? 260 : ch === "." || ch === "," ? 95 : 22;
        timerId = setTimeout(step, delay);
      } else {
        caretEl.classList.add("is-done");
      }
    };

    step();
  }

  if (section) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          hasStarted = true;
          startTyping();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(section);
  }

  replayBtn?.addEventListener("click", () => {
    hasStarted = true;
    startTyping();
  });
}

/* ==========================================================================
   SECTION 3: MAGICAL NIGHT SKY (STARS, SHOOTING STARS, MOON & FIREFLIES)
   ========================================================================== */
function initNightSky() {
  const section = document.getElementById("night-sky");
  const canvas = document.getElementById("nightSkyCanvas");
  const moonScene = document.getElementById("moonScene");
  const firefliesBox = document.getElementById("firefliesContainer");
  const shootingBtn = document.getElementById("shootingStarBtn");
  const wishCountEl = document.getElementById("wishCount");

  if (!section || !canvas) return;
  const ctx = canvas.getContext("2d");

  let stars = [];
  let shootingStars = [];
  let wishBursts = [];
  let wishCount = 0;
  let isActive = false;
  let rafId = null;

  if (firefliesBox) {
    for (let i = 0; i < 24; i++) {
      const f = document.createElement("span");
      f.className = "firefly";
      const size = 4 + Math.random() * 6;
      f.style.width = `${size}px`;
      f.style.height = `${size}px`;
      f.style.left = `${Math.random() * 100}%`;
      f.style.top = `${Math.random() * 100}%`;
      f.style.setProperty("--dur", `${6 + Math.random() * 7}s`);
      f.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
      f.style.setProperty("--dy", `${-30 - Math.random() * 70}px`);
      f.style.animationDelay = `${Math.random() * 5}s`;
      firefliesBox.appendChild(f);
    }
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = section.clientWidth;
    const h = section.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(220, Math.floor((w * h) / 5200));
    const tints = ["#ffffff", "#dceaff", "#fff3d6", "#ffdcb8"];
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.92,
      r: 0.6 + Math.random() * 1.8,
      baseAlpha: 0.35 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.03,
      color: tints[Math.floor(Math.random() * tints.length)]
    }));
  };

  resize();
  window.addEventListener("resize", resize);

  const spawnShootingStar = (originX = null, originY = null) => {
    const w = section.clientWidth;
    const h = section.clientHeight;
    const startX = originX !== null ? originX : Math.random() * w * 0.75;
    const startY = originY !== null ? originY : 20 + Math.random() * h * 0.35;

    shootingStars.push({
      x: startX,
      y: startY,
      vx: 8 + Math.random() * 5,
      vy: 3.5 + Math.random() * 3,
      length: 90 + Math.random() * 65,
      life: 1
    });
  };

  const spawnWishBurst = (x, y) => {
    for (let i = 0; i < 14; i++) {
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      const spd = 1 + Math.random() * 2.5;
      wishBursts.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 1.4 + Math.random() * 1.8,
        life: 1
      });
    }
  };

  section.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    wishCount += 1;
    if (wishCountEl) wishCountEl.textContent = String(wishCount);
    spawnShootingStar(Math.max(20, x - 90), Math.max(20, y - 40));
    spawnWishBurst(x, y);
    soundEngine.playWishChime();
  });

  shootingBtn?.addEventListener("click", () => {
    wishCount += 1;
    if (wishCountEl) wishCountEl.textContent = String(wishCount);
    spawnShootingStar();
    soundEngine.playWishChime();
  });

  section.addEventListener(
    "pointermove",
    (e) => {
      if (!moonScene) return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      moonScene.style.transform = `translate(${nx * -18}px, ${ny * -14}px)`;
    },
    { passive: true }
  );

  setInterval(() => {
    if (isActive) spawnShootingStar();
  }, 4500);

  const observer = new IntersectionObserver(
    (entries) => {
      isActive = entries[0].isIntersecting;
      if (isActive && !rafId) loop();
    },
    { threshold: 0.05 }
  );
  observer.observe(section);

  function loop() {
    if (!isActive) {
      rafId = null;
      return;
    }

    const w = section.clientWidth;
    const h = section.clientHeight;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      s.phase += s.speed;
      const alpha = Math.max(0.12, s.baseAlpha + Math.sin(s.phase) * 0.32);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      const tailX = st.x - st.vx * (st.length / 10);
      const tailY = st.y - st.vy * (st.length / 10);

      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 248, 224, ${st.life})`);
      grad.addColorStop(1, "rgba(142, 197, 252, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.018;

      if (st.life <= 0 || st.x > w + 120 || st.y > h + 120) {
        shootingStars.splice(i, 1);
      }
    }

    for (let i = wishBursts.length - 1; i >= 0; i--) {
      const b = wishBursts[i];
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.fillStyle = "#f5c98b";
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();

      b.x += b.vx;
      b.y += b.vy;
      b.life -= 0.025;
      if (b.life <= 0) wishBursts.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    rafId = requestAnimationFrame(loop);
  }
}

/* ==========================================================================
   SECTION 4: FINAL SURPRISE + STARLIGHT CELEBRATION BURST
   ========================================================================== */
class CelebrationEngine {
  constructor() {
    this.canvas = document.getElementById("celebrationCanvas");
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
    this.particles = [];
    this.rafId = null;

    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  burst(count = 85) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.55;
    const palette = ["#f5c98b", "#e07060", "#f09585", "#fff3e2", "#8ec5fc"];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 8.5;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 2.5 + Math.random() * 4.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.01 + Math.random() * 0.012
      });
    }

    if (!this.rafId) this.loop();
  }

  loop() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.vx *= 0.99;
      p.life -= p.decay;

      if (p.life <= 0) this.particles.splice(i, 1);
    }

    this.ctx.globalAlpha = 1;

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this.loop());
    } else {
      this.rafId = null;
    }
  }
}

/* ==========================================================================
   PREMIUM 3D FLOATING ORB BACKGROUND (REPLACES HORSE DOT BG)
   Luxurious animated orbs + golden sparkles with mouse-driven parallax.
   ========================================================================== */
class PremiumBgEngine {
  constructor() {
    this.canvas = document.getElementById("horseDotBgCanvas");
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
    this.orbs = [];
    this.sparkles = [];
    this.rafId = null;
    this.running = false;
    this.startTime = 0;
    this.pointer = { x: 0.5, y: 0.5 };

    window.addEventListener("resize", () => {
      if (this.running) this.resize();
    });
  }

  resize() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  buildElements() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Rich 3D depth bokeh orbs (rose-quartz, champagne gold, pearl, soft lavender)
    const orbPalette = [
      { r: 235, g: 148, b: 128, a: 0.24 },  // warm rose-coral
      { r: 245, g: 196, b: 125, a: 0.22 },  // golden-hour champagne
      { r: 204, g: 175, b: 232, a: 0.20 },  // soft lavender mist
      { r: 255, g: 248, b: 238, a: 0.32 },  // luminous pearl
      { r: 224, g: 158, b: 178, a: 0.20 },  // dusty rose-quartz
    ];

    this.orbs = [];
    for (let i = 0; i < 16; i++) {
      const pal = orbPalette[i % orbPalette.length];
      this.orbs.push({
        x: Math.random() * vw,
        y: Math.random() * vh,
        baseR: 90 + Math.random() * 190,
        color: pal,
        speed: 0.18 + Math.random() * 0.32,
        angle: Math.random() * Math.PI * 2,
        drift: 36 + Math.random() * 68,
        phase: Math.random() * Math.PI * 2,
        depth: 0.25 + Math.random() * 0.85  // stronger 3D parallax layer
      });
    }

    // Crisp 4-point starlight & golden dust particles
    this.sparkles = [];
    const sparkCount = Math.min(110, Math.floor((vw * vh) / 11500));
    for (let i = 0; i < sparkCount; i++) {
      this.sparkles.push({
        x: Math.random() * vw,
        y: Math.random() * vh,
        r: 1.1 + Math.random() * 2.6,
        alpha: 0.28 + Math.random() * 0.62,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.015 + Math.random() * 0.028,
        depth: 0.2 + Math.random() * 0.9,
        gold: Math.random() > 0.38,
        star: Math.random() > 0.72
      });
    }
  }

  start() {
    this.running = true;
    this.resize();
    this.buildElements();
    this.startTime = performance.now();

    const onMove = (e) => {
      this.pointer.x = e.clientX / window.innerWidth;
      this.pointer.y = e.clientY / window.innerHeight;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    this._cleanup = () => document.removeEventListener("pointermove", onMove);

    if (!this.rafId) this.loop();
  }

  stop() {
    this.running = false;
    if (this._cleanup) this._cleanup();
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  loop() {
    if (!this.running || !this.ctx) {
      this.rafId = null;
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const now = performance.now();
    const t = (now - this.startTime) * 0.001; // seconds
    const ctx = this.ctx;

    // Parallax offsets from pointer
    const px = (this.pointer.x - 0.5) * 2;
    const py = (this.pointer.y - 0.5) * 2;

    ctx.clearRect(0, 0, vw, vh);

    // Draw large glowing orbs with parallax
    for (const orb of this.orbs) {
      const wobbleX = Math.sin(t * orb.speed + orb.phase) * orb.drift;
      const wobbleY = Math.cos(t * orb.speed * 0.7 + orb.phase) * orb.drift * 0.8;
      const parX = px * orb.depth * -28;
      const parY = py * orb.depth * -22;

      const cx = orb.x + wobbleX + parX;
      const cy = orb.y + wobbleY + parY;
      const breathe = 1 + 0.15 * Math.sin(t * 0.6 + orb.phase);
      const radius = orb.baseR * breathe;

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      const c = orb.color;
      grad.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a * 1.4})`);
      grad.addColorStop(0.5, `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a * 0.5})`);
      grad.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw twinkling sparkles & 4-point stars with 3D parallax
    for (const sp of this.sparkles) {
      sp.phase += sp.twinkleSpeed;
      const pulse = 0.45 + 0.55 * Math.sin(sp.phase);
      const alpha = Math.max(0.08, sp.alpha * pulse);
      const parX = px * sp.depth * -24;
      const parY = py * sp.depth * -18;
      const sx = sp.x + parX;
      const sy = sp.y + parY;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = sp.gold ? "#d89b48" : "#ffffff";

      if (sp.star) {
        const len = sp.r * (2.2 + pulse * 1.1);
        ctx.beginPath();
        ctx.moveTo(sx, sy - len);
        ctx.quadraticCurveTo(sx, sy, sx + len, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy + len);
        ctx.quadraticCurveTo(sx, sy, sx - len, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy - len);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(sx, sy, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    this.rafId = requestAnimationFrame(() => this.loop());
  }
}

async function renderWhiteCardDots(canvasEl, imgEl, fallbackUri) {
  if (!canvasEl || !imgEl) return;
  const w = Math.round(imgEl.clientWidth || 240);
  const h = Math.round(imgEl.clientHeight || 460);
  if (!w || !h) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasEl.width = w * dpr;
  canvasEl.height = h * dpr;
  const ctx = canvasEl.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const data = await sampleImagePixels(imgEl, w, h, fallbackUri);
  if (!data) return;

  // Soft warm-charcoal base so dot gaps stay crisp without turning subjects black
  ctx.fillStyle = "#16141a";
  ctx.fillRect(0, 0, w, h);

  // High-density grid for sharp facial & floral dress detail
  const step = Math.max(3.2, w / 86);
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const sx = Math.min(w - 1, Math.round(x + step * 0.5));
      const sy = Math.min(h - 1, Math.round(y + step * 0.5));
      const idx = (sy * w + sx) * 4;

      // Gamma shadow-lift (0.68) so backlit faces & dress details stay bright and clear
      const r = Math.min(255, Math.round(Math.pow(data[idx] / 255, 0.68) * 255));
      const g = Math.min(255, Math.round(Math.pow(data[idx + 1] / 255, 0.68) * 255));
      const b = Math.min(255, Math.round(Math.pow(data[idx + 2] / 255, 0.68) * 255));

      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Keep minimum dot size generous (0.35 * step) so no part of the photo disappears
      const radius = step * (0.35 + 0.13 * lum);

      ctx.globalAlpha = 0.96;
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.beginPath();
      ctx.arc(x + step * 0.5, y + step * 0.5, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function initFinalSurprise() {
  const celebration = new CelebrationEngine();
  const premiumBg = new PremiumBgEngine();

  const revealBtn = document.getElementById("revealSurpriseBtn");
  const overlay = document.getElementById("whiteSurpriseOverlay");
  const closeOverlayBtn = document.getElementById("closeWhiteSurpriseBtn");
  const petalsLayer = document.getElementById("whitePetalsLayer");
  const sparkleBurstBtn = document.getElementById("sparkleBurstBtn");
  const toggleDotsBtn = document.getElementById("toggleWhiteDotsBtn");
  const backToTopBtn = document.getElementById("backToTopBtn");

  const lightbox = document.getElementById("whiteLightbox");
  const lightboxImg = document.getElementById("whiteLightboxImg");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  let whiteDotsActive = true; // Start in dot mode by default
  let cardDotsRendered = false;
  let tiltInitialized = false;

  // Populate soft floating pearl-white petals inside the overlay once
  if (petalsLayer && petalsLayer.childElementCount === 0) {
    for (let i = 0; i < 24; i++) {
      const petal = document.createElement("span");
      petal.className = "white-petal";
      const size = 8 + Math.random() * 16;
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.top = `${Math.random() * 100}%`;
      petal.style.setProperty("--dur", `${7 + Math.random() * 7}s`);
      petal.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
      petal.style.setProperty("--dy", `${-40 - Math.random() * 80}px`);
      petal.style.animationDelay = `${Math.random() * 4}s`;
      petalsLayer.appendChild(petal);
    }
  }

  const ensureCardDots = async (force = false) => {
    if (cardDotsRendered && !force) return;
    cardDotsRendered = true;
    const img2 = document.querySelector(".white-frame__img--p2");
    const img3 = document.querySelector(".white-frame__img--p3");
    const c2 = document.getElementById("whiteDotCanvas2");
    const c3 = document.getElementById("whiteDotCanvas3");
    await Promise.all([
      renderWhiteCardDots(c2, img2, window.__PHOTO2_DATA_URI__),
      renderWhiteCardDots(c3, img3, window.__PHOTO3_DATA_URI__)
    ]);
  };

  let overlayResizeTimer = null;
  window.addEventListener("resize", () => {
    if (!overlay || overlay.hidden || !cardDotsRendered) return;
    clearTimeout(overlayResizeTimer);
    overlayResizeTimer = setTimeout(() => {
      ensureCardDots(true);
    }, 180);
  });

  // 3D mouse-tilt on each white photo frame
  const setupFrameTilt = () => {
    if (tiltInitialized || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    tiltInitialized = true;
    document.querySelectorAll(".white-frame").forEach((frame) => {
      frame.addEventListener("pointermove", (e) => {
        const rect = frame.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        frame.style.transform = `perspective(900px) rotateY(${nx * 16}deg) rotateX(${-ny * 12}deg) scale(1.03)`;
      });
      frame.addEventListener("pointerleave", () => {
        const isLeft = frame.classList.contains("white-frame--left");
        frame.style.transform = isLeft
          ? "rotateY(5deg) rotate(-1.5deg)"
          : "rotateY(-5deg) rotate(1.5deg)";
      });
    });

    // 3D tilt on story card
    const story = overlay?.querySelector(".white-story");
    if (story) {
      story.addEventListener("pointermove", (e) => {
        const rect = story.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        story.style.transform = `perspective(1200px) rotateY(${nx * 10}deg) rotateX(${-ny * 8}deg)`;
      });
      story.addEventListener("pointerleave", () => {
        story.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
      });
    }
  };

  const openSurprise = async () => {
    if (!overlay) return;
    overlay.hidden = false;
    document.body.classList.add("surprise-open");
    premiumBg.start();
    celebration.burst(95);
    soundEngine.playSurpriseChord();
    setupFrameTilt();
    // Render dot canvases for the default dot-mode cards
    await ensureCardDots();
  };

  const closeSurprise = () => {
    if (!overlay) return;
    overlay.hidden = true;
    if (lightbox) lightbox.hidden = true;
    premiumBg.stop();
    document.body.classList.remove("surprise-open");
  };

  revealBtn?.addEventListener("click", openSurprise);
  closeOverlayBtn?.addEventListener("click", closeSurprise);

  toggleDotsBtn?.addEventListener("click", async () => {
    await ensureCardDots();
    whiteDotsActive = !whiteDotsActive;
    document.querySelectorAll(".white-frame__media").forEach((box) => {
      box.classList.toggle("is-dot-mode", whiteDotsActive);
    });
    toggleDotsBtn.classList.toggle("is-active", whiteDotsActive);
    toggleDotsBtn.textContent = whiteDotsActive ? "📷 Original Photo" : "● Dot Style";
    soundEngine.playShimmer();
  });

  sparkleBurstBtn?.addEventListener("click", () => {
    celebration.burst(75);
    soundEngine.playWishChime(659.25);
  });

  backToTopBtn?.addEventListener("click", () => {
    closeSurprise();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Click either frame in the white gallery to expand full-screen
  document.querySelectorAll(".white-frame").forEach((frameEl) => {
    frameEl.addEventListener("click", () => {
      const imgEl = frameEl.querySelector("[data-lightbox-src]");
      if (!imgEl || !lightbox || !lightboxImg) return;
      lightboxImg.src = imgEl.getAttribute("data-lightbox-src") || imgEl.src;
      lightbox.hidden = false;
    });
  });

  const closeLightbox = () => {
    if (lightbox) lightbox.hidden = true;
  };

  closeLightboxBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });
  lightbox?.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (overlay && !overlay.hidden) {
        closeSurprise();
      }
    }
  });
}

/* ==========================================================================
   BOOT APPLICATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyCustomContent();
  initGlobalChrome();

  const portrait = new DotPortraitEngine();
  portrait.startReveal();

  initLetterTyper();
  initNightSky();
  initFinalSurprise();
});
