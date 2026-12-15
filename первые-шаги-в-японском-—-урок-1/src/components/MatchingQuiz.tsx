import React, { useMemo, useState } from 'react';
import { Volume2, CheckCircle2, RotateCcw, ArrowRight, XCircle } from 'lucide-react';
import { VocabItem } from '../data/lessonData';
import { VocabVisualBadge } from './CharacterArt';
import { speakJapanese, playChime } from '../utils/speech';

interface MatchingQuizProps {
  title: string;
  items: VocabItem[];
  showRomaji: boolean;
  soundEnabled: boolean;
  nextButtonLabel: string;
  onCompleteStage: () => void;
}

function shuffleDeterministic<T>(arr: T[], seedOffset = 0): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 7 + 3 + seedOffset) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MatchingQuiz: React.FC<MatchingQuizProps> = ({
  title,
  items,
  showRomaji,
  soundEnabled,
  nextButtonLabel,
  onCompleteStage,
}) => {
  const rounds = useMemo(() => {
    const chunkSize = 6;
    const result: VocabItem[][] = [];
    for (let i = 0; i < items.length; i += chunkSize) {
      result.push(items.slice(i, i + chunkSize));
    }
    return result;
  }, [items]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [roundSeed, setRoundSeed] = useState(1);
  const [selectedJpId, setSelectedJpId] = useState<string | null>(null);
  const [selectedRuId, setSelectedRuId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const activeItems = rounds[roundIdx] ?? items;
  const leftItems = useMemo(() => shuffleDeterministic(activeItems, roundSeed), [activeItems, roundSeed]);
  const rightItems = useMemo(() => shuffleDeterministic(activeItems, roundSeed + 4), [activeItems, roundSeed]);

  const roundMatched = matchedIds.length === activeItems.length;
  const hasNextRound = roundIdx < rounds.length - 1;
  const allCompleted = roundMatched && !hasNextRound;

  const tryMatch = (jpId: string | null, ruId: string | null) => {
    if (!jpId || !ruId) return;

    if (jpId === ruId) {
      const matchedItem = activeItems.find((it) => it.id === jpId);
      const nextMatched = [...matchedIds, jpId];
      setMatchedIds(nextMatched);
      setStreak((s) => s + 1);
      setSelectedJpId(null);
      setSelectedRuId(null);

      if (nextMatched.length === activeItems.length) {
        playChime('complete', soundEnabled);
        setFeedback({
          ok: true,
          message: hasNextRound
            ? 'Раунд пройден! Переходите ко второй группе слов.'
            : 'Отлично! Все пары найдены.',
        });
      } else {
        playChime('correct', soundEnabled);
        setFeedback({
          ok: true,
          message: `Верно: ${matchedItem?.kana} — ${matchedItem?.ru}`,
        });
      }
    } else {
      playChime('wrong', soundEnabled);
      setMistakes((m) => m + 1);
      setStreak(0);
      setFeedback({
        ok: false,
        message: 'Не совпадает. Нажмите на значок динамика, чтобы услышать подсказку.',
      });
      setTimeout(() => {
        setSelectedJpId(null);
        setSelectedRuId(null);
      }, 350);
    }
  };

  const handleSelectJp = (item: VocabItem) => {
    if (matchedIds.includes(item.id)) return;
    speakJapanese(item.kana, { rate: 0.9 });
    setSelectedJpId(item.id);
    if (selectedRuId) {
      tryMatch(item.id, selectedRuId);
    }
  };

  const handleSelectRu = (item: VocabItem) => {
    if (matchedIds.includes(item.id)) return;
    setSelectedRuId(item.id);
    if (selectedJpId) {
      tryMatch(selectedJpId, item.id);
    }
  };

  const switchRound = (idx: number) => {
    setRoundIdx(idx);
    setSelectedJpId(null);
    setSelectedRuId(null);
    setMatchedIds([]);
    setFeedback(null);
  };

  const handleRestart = () => {
    setRoundSeed((s) => s + 3);
    setSelectedJpId(null);
    setSelectedRuId(null);
    setMatchedIds([]);
    setMistakes(0);
    setStreak(0);
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFEAF9] pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">{title}</h2>
          <p className="text-sm text-[#5E557A] mt-1">
            Выберите слово на японском слева и подходящий перевод справа
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#5E557A]">
          {rounds.length > 1 && (
            <div className="inline-flex p-1 rounded-lg bg-[#F1ECFA] border border-[#D8CEF0]">
              {rounds.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => switchRound(i)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    i === roundIdx ? 'bg-white text-[#272042] shadow-sm' : 'text-[#5E557A]'
                  }`}
                >
                  Раунд <span className="tabular-nums">{i + 1}</span>
                </button>
              ))}
            </div>
          )}
          <span>
            Найдено: <strong className="tabular-nums text-[#272042]">{matchedIds.length}</strong> /{' '}
            <span className="tabular-nums">{activeItems.length}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Серия: <strong className="tabular-nums text-[#5C4B9E]">{streak}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Ошибки: <strong className="tabular-nums text-[#272042]">{mistakes}</strong>
          </span>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 flex items-center gap-2.5 text-sm font-medium ${
            feedback.ok
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
          }`}
        >
          {feedback.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#5E557A]">Японский</p>
          {leftItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedJpId === item.id;
            return (
              <div
                key={`jp-${item.id}`}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                  isMatched
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] opacity-75'
                    : isSelected
                      ? 'bg-[#5C4B9E] border-[#5C4B9E] text-white'
                      : 'bg-[#FAF8FD] border-[#E4DCF4] hover:border-[#BFAFE8] text-[#272042]'
                }`}
              >
                <button
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectJp(item)}
                  className="flex-1 text-left cursor-pointer disabled:cursor-default"
                >
                  <span className="font-jp text-lg font-bold block">{item.kana}</span>
                  {showRomaji && (
                    <span className={`text-xs ${isSelected ? 'text-white/85' : 'text-[#5E557A]'}`}>
                      {item.romaji}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => speakJapanese(item.kana, { rate: 0.85 })}
                  aria-label={`Озвучить ${item.kana}`}
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white/20 text-white hover:bg-white/30'
                      : 'bg-white border border-[#E4DCF4] text-[#5C4B9E] hover:bg-[#F1ECFA]'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#5E557A]">Перевод и картинка</p>
          {rightItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedRuId === item.id;
            return (
              <button
                key={`ru-${item.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => handleSelectRu(item)}
                className={`w-full flex items-center gap-3.5 rounded-xl border p-3 text-left transition-colors cursor-pointer disabled:cursor-default ${
                  isMatched
                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] opacity-75'
                    : isSelected
                      ? 'bg-[#FCEBF2] border-[#D96B93] text-[#7A284B]'
                      : 'bg-[#FAF8FD] border-[#E4DCF4] hover:border-[#BFAFE8] text-[#272042]'
                }`}
              >
                <VocabVisualBadge
                  id={item.id}
                  category={item.category}
                  className={item.category === 'country' ? 'w-12 h-8' : 'w-11 h-14'}
                />
                <span className="font-semibold text-base flex-1">{item.ru}</span>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EFEAF9]">
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E4DCF4] bg-white hover:bg-[#FAF8FD] text-sm font-medium text-[#272042] cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Перемешать заново</span>
        </button>

        {roundMatched && hasNextRound ? (
          <button
            type="button"
            onClick={() => switchRound(roundIdx + 1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Перейти ко 2-му раунду</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onCompleteStage}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-colors cursor-pointer ${
              allCompleted
                ? 'bg-[#0F766E] hover:bg-[#0D625B] text-white'
                : 'bg-[#5C4B9E] hover:bg-[#4B3C87] text-white'
            }`}
          >
            <span>{allCompleted ? `Отлично! ${nextButtonLabel}` : nextButtonLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
