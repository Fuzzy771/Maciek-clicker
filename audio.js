// Syntezator dźwięków Web Audio API + Polski lektor TTS dla Maćka
window.GameAudio = (function () {
  let ctx = null;
  let soundEnabled = true;
  let voiceEnabled = true;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, endFreq, duration, type = 'triangle', gainVal = 0.14) {
    if (!soundEnabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    setSound(val) {
      soundEnabled = val;
    },
    setVoice(val) {
      voiceEnabled = val;
      if (!val && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    },
    isSoundEnabled() {
      return soundEnabled;
    },
    isVoiceEnabled() {
      return voiceEnabled;
    },

    click(isCrit = false) {
      if (isCrit) {
        playTone(480, 1180, 0.14, 'sawtooth', 0.16);
        setTimeout(() => playTone(760, 1480, 0.16, 'triangle', 0.14), 45);
      } else {
        playTone(230, 520, 0.08, 'triangle', 0.13);
        playTone(110, 80, 0.07, 'sine', 0.1);
      }
    },

    buy() {
      playTone(440, 660, 0.09, 'triangle', 0.13);
      setTimeout(() => playTone(660, 880, 0.11, 'sine', 0.13), 70);
    },

    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => playTone(n, n * 1.02, 0.18, 'triangle', 0.14), idx * 85);
      });
    },

    driftStart() {
      playTone(150, 720, 0.35, 'sawtooth', 0.15);
      setTimeout(() => playTone(320, 980, 0.32, 'square', 0.1), 120);
    },

    golden() {
      [784, 988, 1175, 1568].forEach((n, i) => {
        setTimeout(() => playTone(n, n, 0.15, 'sine', 0.15), i * 60);
      });
    },

    speak(text) {
      if (!voiceEnabled || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'pl-PL';
        utter.pitch = 1.05;
        utter.rate = 1.08;
        const voices = window.speechSynthesis.getVoices();
        const plVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('pl'));
        if (plVoice) utter.voice = plVoice;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        // Ignoruj błędy TTS w środowiskach bez syntezatora
      }
    }
  };
})();
