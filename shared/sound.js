// Sound shared by every game: the phone's Japanese voice + small effects.
// No audio files: the voice is the browser's speech (Web Speech API) and the
// effects are short tones made with Web Audio.
// Turn everything on/off with Sound.setOn(bool); it's remembered on this device.

window.Sound = (() => {
  const KEY = 'nihongo-sound';
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch {}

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
  function say(text, { rate = 0.85, pitch = 1.1 } = {}) {
    return new Promise(done => {
      if (!on || !synth || !text) return setTimeout(done, 500);
      // Chrome on Android drops speech sent right after cancel(), so wait a moment.
      if (synth.speaking || synth.pending) synth.cancel();
      synth.resume();
      const u = new SpeechSynthesisUtterance(text.replace(/[？?！!]/g, ''));
      u.lang = 'ja-JP';
      if (voice) u.voice = voice;
      u.rate = rate; u.pitch = pitch;
      const fallback = setTimeout(done, 1200 + text.length * 250);
      u.onend = u.onerror = () => { clearTimeout(fallback); done(); };
      setTimeout(() => synth.speak(u), 60);
    });
  }

  // A few soft notes, one after another.
  function notes(freqs, { type = 'triangle', dur = 0.18, gap = 0.09, vol = 0.15 } = {}) {
    if (!on) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ctx.currentTime + 0.01;
      freqs.forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + i * gap;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination);
        o.start(t); o.stop(t + dur + 0.05);
      });
    } catch {}
  }

  const fx = {
    tap:   () => notes([880], { dur: 0.07, vol: 0.06 }),
    right: () => notes([784, 1175], { dur: 0.22 }),            // bright two-note "pin-pon"
    soft:  () => notes([392, 330], { dur: 0.22, vol: 0.09, type: 'sine' }), // gentle, not a buzzer
    done:  () => notes([523, 659, 784, 1046], { gap: 0.11, dur: 0.3 }),
    grow:  () => notes([392, 523, 659, 784, 1046, 1318], { gap: 0.13, dur: 0.4, vol: 0.13 }),
  };

  return {
    say, fx,
    get on() { return on; },
    setOn(v) { on = v; try { localStorage.setItem(KEY, v ? 'on' : 'off'); } catch {} if (!v) synth?.cancel(); },
    hasJapaneseVoice: () => (pickVoice(), !!voice),
  };
})();
