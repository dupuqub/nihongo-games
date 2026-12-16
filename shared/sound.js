// Sound shared by every game: the phone's Japanese voice + small effects.
// No audio files: the voice is the browser's speech (Web Speech API) and the
// effects are short tones made with Web Audio.
// Turn everything on/off with Sound.setOn(bool); it's remembered on this device.

window.Sound = (() => {
  const KEY = 'nihongo-sound';
  const VOL_KEY = 'nihongo-volume';
  let on = true, volume = 0.8; // volume 0..1
  try { on = localStorage.getItem(KEY) !== 'off'; } catch {}
  try { const v = parseFloat(localStorage.getItem(VOL_KEY)); if (v >= 0 && v <= 1) volume = v; } catch {}

  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let voice = null;
  let ctx = null;

  // Prefer a Google Japanese voice (best on Android), else any Japanese one.
  function pickVoice() {
    if (!synth) return;
    const ja = synth.getVoices().filter(v => /^ja/i.test(v.lang));
    voice = ja.find(v => /google/i.test(v.name)) || ja[0] || null;
  }
  if (synth) { pickVoice(); synth.addEventListener?.('voiceschanged', pickVoice); }

  // Phones only allow sound after the person taps something.
  // On the first tap, wake up both the voice and the effects.
  function unlock() {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch {}
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth?.speak(u); } catch {}
    pickVoice();
  }
  addEventListener('pointerdown', unlock, { once: true, capture: true });

  // Say a Japanese word. Resolves when done (or after a safe timeout).
  // onStart is called when the voice actually starts (used to light syllables in time).
  function say(text, { rate = 0.85, pitch = 1.1, onStart } = {}) {
    return new Promise(done => {
      if (!on || volume === 0 || !synth || !text) { onStart?.(); return setTimeout(done, 500); }
      // Chrome on Android drops speech sent right after cancel(), so wait a moment.
      if (synth.speaking || synth.pending) synth.cancel();
      synth.resume();
      const u = new SpeechSynthesisUtterance(text.replace(/[？?！!]/g, ''));
      u.lang = 'ja-JP';
      if (voice) u.voice = voice;
      u.rate = rate; u.pitch = pitch; u.volume = volume;
      const fallback = setTimeout(done, 1200 + text.length * 250);
      u.onend = u.onerror = () => { clearTimeout(fallback); done(); };
      u.onstart = () => onStart?.();
      setTimeout(() => synth.speak(u), 60);
    });
  }

  // Soft, cozy notes: sine tones through a low-pass filter, gentle attack, quiet.
  // Every call varies a little (pitch, loudness, timing) so repeats never sound identical.
  const jitter = (x, amount) => x * (1 + (Math.random() - 0.5) * 2 * amount);
  function notes(freqs, { dur = 0.35, gap = 0.12, vol = 0.05 } = {}) {
    if (!on || volume === 0) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = jitter(1400, 0.15); // takes the edge off
      filter.connect(ctx.destination);
      let t = ctx.currentTime + 0.01;
      freqs.forEach(f => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        o.detune.value = (Math.random() - 0.5) * 24;          // ±12 cents
        const v = jitter(vol, 0.25) * volume, d = jitter(dur, 0.15);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v, t + 0.03);           // soft start, no click
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(filter);
        o.start(t); o.stop(t + d + 0.05);
        t += jitter(gap, 0.2);
      });
    } catch {}
  }

  // Notes from a pentatonic scale, so any random pick sounds pleasant.
  const SCALE = [392, 440, 523, 587, 659, 784]; // G A C D E G
  const pick = () => SCALE[Math.floor(Math.random() * SCALE.length)];
  const fx = {
    tap:   () => notes([pick() * 1.5], { dur: 0.12, vol: 0.02 }),
    // Right: one soft note, sometimes a second just above it.
    right: () => { const a = pick(); notes(Math.random() < 0.5 ? [a] : [a, a * 1.25], { vol: 0.045 }); },
    // Not quite: a low, quiet note. Not a buzzer.
    soft:  () => notes([SCALE[Math.floor(Math.random() * 2)] / 2], { dur: 0.4, vol: 0.035 }),
    done:  () => notes([523, 587, 659, 784].map(f => f * (Math.random() < 0.5 ? 1 : 0.75)), { gap: 0.16, vol: 0.04 }),
    grow:  () => notes(shuffleCopy(SCALE).slice(0, 4).sort((a, b) => a - b), { gap: 0.2, dur: 0.6, vol: 0.04 }),
  };
  function shuffleCopy(a) { return [...a].sort(() => Math.random() - 0.5); }

  // ---------- The little speaker button (put one in each page's header) ----------
  // Quick tap: mute / unmute. Press and hold: a volume slider opens below it.
  const buttons = new Set();
  const icon = () => !on || volume === 0 ? '🔇' : volume < 0.34 ? '🔈' : volume < 0.67 ? '🔉' : '🔊';
  // data-level lets a theme show its own icons: off | low | mid | high.
  const level = () => !on || volume === 0 ? 'off' : volume < 0.34 ? 'low' : volume < 0.67 ? 'mid' : 'high';
  const refresh = () => buttons.forEach(b => { b.textContent = icon(); b.dataset.level = level(); b.setAttribute('aria-pressed', String(on)); });

  const css = document.createElement('style');
  css.textContent = `.snd{width:40px;height:40px;border-radius:50%;border:1px solid #0002;background:#fff9;font-size:18px;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;flex:none}
  .snd-pop{position:fixed;z-index:50;background:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 8px 24px #0004;display:flex;align-items:center;gap:10px}
  .snd-pop input{width:180px;accent-color:#d6382d;height:28px}
  .snd-pop span{font:600 14px system-ui,sans-serif;color:#555;min-width:36px;text-align:right}`;
  document.head.append(css);

  let pop = null;
  function closePop() { pop?.remove(); pop = null; }
  function openPop(btn) {
    closePop();
    const r = btn.getBoundingClientRect();
    pop = document.createElement('div');
    pop.className = 'snd-pop';
    pop.innerHTML = `<input type="range" min="0" max="100" step="5" value="${Math.round(volume * 100)}" aria-label="volume"><span>${Math.round(volume * 100)}%</span>`;
    document.body.append(pop);
    // Under the button, kept on screen.
    const w = pop.offsetWidth;
    pop.style.top = r.bottom + 8 + 'px';
    pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px';
    const input = pop.querySelector('input');
    input.addEventListener('input', () => {
      setVolume(input.value / 100);
      pop.querySelector('span').textContent = input.value + '%';
    });
    input.addEventListener('change', () => fx.tap()); // a tick so you hear the new level
  }
  // Tap anywhere else closes the slider.
  addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && !e.target.closest('.snd')) closePop(); }, true);

  function button() {
    const b = document.createElement('button');
    b.className = 'snd'; b.type = 'button'; b.setAttribute('aria-label', 'sound: tap to mute, hold for volume');
    let timer = 0, held = false;
    b.addEventListener('pointerdown', e => {
      e.preventDefault(); held = false;
      timer = setTimeout(() => { held = true; openPop(b); }, 400);
    });
    const release = () => {
      clearTimeout(timer);
      if (!held) { setOn(!on); if (on) fx.tap(); }
      held = true; // ignore the leave/cancel that may follow
    };
    b.addEventListener('pointerup', release);
    b.addEventListener('pointercancel', () => { clearTimeout(timer); held = true; });
    b.addEventListener('contextmenu', e => e.preventDefault()); // long-press menu on phones
    buttons.add(b); refresh();
    return b;
  }

  function setOn(v) { on = v; try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch {} if (!v) synth?.cancel(); refresh(); }
  function setVolume(v) {
    volume = v; try { localStorage.setItem(VOL_KEY, String(v)); } catch {}
    if (v > 0 && !on) on = true, localStorage.setItem(KEY, 'on');
    refresh();
  }

  return {
    say, fx, button, setOn, setVolume,
    get on() { return on; },
    get volume() { return volume; },
    hasJapaneseVoice: () => (pickVoice(), !!voice),
  };
})();
