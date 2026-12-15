let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playChime(type: 'correct' | 'wrong' | 'flip' | 'complete', enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const playTone = (freq: number, start: number, duration: number, gainVal = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'wrong' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration);
    };

    if (type === 'flip') {
      playTone(520, now, 0.09, 0.04);
    } else if (type === 'correct') {
      playTone(587.33, now, 0.14, 0.07);
      playTone(880, now + 0.08, 0.22, 0.08);
    } else if (type === 'wrong') {
      playTone(311.13, now, 0.14, 0.06);
      playTone(261.63, now + 0.1, 0.2, 0.06);
    } else if (type === 'complete') {
      playTone(523.25, now, 0.15, 0.07);
      playTone(659.25, now + 0.1, 0.15, 0.07);
      playTone(783.99, now + 0.2, 0.18, 0.08);
      playTone(1046.5, now + 0.32, 0.35, 0.08);
    }
  } catch {
    // Ignore Web Audio errors on restricted devices
  }
}

export function speakJapanese(
  text: string,
  options?: { rate?: number; onStart?: () => void; onEnd?: () => void }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ja-JP';
  utter.rate = options?.rate ?? 0.9;
  utter.pitch = 1.05;

  const voices = synth.getVoices();
  const jaVoice =
    voices.find((v) => v.lang.startsWith('ja') && v.localService) ||
    voices.find((v) => v.lang.startsWith('ja'));
  if (jaVoice) {
    utter.voice = jaVoice;
  }

  utter.onstart = () => options?.onStart?.();
  utter.onend = () => options?.onEnd?.();
  utter.onerror = () => options?.onEnd?.();

  try {
    synth.speak(utter);
  } catch {
    options?.onEnd?.();
  }
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function listenJapaneseSpeech(callbacks: {
  onTranscript: (transcript: string) => void;
  onError: (reason: string) => void;
  onEnd: () => void;
}): () => void {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    callbacks.onError('Распознавание речи не поддерживается в этом браузере.');
    callbacks.onEnd();
    return () => {};
  }

  const recognition = new Ctor();
  recognition.lang = 'ja-JP';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  recognition.onresult = (event) => {
    const firstResult = event.results[0];
    const transcript = firstResult?.[0]?.transcript?.trim() ?? '';
    callbacks.onTranscript(transcript);
  };

  recognition.onerror = (event) => {
    if (event.error === 'not-allowed') {
      callbacks.onError('Нет доступа к микрофону. Вы можете проверять произношение с помощью кнопки прослушивания.');
    } else if (event.error === 'no-speech') {
      callbacks.onError('Речь не обнаружена. Попробуйте говорить чуть громче и чётче.');
    } else {
      callbacks.onError('Не удалось распознать речь. Попробуйте ещё раз или отметьте ответ вручную.');
    }
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  try {
    recognition.start();
  } catch {
    callbacks.onError('Не удалось запустить микрофон.');
    callbacks.onEnd();
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // Ignore
    }
  };
}

export function matchesJapaneseKeywords(transcript: string, keywords: string[]): boolean {
  const normalized = transcript.toLowerCase().replace(/[\s。、,.!?！？\-]/g, '');
  if (!normalized) return false;
  return keywords.some((kw) => normalized.includes(kw.toLowerCase().replace(/[\s\-]/g, '')));
}

export function normalizeSentence(str: string): string {
  return str
    .toLowerCase()
    .replace(/[\s。、,.!?！？\-・「」]/g, '')
    .trim();
}

export function matchesWrittenSentence(
  input: string,
  targetKana: string,
  targetKanji: string,
  targetRomaji: string
): boolean {
  const clean = normalizeSentence(input);
  if (!clean) return false;
  return (
    clean === normalizeSentence(targetKana) ||
    clean === normalizeSentence(targetKanji) ||
    clean === normalizeSentence(targetRomaji)
  );
}
