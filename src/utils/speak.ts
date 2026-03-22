let svVoice: SpeechSynthesisVoice | null = null;

function getSwedishVoice(): SpeechSynthesisVoice | null {
  if (svVoice) return svVoice;
  const voices = speechSynthesis.getVoices();
  svVoice = voices.find((v) => v.lang.startsWith('sv')) ?? null;
  return svVoice;
}

// Preload voices (they load async in some browsers)
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  speechSynthesis.onvoiceschanged = () => {
    getSwedishVoice();
  };
  getSwedishVoice();
}

export function speak(text: string, rate = 0.85): void {
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'sv-SE';
    utterance.rate = rate;
    utterance.pitch = 1.1;
    const voice = getSwedishVoice();
    if (voice) utterance.voice = voice;
    speechSynthesis.speak(utterance);
  } catch {
    // Speech synthesis not available
  }
}
