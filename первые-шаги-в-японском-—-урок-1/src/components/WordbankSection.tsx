import React, { useState } from 'react';
import { Volume2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { VocabItem } from '../data/lessonData';
import { VocabVisualBadge } from './CharacterArt';
import { speakJapanese, playChime } from '../utils/speech';

interface WordbankSectionProps {
  title: string;
  description: string;
  items: VocabItem[];
  showRomaji: boolean;
  soundEnabled: boolean;
  extraTip?: { title: string; body: string; exampleJp: string; exampleRu: string };
  nextButtonLabel: string;
  onCompleteStage: () => void;
}

export const WordbankSection: React.FC<WordbankSectionProps> = ({
  title,
  description,
  items,
  showRomaji,
  soundEnabled,
  extraTip,
  nextButtonLabel,
  onCompleteStage,
}) => {
  const [listenedIds, setListenedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleListen = (item: VocabItem, textToSpeak: string) => {
    playChime('flip', soundEnabled);
    setActiveId(item.id);
    if (!listenedIds.includes(item.id)) {
      setListenedIds((prev) => [...prev, item.id]);
    }
    speakJapanese(textToSpeak, {
      rate: 0.85,
      onEnd: () => setActiveId(null),
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EFEAF9] pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">{title}</h2>
            <p className="text-sm sm:text-base text-[#5E557A]">{description}</p>
          </div>
          <p className="text-xs font-medium text-[#5C4B9E] whitespace-nowrap">
            Прослушано слов: <span className="tabular-nums font-bold">{listenedIds.length}</span> /{' '}
            <span className="tabular-nums">{items.length}</span>
          </p>
        </div>

        {extraTip && (
          <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#272042]">{extraTip.title}</p>
              <p className="text-sm text-[#4A4266]">{extraTip.body}</p>
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(extraTip.exampleJp, { rate: 0.85 })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FCEBF2] hover:bg-[#F8DCE8] text-[#7A284B] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span className="font-jp">{extraTip.exampleJp}</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => {
            const isListened = listenedIds.includes(item.id);
            const isPlaying = activeId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isPlaying
                    ? 'bg-[#F3EFFB] border-[#5C4B9E]'
                    : 'bg-[#FAF8FD] border-[#E4DCF4] hover:border-[#CBBEEB]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <VocabVisualBadge
                      id={item.id}
                      category={item.category}
                      className={item.category === 'country' ? 'w-16 h-11' : 'w-16 h-20'}
                    />

                    <button
                      type="button"
                      onClick={() => handleListen(item, item.kana)}
                      aria-label={`Послушать ${item.ru}`}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isPlaying
                          ? 'bg-[#5C4B9E] text-white'
                          : 'bg-white border border-[#DFD5F5] text-[#5C4B9E] hover:bg-[#F1ECFA]'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Звук</span>
                    </button>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-jp text-2xl font-bold text-[#272042]">{item.kana}</span>
                      {item.kanji !== item.kana && (
                        <span className="font-jp text-sm text-[#5E557A]">({item.kanji})</span>
                      )}
                    </div>
                    {showRomaji && (
                      <p className="text-xs font-medium text-[#5C4B9E] mt-0.5">{item.romaji}</p>
                    )}
                    <p className="text-base font-bold text-[#272042] mt-1">{item.ru}</p>
                    {item.nationalityKana && (
                      <p className="text-xs text-[#5E557A] mt-1">
                        Национальность:{' '}
                        <span className="font-jp font-semibold text-[#272042]">{item.nationalityKana}</span>{' '}
                        {showRomaji && item.nationalityRomaji ? `(${item.nationalityRomaji})` : ''} —{' '}
                        {item.nationalityRu}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#E9E2F6]">
                  <button
                    type="button"
                    onClick={() => handleListen(item, item.exampleKana)}
                    className="w-full text-left group cursor-pointer"
                  >
                    <p className="font-jp text-xs font-semibold text-[#4B3C87] group-hover:underline">
                      {item.exampleKana}
                    </p>
                    {showRomaji && (
                      <p className="text-[11px] text-[#5C4B9E]">{item.exampleRomaji}</p>
                    )}
                    <p className="text-xs text-[#5E557A]">{item.exampleRu}</p>
                  </button>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <p className="text-[11px] text-[#6E658C] leading-snug">{item.hint}</p>
                    {isListened && <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />}
                  </div>
                </div>
              </div>
            );
          })}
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
    </div>
  );
};
