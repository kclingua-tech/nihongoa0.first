import React from 'react';
import { CHAPTERS, ChapterId, LessonStageId } from '../data/lessonData';

interface HeaderProps {
  activeChapter: ChapterId;
  onSelectChapter: (stageId: LessonStageId) => void;
  onPrimaryAction: () => void;
  primaryLabel: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeChapter,
  onSelectChapter,
  onPrimaryAction,
  primaryLabel,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF8FD]/95 backdrop-blur-sm border-b border-[#E5DDF5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectChapter('grammar-desu')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#272042] whitespace-nowrap shrink-0 hover:text-[#5C4B9E] transition-colors cursor-pointer"
        >
          わたしは · Урок 1
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Разделы урока" className="hidden md:flex items-center gap-6 text-sm font-medium">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.firstStage)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#5C4B9E] font-semibold'
                    : 'text-[#5E557A] hover:text-[#272042]'
                }`}
              >
                {chapter.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#5C4B9E] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#5C4B9E] hover:bg-[#4B3C87] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C4B9E]"
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
