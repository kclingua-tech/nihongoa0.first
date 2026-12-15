import React from 'react';
import { Award, Volume2, RotateCcw, BookOpen, CheckCircle2 } from 'lucide-react';
import { SanaAboutPhoto } from './CharacterArt';
import { toKatakanaName } from '../utils/katakana';
import { speakJapanese } from '../utils/speech';

interface CongratulationsPageProps {
  studentName: string;
  showRomaji: boolean;
  onReviewDialogue: () => void;
  onRestartLesson: () => void;
}

export const CongratulationsPage: React.FC<CongratulationsPageProps> = ({
  studentName,
  showRomaji,
  onReviewDialogue,
  onRestartLesson,
}) => {
  const katakanaName = toKatakanaName(studentName) || 'アンナ';
  const displayName = studentName.trim() || 'друзья';
  const congratsJp = `${katakanaName}さん、よくできました！ おめでとうございます！`;

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-10 space-y-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Cute Sana portrait */}
        <div className="lg:col-span-5">
          <div className="max-w-[320px] mx-auto space-y-3">
            <SanaAboutPhoto className="aspect-[4/5] w-full rounded-2xl shadow-sm" />
            <p className="text-center text-xs font-medium text-[#5E557A]">
              Сана гордится вашими первыми успехами!
            </p>
          </div>
        </div>

        {/* Right: Celebration message & recap */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
              <Award className="w-5 h-5" />
              <span>Урок 1 полностью пройден</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#272042] leading-tight text-balance">
              Отличная работа, {studentName.trim() ? displayName : 'молодец'}!
            </h1>

            <div className="rounded-xl bg-[#FCEBF2] border border-[#F5CEE0] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="font-jp text-xl sm:text-2xl font-bold text-[#7A284B]">{congratsJp}</p>
                {showRomaji && (
                  <p className="text-xs font-medium text-[#7A284B]/85">
                    {katakanaName}-san, yoku dekimashita! Omedetou gozaimasu!
                  </p>
                )}
                <p className="text-sm text-[#5E2841]">
                  «Отлично постарались! Поздравляю с успешным завершением первого урока!»
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(congratsJp, { rate: 0.88 })}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#F5CEE0] text-[#7A284B] hover:bg-[#FAF0F5] text-sm font-semibold cursor-pointer shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                <span>Послушать</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-bold text-[#272042]">Что вы уже умеете после Урока 1:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { title: 'A は B です', desc: 'Представляться и рассказывать о себе' },
                { title: '12 профессий', desc: 'Называть свою работу и увлечения' },
                { title: '9 стран и 〜じん', desc: 'Говорить, из какой вы страны' },
                { title: 'じゃないです', desc: 'Вежливо уточнять и поправлять собеседника' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-3.5 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-jp text-sm font-bold text-[#272042]">{item.title}</p>
                    <p className="text-xs text-[#5E557A]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onReviewDialogue}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Вернуться к диалогу</span>
            </button>

            <button
              type="button"
              onClick={onRestartLesson}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D8CEF0] bg-white hover:bg-[#FAF8FD] text-[#272042] text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Пройти урок заново</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
