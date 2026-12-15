import React, { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, Mic, MicOff, ArrowRight } from 'lucide-react';
import { JANAI_CHALLENGES } from '../data/lessonData';
import { CharacterPortrait } from './CharacterArt';
import {
  speakJapanese,
  playChime,
  isSpeechRecognitionSupported,
  listenJapaneseSpeech,
  matchesJapaneseKeywords,
} from '../utils/speech';

interface TrueFalsePracticeProps {
  showRomaji: boolean;
  soundEnabled: boolean;
  onCompleteStage: () => void;
}

export const TrueFalsePractice: React.FC<TrueFalsePracticeProps> = ({
  showRomaji,
  soundEnabled,
  onCompleteStage,
}) => {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const [selectedCorrection, setSelectedCorrection] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [speechMsg, setSpeechMsg] = useState<string | null>(null);

  const current = JANAI_CHALLENGES[index];
  const speechSupported = isSpeechRecognitionSupported();

  const markSolved = () => {
    if (!solvedIds.includes(current.id)) {
      setSolvedIds((prev) => [...prev, current.id]);
    }
  };

  const handleChooseYesNo = (picked: 'yes' | 'no') => {
    setChoice(picked);
    const isCorrect = (picked === 'yes') === current.isTrue;

    if (!isCorrect) {
      playChime('wrong', soundEnabled);
      return;
    }

    if (current.isTrue) {
      playChime('correct', soundEnabled);
      markSolved();
      speakJapanese(current.fullAnswerKana, { rate: 0.88 });
    } else {
      playChime('flip', soundEnabled);
    }
  };

  const correctionOptions = current.isTrue
    ? []
    : [
        {
          id: 'correct',
          text: `${current.wrongLabelKana}じゃないです。${current.correctLabelKana}です。`,
          ru: `Не ${current.wrongLabelRu}. Это ${current.correctLabelRu}.`,
          isRight: true,
        },
        {
          id: 'wrong-order',
          text: `${current.correctLabelKana}じゃないです。${current.wrongLabelKana}です。`,
          ru: `Не ${current.correctLabelRu}. Это ${current.wrongLabelRu}.`,
          isRight: false,
        },
      ];

  const isStepFullySolved =
    (choice === 'yes' && current.isTrue) ||
    (choice === 'no' && !current.isTrue && selectedCorrection === 'correct');

  const handlePickCorrection = (optId: string, isRight: boolean) => {
    setSelectedCorrection(optId);
    if (isRight) {
      playChime('correct', soundEnabled);
      markSolved();
      speakJapanese(current.fullAnswerKana, { rate: 0.88 });
    } else {
      playChime('wrong', soundEnabled);
    }
  };

  const handleSpeakAnswer = () => {
    if (isListening) return;
    setSpeechMsg(null);
    setIsListening(true);
    listenJapaneseSpeech({
      onTranscript: (transcript) => {
        const keywords = current.isTrue
          ? [current.correctLabelKana]
          : ['じゃない', current.correctLabelKana];
        if (matchesJapaneseKeywords(transcript, keywords)) {
          playChime('correct', soundEnabled);
          setSpeechMsg(`Отлично! Услышано: «${transcript}».`);
          markSolved();
        } else {
          setSpeechMsg(`Распознано: «${transcript}». Попробуйте ещё раз произнести образец.`);
        }
      },
      onError: (err) => setSpeechMsg(err),
      onEnd: () => setIsListening(false),
    });
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % JANAI_CHALLENGES.length);
    setChoice(null);
    setSelectedCorrection(null);
    setSpeechMsg(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEAF9] pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">
            Практика по картинкам: <span className="font-jp text-[#5C4B9E]">です / じゃないです</span>
          </h2>
          <p className="text-sm text-[#5E557A] mt-1">
            Посмотрите на картинку и ответьте, верное ли утверждение о человеке
          </p>
        </div>

        <div className="text-sm font-medium text-[#5E557A]">
          Вопрос <span className="tabular-nums font-bold text-[#272042]">{index + 1}</span> /{' '}
          <span className="tabular-nums">{JANAI_CHALLENGES.length}</span> · Решено:{' '}
          <span className="tabular-nums font-bold text-[#0F766E]">{solvedIds.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="max-w-[270px] mx-auto">
            <CharacterPortrait id={current.characterId} className="w-full aspect-[3/4]" />
          </div>
          <p className="text-xs text-[#5E557A] text-center">
            Внимательно посмотрите на детали: одежду, атрибуты и обстановку
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-5 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#5C4B9E]">Вопрос о картинке</p>
              <p className="font-jp text-2xl font-bold text-[#272042]">{current.questionKana}</p>
              {showRomaji && <p className="text-xs text-[#5C4B9E]">{current.questionRomaji}</p>}
              <p className="text-sm text-[#4A4266]">{current.questionRu}</p>
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(current.questionKana, { rate: 0.88 })}
              aria-label="Послушать вопрос"
              className="p-2.5 rounded-lg bg-white border border-[#D8CEF0] text-[#5C4B9E] hover:bg-[#F1ECFA] cursor-pointer shrink-0"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleChooseYesNo('yes')}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                choice === 'yes'
                  ? current.isTrue
                    ? 'bg-[#ECFDF5] border-[#0F766E] text-[#065F46]'
                    : 'bg-[#FFF1F2] border-[#BE123C] text-[#9F1239]'
                  : 'bg-white border-[#E4DCF4] hover:bg-[#FAF8FD] text-[#272042]'
              }`}
            >
              <p className="font-jp font-bold text-base">はい、そうです。</p>
              <p className="text-xs opacity-80">Да, это так (утверждение верно)</p>
            </button>

            <button
              type="button"
              onClick={() => handleChooseYesNo('no')}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                choice === 'no'
                  ? !current.isTrue
                    ? 'bg-[#F3EFFB] border-[#5C4B9E] text-[#272042]'
                    : 'bg-[#FFF1F2] border-[#BE123C] text-[#9F1239]'
                  : 'bg-white border-[#E4DCF4] hover:bg-[#FAF8FD] text-[#272042]'
              }`}
            >
              <p className="font-jp font-bold text-base">いいえ、〜じゃないです。</p>
              <p className="text-xs opacity-80">Нет, это не так (нужно поправить)</p>
            </button>
          </div>

          {choice !== null && (choice === 'yes') !== current.isTrue && (
            <div className="rounded-xl bg-[#FFF1F2] border border-[#FECDD3] p-4 flex items-center gap-2.5 text-sm text-[#9F1239]">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>Присмотритесь к картинке ещё раз! Выберите другой вариант.</span>
            </div>
          )}

          {choice === 'no' && !current.isTrue && (
            <div className="space-y-3 pt-1">
              <p className="text-sm font-semibold text-[#272042]">
                Выберите правильный ответ с <span className="font-jp text-[#7A284B]">じゃないです</span>:
              </p>
              <div className="space-y-2.5">
                {correctionOptions.map((opt) => {
                  const picked = selectedCorrection === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePickCorrection(opt.id, opt.isRight)}
                      className={`w-full p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        picked
                          ? opt.isRight
                            ? 'bg-[#ECFDF5] border-[#0F766E] text-[#065F46]'
                            : 'bg-[#FFF1F2] border-[#BE123C] text-[#9F1239]'
                          : 'bg-[#FAF8FD] border-[#E4DCF4] hover:border-[#BFAFE8] text-[#272042]'
                      }`}
                    >
                      <p className="font-jp font-bold text-base">{opt.text}</p>
                      <p className="text-xs opacity-80 mt-0.5">{opt.ru}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {isStepFullySolved && (
            <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#065F46]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Верно! Произнесите полный ответ вслух:</span>
                  </div>
                  <p className="font-jp text-lg sm:text-xl font-bold text-[#272042]">
                    {current.fullAnswerKana}
                  </p>
                  {showRomaji && (
                    <p className="text-xs text-[#065F46]">{current.fullAnswerRomaji}</p>
                  )}
                  <p className="text-sm text-[#065F46]">{current.fullAnswerRu}</p>
                </div>

                <button
                  type="button"
                  onClick={() => speakJapanese(current.fullAnswerKana, { rate: 0.85 })}
                  className="p-2.5 rounded-lg bg-white border border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5] cursor-pointer shrink-0"
                  aria-label="Послушать ответ"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {speechSupported && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSpeakAnswer}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                      isListening
                        ? 'bg-[#D96B93] text-white'
                        : 'bg-white border border-[#A7F3D0] text-[#065F46] hover:bg-[#D1FAE5]'
                    }`}
                  >
                    {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span>{isListening ? 'Слушаю...' : 'Проговорить ответ вслух'}</span>
                  </button>
                  {speechMsg && <span className="text-xs text-[#065F46]">{speechMsg}</span>}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EFEAF9]">
        <button
          type="button"
          onClick={goNext}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E4DCF4] bg-white hover:bg-[#FAF8FD] text-sm font-semibold text-[#272042] cursor-pointer"
        >
          <span>Следующая картинка ({index + 1}/{JANAI_CHALLENGES.length})</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onCompleteStage}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          <span>Перейти к финальному диалогу</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
