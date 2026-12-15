import React, { useState } from 'react';
import { Volume2, Mic, MicOff, CheckCircle2, Eye, ArrowRight } from 'lucide-react';
import { SpeakingPrompt, CHARACTERS } from '../data/lessonData';
import { CharacterPortrait, VocabVisualBadge } from './CharacterArt';
import {
  speakJapanese,
  playChime,
  isSpeechRecognitionSupported,
  listenJapaneseSpeech,
  matchesJapaneseKeywords,
  matchesWrittenSentence,
} from '../utils/speech';

interface SpeakingPracticeProps {
  title: string;
  description: string;
  modelFormula: string;
  prompts: SpeakingPrompt[];
  showRomaji: boolean;
  soundEnabled: boolean;
  nextButtonLabel: string;
  onCompleteStage: () => void;
}

export const SpeakingPractice: React.FC<SpeakingPracticeProps> = ({
  title,
  description,
  modelFormula,
  prompts,
  showRomaji,
  soundEnabled,
  nextButtonLabel,
  onCompleteStage,
}) => {
  const [index, setIndex] = useState(0);
  const [writtenInput, setWrittenInput] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);

  const current = prompts[index];
  const character = CHARACTERS[current.characterId];
  const speechSupported = isSpeechRecognitionSupported();

  const markDone = () => {
    if (!completedIds.includes(current.id)) {
      setCompletedIds((prev) => [...prev, current.id]);
    }
  };

  const handleCheckWritten = (e: React.FormEvent) => {
    e.preventDefault();
    if (!writtenInput.trim()) {
      setFeedback({ type: 'info', text: 'Введите фразу по-японски или латиницей (ромадзи).' });
      return;
    }

    const isExactMatch = matchesWrittenSentence(
      writtenInput,
      current.targetKana,
      current.targetKanji,
      current.targetRomaji
    );

    if (isExactMatch) {
      playChime('correct', soundEnabled);
      setRevealed(true);
      markDone();
      speakJapanese(current.targetKana, { rate: 0.88 });
      setFeedback({
        type: 'success',
        text: 'Превосходно! Фраза написана полностью правильно. Теперь произнесите её вслух.',
      });
    } else {
      playChime('wrong', soundEnabled);
      setFeedback({
        type: 'error',
        text: `Проверьте порядок слов по формуле: «${modelFormula}». Не забудьте имя с さん и связку です.`,
      });
    }
  };

  const handleMicCheck = () => {
    if (isListening) return;
    setFeedback(null);
    setIsListening(true);

    listenJapaneseSpeech({
      onTranscript: (transcript) => {
        const ok = matchesJapaneseKeywords(transcript, current.acceptedKeywords);
        if (ok) {
          playChime('correct', soundEnabled);
          setRevealed(true);
          markDone();
          setFeedback({
            type: 'success',
            text: `Отлично! Распознано: «${transcript}».`,
          });
        } else {
          playChime('wrong', soundEnabled);
          setFeedback({
            type: 'info',
            text: `Услышано: «${transcript}». Попробуйте ещё раз или нажмите «Послушать образец».`,
          });
        }
      },
      onError: (reason) => setFeedback({ type: 'error', text: reason }),
      onEnd: () => setIsListening(false),
    });
  };

  const handleSelfConfirm = () => {
    playChime('correct', soundEnabled);
    setRevealed(true);
    markDone();
    setFeedback({
      type: 'success',
      text: 'Задание засчитано! Можете перейти к следующей картинке.',
    });
  };

  const goNextPrompt = () => {
    setIndex((prev) => (prev + 1) % prompts.length);
    setWrittenInput('');
    setRevealed(false);
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEAF9] pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">{title}</h2>
          <p className="text-sm text-[#5E557A] mt-1">{description}</p>
        </div>
        <div className="text-sm font-medium text-[#5E557A]">
          Картинка <span className="tabular-nums font-bold text-[#272042]">{index + 1}</span> /{' '}
          <span className="tabular-nums">{prompts.length}</span> · Выполнено:{' '}
          <span className="tabular-nums font-bold text-[#0F766E]">{completedIds.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Character Picture (+ Flag on Page 9) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative max-w-[290px] mx-auto">
            <CharacterPortrait id={current.characterId} className="w-full aspect-[3/4]" />
            {current.countryId && (
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm p-1.5 rounded-xl border border-[#DFD5F5] shadow-sm">
                <VocabVisualBadge id={current.countryId} category="country" className="w-14 h-10" />
              </div>
            )}
          </div>

          <div className="max-w-[290px] mx-auto rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#5E557A]">Имя героя</p>
              <p className="font-jp text-lg font-bold text-[#272042]">
                {character.nameKana}{' '}
                <span className="font-sans text-sm font-medium text-[#5E557A]">
                  ({character.nameRu}{showRomaji ? ` · ${character.nameRomaji}` : ''})
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(character.nameKana, { rate: 0.9 })}
              className="p-2 rounded-lg bg-white border border-[#E4DCF4] text-[#5C4B9E] hover:bg-[#F1ECFA] cursor-pointer"
              aria-label={`Послушать имя ${character.nameRu}`}
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Independent Writing & Speaking Practice */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-5 space-y-2">
            <p className="text-xs font-semibold text-[#5C4B9E]">Задание</p>
            <p className="text-lg font-bold text-[#272042]">{current.promptRu}</p>
            <p className="text-sm text-[#5E557A]">
              Модель ответа: <span className="font-jp font-semibold text-[#272042]">{modelFormula}</span>
            </p>
          </div>

          {/* Independent written answer form (no word-tile keys!) */}
          <form onSubmit={handleCheckWritten} className="space-y-3">
            <label htmlFor={`speak-write-${current.id}`} className="block text-xs font-semibold text-[#5E557A]">
              Напишите фразу самостоятельно (японской азбукой или ромадзи) и произнесите её вслух:
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id={`speak-write-${current.id}`}
                type="text"
                value={writtenInput}
                onChange={(e) => setWrittenInput(e.target.value)}
                placeholder="これは 〇〇さんです。〇〇さんは 〇〇です。"
                className="flex-1 px-4 py-2.5 rounded-lg bg-white border border-[#D8CEF0] text-sm font-jp text-[#272042] placeholder:text-[#9D93B8] focus:outline-none focus:border-[#5C4B9E]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Проверить запись
              </button>
            </div>
          </form>

          {/* Oral & Audio controls */}
          <div className="flex flex-wrap items-center gap-3">
            {speechSupported && (
              <button
                type="button"
                onClick={handleMicCheck}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isListening
                    ? 'bg-[#D96B93] text-white'
                    : 'bg-[#FCEBF2] hover:bg-[#F9DCE8] text-[#7A284B]'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isListening ? 'Говорите...' : 'Произнести в микрофон'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => speakJapanese(current.targetKana, { rate: 0.85 })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F1ECFA] hover:bg-[#E7DFF7] text-[#4B3C87] text-sm font-semibold transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Послушать образец</span>
            </button>

            <button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[#E4DCF4] bg-white hover:bg-[#FAF8FD] text-sm font-medium text-[#4A4266] cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>{revealed ? 'Скрыть ответ' : 'Показать ответ'}</span>
            </button>

            <button
              type="button"
              onClick={handleSelfConfirm}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[#065F46] text-sm font-semibold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Я сказал(а) вслух</span>
            </button>
          </div>

          {revealed && (
            <div className="rounded-xl bg-[#F3EFFB] border border-[#D8CEF0] p-4 space-y-1">
              <p className="font-jp text-lg sm:text-xl font-bold text-[#272042]">{current.targetKana}</p>
              {showRomaji && (
                <p className="text-xs font-medium text-[#5C4B9E]">{current.targetRomaji}</p>
              )}
              <p className="text-sm text-[#4A4266]">{current.translationRu}</p>
            </div>
          )}

          {feedback && (
            <div
              className={`rounded-xl border p-3.5 text-sm font-medium ${
                feedback.type === 'success'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                  : feedback.type === 'error'
                    ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
                    : 'bg-[#FAF8FD] border-[#E4DCF4] text-[#4A4266]'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EFEAF9]">
        <button
          type="button"
          onClick={goNextPrompt}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E4DCF4] bg-white hover:bg-[#FAF8FD] text-sm font-semibold text-[#272042] cursor-pointer"
        >
          <span>Следующая картинка ({index + 1}/{prompts.length})</span>
          <ArrowRight className="w-4 h-4" />
        </button>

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
