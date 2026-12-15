import React, { useState } from 'react';
import { Volume2, RotateCw, Mic, MicOff, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { VocabItem } from '../data/lessonData';
import { VocabVisualBadge } from './CharacterArt';
import {
  speakJapanese,
  playChime,
  isSpeechRecognitionSupported,
  listenJapaneseSpeech,
  matchesJapaneseKeywords,
} from '../utils/speech';

interface FlashcardsSectionProps {
  title: string;
  items: VocabItem[];
  showRomaji: boolean;
  soundEnabled: boolean;
  nextButtonLabel: string;
  onCompleteStage: () => void;
}

export const FlashcardsSection: React.FC<FlashcardsSectionProps> = ({
  title,
  items,
  showRomaji,
  soundEnabled,
  nextButtonLabel,
  onCompleteStage,
}) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [speechFeedback, setSpeechFeedback] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const current = items[index];
  const speechSupported = isSpeechRecognitionSupported();

  const handleFlip = () => {
    playChime('flip', soundEnabled);
    setFlipped((f) => !f);
  };

  const goCard = (dir: -1 | 1) => {
    setFlipped(false);
    setSpeechFeedback(null);
    setIndex((prev) => (prev + dir + items.length) % items.length);
  };

  const handleMarkKnown = () => {
    playChime('correct', soundEnabled);
    if (!masteredIds.includes(current.id)) {
      setMasteredIds((prev) => [...prev, current.id]);
    }
    if (index < items.length - 1) {
      goCard(1);
    }
  };

  const handleSpeakPractice = () => {
    if (isListening) return;
    setSpeechFeedback(null);
    setIsListening(true);

    listenJapaneseSpeech({
      onTranscript: (transcript) => {
        const matched = matchesJapaneseKeywords(transcript, [
          current.kana,
          current.kanji,
          current.romaji,
        ]);
        if (matched) {
          playChime('correct', soundEnabled);
          setSpeechFeedback({
            type: 'success',
            text: `Отлично! Услышано: «${transcript}». Произношение верное.`,
          });
          if (!masteredIds.includes(current.id)) {
            setMasteredIds((prev) => [...prev, current.id]);
          }
        } else {
          playChime('wrong', soundEnabled);
          setSpeechFeedback({
            type: 'info',
            text: `Распознано: «${transcript}». Послушайте образец ещё раз и повторите «${current.romaji}».`,
          });
        }
      },
      onError: (reason) => {
        setSpeechFeedback({ type: 'error', text: reason });
      },
      onEnd: () => {
        setIsListening(false);
      },
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEAF9] pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">{title}</h2>
          <p className="text-sm text-[#5E557A] mt-1">
            Нажмите на карточку, чтобы увидеть перевод, и тренируйте произношение вслух
          </p>
        </div>
        <div className="text-sm font-medium text-[#5E557A]">
          Карточка <span className="tabular-nums font-bold text-[#272042]">{index + 1}</span> /{' '}
          <span className="tabular-nums">{items.length}</span> · Выучено:{' '}
          <span className="tabular-nums font-bold text-[#0F766E]">{masteredIds.length}</span>
        </div>
      </div>

      <div className="max-w-xl mx-auto space-y-5">
        <div
          className="perspective-1000 cursor-pointer"
          onClick={handleFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleFlip();
            }
          }}
          aria-label="Перевернуть карточку"
        >
          <div
            className={`relative w-full min-h-[320px] transition-transform duration-300 transform-style-3d ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#FAF8FD] border border-[#D8CEF0] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4">
              <VocabVisualBadge
                id={current.id}
                category={current.category}
                className={current.category === 'country' ? 'w-20 h-14' : 'w-24 h-32'}
              />
              <div>
                <p className="font-jp text-3xl sm:text-4xl font-bold text-[#272042]">{current.kana}</p>
                {current.kanji !== current.kana && (
                  <p className="font-jp text-base text-[#5E557A] mt-0.5">{current.kanji}</p>
                )}
              </div>
              {showRomaji && (
                <p className="text-sm font-medium text-[#5C4B9E]">{current.romaji}</p>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6E658C]">
                <RotateCw className="w-3.5 h-3.5" />
                Нажмите, чтобы перевернуть
              </span>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[#F3EFFB] border border-[#CBBEEB] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3">
              <p className="text-xs font-semibold text-[#5C4B9E]">Перевод и пример</p>
              <p className="text-3xl font-bold text-[#272042]">{current.ru}</p>
              {current.nationalityKana && (
                <p className="text-sm text-[#4A4266]">
                  Национальность: <span className="font-jp font-semibold">{current.nationalityKana}</span>{' '}
                  {showRomaji && current.nationalityRomaji ? `(${current.nationalityRomaji})` : ''} —{' '}
                  {current.nationalityRu}
                </p>
              )}
              <div className="mt-2 p-3.5 rounded-xl bg-white border border-[#E4DCF4] w-full max-w-md space-y-1">
                <p className="font-jp text-base font-semibold text-[#272042]">{current.exampleKana}</p>
                {showRomaji && <p className="text-xs text-[#5C4B9E]">{current.exampleRomaji}</p>}
                <p className="text-xs text-[#5E557A]">{current.exampleRu}</p>
              </div>
              <p className="text-xs text-[#5E557A] max-w-md">{current.hint}</p>
            </div>
          </div>
        </div>

        {/* Pronunciation controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => speakJapanese(current.kana, { rate: 0.9 })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Послушать</span>
          </button>

          <button
            type="button"
            onClick={() => speakJapanese(current.kana, { rate: 0.6 })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#D8CEF0] hover:bg-[#FAF8FD] text-[#272042] text-sm font-medium transition-colors cursor-pointer"
          >
            <span>Медленно (0.6×)</span>
          </button>

          {speechSupported ? (
            <button
              type="button"
              onClick={handleSpeakPractice}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                isListening
                  ? 'bg-[#D96B93] text-white'
                  : 'bg-[#FCEBF2] hover:bg-[#F9DCE8] text-[#7A284B]'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isListening ? 'Слушаю...' : 'Произнести'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                speakJapanese(current.exampleKana, { rate: 0.85 });
                setSpeechFeedback({
                  type: 'info',
                  text: `Повторите вслух за диктором: «${current.romaji}».`,
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FCEBF2] hover:bg-[#F9DCE8] text-[#7A284B] text-sm font-semibold transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Пример в фразе</span>
            </button>
          )}
        </div>

        {speechFeedback && (
          <div
            className={`rounded-xl border p-3.5 text-sm text-center ${
              speechFeedback.type === 'success'
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : speechFeedback.type === 'error'
                  ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
                  : 'bg-[#FAF8FD] border-[#E4DCF4] text-[#4A4266]'
            }`}
          >
            {speechFeedback.text}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFEAF9]">
          <button
            type="button"
            onClick={() => goCard(-1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E4DCF4] bg-white hover:bg-[#FAF8FD] text-sm font-medium text-[#272042] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Назад</span>
          </button>

          <button
            type="button"
            onClick={handleMarkKnown}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[#065F46] text-sm font-semibold cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{masteredIds.includes(current.id) ? 'Запомнил(а)!' : 'Отметить как выученное'}</span>
          </button>

          <button
            type="button"
            onClick={() => goCard(1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E4DCF4] bg-white hover:bg-[#FAF8FD] text-sm font-medium text-[#272042] cursor-pointer"
          >
            <span>Следующая</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onCompleteStage}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          <span>{nextButtonLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
