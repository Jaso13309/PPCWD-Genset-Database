// Text-to-speech helper (Phase 3b): picks a female English voice when available
// and speaks at a soft, measured pace. Used by the Jasobeam trademark click.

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

export function speakAnnouncement(text, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const synth = window.speechSynthesis;
  try { synth.cancel(); } catch (e) { /* ignore */ }
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.92;
  utter.pitch = 1.05;
  utter.volume = 1;
  const applyVoice = () => {
    const v = pickFemaleVoice(synth.getVoices());
    if (v) { utter.voice = v; utter.lang = v.lang; }
  };
  applyVoice();
  let done = false;
  const finish = () => { if (!done) { done = true; if (onEnd) onEnd(); } };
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
