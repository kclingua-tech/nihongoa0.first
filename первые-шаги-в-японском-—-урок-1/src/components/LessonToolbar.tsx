import React from 'react';
import { Volume2, VolumeX, Check } from 'lucide-react';
import { LESSON_STAGES, LessonStageId } from '../data/lessonData';

interface LessonToolbarProps {
  currentStageId: LessonStageId;
  completedStages: LessonStageId[];
  showRomaji: boolean;
  onToggleRomaji: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectStage: (id: LessonStageId) => void;
}

export const LessonToolbar: React.FC<LessonToolbarProps> = ({
  currentStageId,
  completedStages,
  showRomaji,
  onToggleRomaji,
  soundEnabled,
  onToggleSound,
  onSelectStage,
}) => {
  const currentIndex = LESSON_STAGES.findIndex((s) => s.id === currentStageId);
  const completedCount = completedStages.length;

  return (
    <section aria-label="Прогресс урока и настройки отображения" className="bg-white border-b border-[#E5DDF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
        {/* Top row: unboxed metadata + helper toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5E557A]">
            <span className="font-semibold text-[#272042]">
              Шаг <span className="tabular-nums">{currentIndex + 1}</span> из{' '}
              <span className="tabular-nums">{LESSON_STAGES.length}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Пройдено: <span className="tabular-nums font-medium text-[#5C4B9E]">{completedCount}</span> /{' '}
              <span className="tabular-nums">{LESSON_STAGES.length}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleRomaji}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showRomaji
                  ? 'bg-[#F1ECFA] border-[#CFC2EE] text-[#4B3C87]'
                  : 'bg-white border-[#E4DCF4] text-[#5E557A] hover:text-[#272042]'
              }`}
            >
              {showRomaji ? 'Ромадзи: вкл' : 'Ромадзи: выкл'}
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Выключить звуковые эффекты' : 'Включить звуковые эффекты'}
              className="p-2 rounded-lg border border-[#E4DCF4] bg-white text-[#5E557A] hover:text-[#272042] transition-colors cursor-pointer"
              title={soundEnabled ? 'Звуки включены' : 'Звуки выключены'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Interactive step trail */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {LESSON_STAGES.map((stage, idx) => {
            const isCurrent = stage.id === currentStageId;
            const isDone = completedStages.includes(stage.id);
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                title={`${idx + 1}. ${stage.title}`}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#5C4B9E] text-white'
                    : isDone
                      ? 'bg-[#F1ECFA] text-[#4B3C87] hover:bg-[#E7DFF7]'
                      : 'bg-[#FAF8FD] text-[#5E557A] hover:bg-[#F1ECFA] hover:text-[#272042]'
                }`}
              >
                <span className="tabular-nums opacity-80">{idx + 1}.</span>
                <span>{stage.shortTitle}</span>
                {isDone && !isCurrent && <Check className="w-3.5 h-3.5 text-[#0F766E]" />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
