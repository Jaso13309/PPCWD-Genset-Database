// Text-to-speech helper: soft female voice + gentle ambient pad music that
// starts with the speech, fades out as it ends, and finishes with a short
// sparkle-chime exclamation. Used by the Jasobeam trademark click.

const FEMALE_HINTS = ['female', 'samantha', 'zira', 'jenny', 'aria', 'karen', 'serena', 'fiona', 'moira', 'tessa', 'susan', 'linda'];

export function pickFemaleVoice(voices) {
  if (!voices || !voices.length) return null;
  const en = voices.filter(v => /^en/i.test(v.lang || ''));
  const pool = en.length ? en : voices;
  for (const hint of FEMALE_HINTS) {
    const v = pool.find(v => (v.name || '').toLowerCase().includes(hint));
    if (v) return v;
  }
  return pool.find(v => /google/i.test(v.name || '')) || pool[0] || voices[0] || null;
}

function startAmbientMusic() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    filter.Q.value = 0.4;
    filter.connect(master);
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.5);
    const notes = [[130.81, 0.5], [196.0, 0.32], [246.94, 0.22], [329.63, 0.16], [392.0, 0.1]];
    const oscs = notes.map(([freq, gain]) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = gain;
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });
    return { ctx, master, oscs };
  } catch (e) { return null; }
}

function stopAmbientMusic(music, exclaim) {
  if (!music) return;
  try {
    const { ctx, master, oscs } = music;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(0.0001, t + 0.55);
    if (exclaim) {
      const dest = ctx.createGain();
      dest.gain.value = 0.14;
      dest.connect(ctx.destination);
      [1046.5, 1318.51, 1567.98, 2093.0].forEach((freq, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = freq;
        const g = ctx.createGain();
        const s = t + 0.08 + i * 0.08;
        g.gain.setValueAtTime(0.0001, s);
        g.gain.exponentialRampToValueAtTime(0.9, s + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, s + 0.55);
        o.connect(g);
        g.connect(dest);
        o.start(s);
        o.stop(s + 0.65);
      });
    }
    oscs.forEach(o => { try { o.stop(t + 0.8); } catch (e) { /* already stopped */ } });
    setTimeout(() => { try { ctx.close(); } catch (e) { /* ignore */ } }, 900);
  } catch (e) { /* ignore */ }
}

export function speakAnnouncement(text, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const synth = window.speechSynthesis;
  try { synth.cancel(); } catch (e) { /* ignore */ }
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.87; // ~5% slower than 0.92 for a softer delivery
  utter.pitch = 1.05;
  utter.volume = 1;
  const applyVoice = () => {
    const v = pickFemaleVoice(synth.getVoices());
    if (v) { utter.voice = v; utter.lang = v.lang; }
  };
  applyVoice();
  let done = false;
  const music = startAmbientMusic();
  const finish = () => {
    if (done) return;
    done = true;
    stopAmbientMusic(music, true);
    if (onEnd) onEnd();
  };
  utter.onend = finish;
  utter.onerror = finish;
  synth.speak(utter);
  if (!utter.voice && synth.onvoiceschanged !== undefined) {
    const prev = synth.onvoiceschanged;
    synth.onvoiceschanged = (e) => { applyVoice(); if (prev) prev(e); };
    setTimeout(() => { synth.onvoiceschanged = prev; }, 3000);
  }
  return true;
}
