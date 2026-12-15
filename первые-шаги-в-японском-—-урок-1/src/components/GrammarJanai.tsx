import React, { useState } from 'react';
import { Volume2, ArrowRight } from 'lucide-react';
import { speakJapanese, playChime } from '../utils/speech';

interface GrammarJanaiProps {
  showRomaji: boolean;
  soundEnabled: boolean;
  onCompleteStage: () => void;
}

const EXAMPLES = [
  {
    id: 'ex1',
    subjectKana: 'たけださんは',
    subjectRu: 'Такеда',
    nounKana: 'せんせい',
    nounRu: 'учитель',
    positiveRomaji: 'Takeda-san wa sensei desu.',
    negativeRomaji: 'Takeda-san wa sensei janai desu.',
  },
  {
    id: 'ex2',
    subjectKana: 'わたしは',
    subjectRu: 'Я',
    nounKana: 'いしゃ',
    nounRu: 'врач',
    positiveRomaji: 'Watashi wa isha desu.',
    negativeRomaji: 'Watashi wa isha janai desu.',
  },
  {
    id: 'ex3',
    subjectKana: 'ジュリさんは',
    subjectRu: 'Джули',
    nounKana: 'にほんじん',
    nounRu: 'японка',
    positiveRomaji: 'Juri-san wa nihonjin desu.',
    negativeRomaji: 'Juri-san wa nihonjin janai desu.',
  },
];

export const GrammarJanai: React.FC<GrammarJanaiProps> = ({
  showRomaji,
  soundEnabled,
  onCompleteStage,
}) => {
  const [isNegative, setIsNegative] = useState(true);
  const [activeExample, setActiveExample] = useState(EXAMPLES[0]);

  const sentenceKana = isNegative
    ? `${activeExample.subjectKana} ${activeExample.nounKana}じゃないです。`
    : `${activeExample.subjectKana} ${activeExample.nounKana}です。`;

  const sentenceRu = isNegative
    ? `${activeExample.subjectRu} — НЕ ${activeExample.nounRu}.`
    : `${activeExample.subjectRu} — ${activeExample.nounRu}.`;

  const handlePlay = (text: string) => {
    playChime('flip', soundEnabled);
    speakJapanese(text, { rate: 0.88 });
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
      <div className="border-b border-[#EFEAF9] pb-4 space-y-1">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">
          Отрицание: <span className="font-jp text-[#5C4B9E]">A は B じゃないです</span>
        </h2>
        <p className="text-sm sm:text-base text-[#5E557A]">
          Чтобы сказать, что человек кем-то <strong>не</strong> является, замените{' '}
          <span className="font-jp font-semibold text-[#272042]">です</span> (desu) на{' '}
          <span className="font-jp font-semibold text-[#7A284B]">じゃないです</span> (janai desu).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-5 space-y-2">
          <span className="text-xs font-semibold text-[#0F766E]">Утверждение (+)</span>
          <p className="font-jp text-2xl font-bold text-[#272042]">
            A は B <span className="text-[#0F766E]">です</span>。
          </p>
          <p className="text-sm text-[#4A4266]">А является B.</p>
          <button
            type="button"
            onClick={() => handlePlay('キムさんは いしゃです。')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C4B9E] hover:underline pt-1 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="font-jp">キムさんは いしゃです。</span> (Ким — врач.)
          </button>
        </div>

        <div className="rounded-xl bg-[#FCEBF2] border border-[#F5CEE0] p-5 space-y-2">
          <span className="text-xs font-semibold text-[#7A284B]">Отрицание (−)</span>
          <p className="font-jp text-2xl font-bold text-[#272042]">
            A は B <span className="text-[#7A284B]">じゃないです</span>。
          </p>
          <p className="text-sm text-[#5E2841]">А НЕ является B.</p>
          <button
            type="button"
            onClick={() => handlePlay('キムさんは せんせいじゃないです。')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A284B] hover:underline pt-1 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="font-jp">キムさんは せんせいじゃないです。</span> (Ким — не учитель.)
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#FAF8FD] border border-[#D8CEF0] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setActiveExample(ex);
                  const nextText = isNegative
                    ? `${ex.subjectKana} ${ex.nounKana}じゃないです。`
                    : `${ex.subjectKana} ${ex.nounKana}です。`;
                  handlePlay(nextText);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  activeExample.id === ex.id
                    ? 'bg-[#5C4B9E] text-white border-[#5C4B9E]'
                    : 'bg-white text-[#272042] border-[#E4DCF4] hover:bg-[#F1ECFA]'
                }`}
              >
                {ex.subjectRu} · {ex.nounRu}
              </button>
            ))}
          </div>

          <div className="inline-flex p-1 rounded-lg bg-[#EDE7F9] border border-[#D8CEF0]">
            <button
              type="button"
              onClick={() => {
                setIsNegative(false);
                handlePlay(`${activeExample.subjectKana} ${activeExample.nounKana}です。`);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                !isNegative ? 'bg-white text-[#272042] shadow-sm' : 'text-[#5E557A]'
              }`}
            >
              Утверждение (desu)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNegative(true);
                handlePlay(`${activeExample.subjectKana} ${activeExample.nounKana}じゃないです。`);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                isNegative ? 'bg-white text-[#7A284B] shadow-sm' : 'text-[#5E557A]'
              }`}
            >
              Отрицание (janai desu)
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-xl border border-[#E4DCF4] p-5">
          <div className="space-y-1">
            <p className="font-jp text-2xl sm:text-3xl font-bold text-[#272042]">{sentenceKana}</p>
            {showRomaji && (
              <p className="text-xs font-medium text-[#5C4B9E]">
                {isNegative ? activeExample.negativeRomaji : activeExample.positiveRomaji}
              </p>
            )}
            <p className="text-sm font-medium text-[#4A4266]">{sentenceRu}</p>
          </div>

          <button
            type="button"
            onClick={() => handlePlay(sentenceKana)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white text-sm font-semibold cursor-pointer shrink-0"
          >
            <Volume2 className="w-4 h-4" />
            <span>Озвучить</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-5 space-y-2">
        <p className="text-sm font-bold text-[#272042]">Как вежливо поправить собеседника:</p>
        <p className="text-sm text-[#4A4266]">
          Если вас спрашивают «Вы студент?», а вы учитель, ответьте в два шага: «Нет, не студент. Я учитель.»
        </p>
        <button
          type="button"
          onClick={() => handlePlay('いいえ、がくせいじゃないです。せんせいです。')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C4B9E] hover:underline pt-1 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          <span className="font-jp">いいえ、がくせいじゃないです。せんせいです。</span>
          {showRomaji && (
            <span className="text-xs font-normal text-[#5E557A]">(Iie, gakusei janai desu. Sensei desu.)</span>
          )}
        </button>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onCompleteStage}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          <span>К практике по картинкам</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
