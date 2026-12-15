import React, { useState } from 'react';
import { Volume2, ArrowRight, Sparkles } from 'lucide-react';
import { SanaAboutPhoto } from './CharacterArt';
import { speakJapanese, playChime } from '../utils/speech';
import { toKatakanaName } from '../utils/katakana';

interface GrammarDesuProps {
  studentName: string;
  onChangeStudentName: (name: string) => void;
  showRomaji: boolean;
  soundEnabled: boolean;
  onCompleteStage: () => void;
}

const SUBJECT_OPTIONS = [
  { id: 'watashi', kana: 'わたし', romaji: 'watashi', ru: 'Я' },
  { id: 'sana', kana: 'サナさん', romaji: 'Sana-san', ru: 'Сана' },
  { id: 'takeda', kana: 'たけださん', romaji: 'Takeda-san', ru: 'Такеда' },
];

const PREDICATE_OPTIONS = [
  { id: 'sensei', kana: 'せんせい', romaji: 'sensei', ru: 'учитель' },
  { id: 'gakusei', kana: 'がくせい', romaji: 'gakusei', ru: 'студент' },
  { id: 'roshia', kana: 'ロシアじん', romaji: 'roshiajin', ru: 'из России' },
  { id: 'nihon', kana: 'にほんじん', romaji: 'nihonjin', ru: 'из Японии' },
];

export const GrammarDesu: React.FC<GrammarDesuProps> = ({
  studentName,
  onChangeStudentName,
  showRomaji,
  soundEnabled,
  onCompleteStage,
}) => {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECT_OPTIONS[0]);
  const [selectedPredicate, setSelectedPredicate] = useState(PREDICATE_OPTIONS[0]);
  const [showFullSheet, setShowFullSheet] = useState(true);

  const katakanaName = toKatakanaName(studentName) || 'アンナ';
  const builtSentenceKana = `${selectedSubject.kana}は ${selectedPredicate.kana}です。`;
  const builtSentenceRu = `${selectedSubject.ru} — ${selectedPredicate.ru}.`;

  const handlePlay = (text: string) => {
    playChime('flip', soundEnabled);
    speakJapanese(text, { rate: 0.88 });
  };

  return (
    <div className="space-y-8">
      {/* Hero introduction with Sana */}
      <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#5C4B9E]">
                Урок 1 · Знакомство — じこしょうかい (自己紹介)
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#272042] leading-tight text-balance">
                Добро пожаловать на первый урок японского с Саной
              </h1>
              <p className="text-base text-[#4A4266] leading-relaxed max-w-2xl">
                Привет! Меня зовут Сана (<span className="font-jp font-semibold text-[#272042]">サナ</span>). Я из
                России и преподаю японский язык. Сегодня мы научимся представляться, называть профессии и страны, а
                также вежливо уточнять, кем человек <em>не</em> является.
              </p>
            </div>

            {/* Personal name card */}
            <div className="bg-[#FAF8FD] rounded-xl border border-[#E4DCF4] p-4 sm:p-5 space-y-3">
              <label htmlFor="student-name-input" className="block text-sm font-semibold text-[#272042]">
                Как вас зовут? Впишите своё имя, чтобы сразу увидеть его по-японски:
              </label>
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <input
                  id="student-name-input"
                  type="text"
                  value={studentName}
                  onChange={(e) => onChangeStudentName(e.target.value)}
                  placeholder="Например: Анна, Иван, Мария..."
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white border border-[#D8CEF0] text-[#272042] placeholder:text-[#8E84AA] focus:outline-none focus:border-[#5C4B9E]"
                />
                <button
                  type="button"
                  onClick={() => handlePlay(`わたしは ${katakanaName} です`)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FCEBF2] hover:bg-[#F9DCE8] text-[#7A284B] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  <span className="font-jp">わたしは {katakanaName} です</span>
                </button>
              </div>
              <p className="text-xs text-[#5E557A]">
                Иностранные имена в японском записываются слоговой азбукой <strong>катакана</strong>:{' '}
                <span className="font-jp font-semibold text-[#5C4B9E]">{katakanaName}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="relative flex-1 min-h-[280px] lg:min-h-[340px]">
              <SanaAboutPhoto className="w-full h-full max-h-[380px] rounded-2xl" />
            </div>
            <div className="flex items-center justify-between text-xs text-[#5E557A] px-1">
              <span>Сана (サナ) · Учитель из России</span>
              <button
                type="button"
                onClick={() => setShowFullSheet((prev) => !prev)}
                className="font-medium text-[#5C4B9E] hover:underline cursor-pointer"
              >
                {showFullSheet ? 'Скрыть «О персонаже»' : 'О персонаже'}
              </button>
            </div>
          </div>
        </div>

        {/* О персонаже bio details */}
        {showFullSheet && (
          <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#5C4B9E]">О персонаже</p>
                <h3 className="font-display text-xl font-bold text-[#272042]">Сана (サナ / Sana)</h3>
              </div>
              <p className="text-sm text-[#4A4266] max-w-2xl">
                Сана переехала учиться и работать в Токио, увлекается японской музыкой City Pop, видеоиграми и
                помогает русскоязычным ученикам сделать первые уверенные шаги в японском языке.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#E9E2F6] text-xs text-[#4A4266]">
              <div>
                <span className="text-[#5E557A] block">Имя (名前)</span>
                <strong className="font-jp text-[#272042]">サナ</strong>
              </div>
              <div>
                <span className="text-[#5E557A] block">Профессия (仕事)</span>
                <strong className="font-jp text-[#272042]">先生 (sensei)</strong>
              </div>
              <div>
                <span className="text-[#5E557A] block">Страна (国)</span>
                <strong className="font-jp text-[#272042]">ロシア (Roshia)</strong>
              </div>
              <div>
                <span className="text-[#5E557A] block">Хобби (趣味)</span>
                <strong className="font-jp text-[#272042]">日本語 · 音楽</strong>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Grammar Rule: A は B です */}
      <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#EFEAF9] pb-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">
              Главная формула: <span className="font-jp text-[#5C4B9E]">A は B です</span>
            </h2>
            <p className="text-sm text-[#5E557A] mt-1">
              Базовое утверждение «A является B» (вежливый стиль)
            </p>
          </div>
          <button
            type="button"
            onClick={() => handlePlay('わたしは サナです。')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F1ECFA] hover:bg-[#E7DFF7] text-[#4B3C87] text-sm font-semibold transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Послушать пример</span>
          </button>
        </div>

        {/* Formula breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] space-y-1">
            <span className="text-xs font-semibold text-[#5C4B9E]">1. Тема (A)</span>
            <p className="font-jp text-2xl font-bold text-[#272042]">わたし</p>
            {showRomaji && <p className="text-xs text-[#5E557A]">watashi</p>}
            <p className="text-sm text-[#4A4266]">О ком говорим («я», имя человека)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FCEBF2] border border-[#F5CEE0] space-y-1">
            <span className="text-xs font-semibold text-[#7A284B]">2. Частица темы</span>
            <p className="font-jp text-2xl font-bold text-[#7A284B]">は (wa)</p>
            <p className="text-xs text-[#7A284B]">Пишется «ha», читается «wa»!</p>
            <p className="text-sm text-[#5E2841]">Выделяет тему предложения: «Что касается А...»</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] space-y-1">
            <span className="text-xs font-semibold text-[#5C4B9E]">3. Кто / что (B)</span>
            <p className="font-jp text-2xl font-bold text-[#272042]">せんせい</p>
            {showRomaji && <p className="text-xs text-[#5E557A]">sensei</p>}
            <p className="text-sm text-[#4A4266]">Имя, профессия или страна</p>
          </div>

          <div className="p-4 rounded-xl bg-[#F1ECFA] border border-[#D8CEF0] space-y-1">
            <span className="text-xs font-semibold text-[#4B3C87]">4. Связка</span>
            <p className="font-jp text-2xl font-bold text-[#4B3C87]">です (desu)</p>
            <p className="text-xs text-[#5C4B9E]">Конечное «u» почти редуцируется</p>
            <p className="text-sm text-[#4A4266]">Делает фразу вежливой и завершённой</p>
          </div>
        </div>

        {/* Interactive Sentence Constructor */}
        <div className="pt-2 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#272042]">
            <Sparkles className="w-4 h-4 text-[#D96B93]" />
            <span>Конструктор фраз: выберите части и послушайте, как звучит предложение</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#5E557A]">Выберите тему (A):</p>
              <div className="flex flex-wrap gap-2">
                {SUBJECT_OPTIONS.map((subj) => {
                  const active = subj.id === selectedSubject.id;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => {
                        setSelectedSubject(subj);
                        handlePlay(`${subj.kana}は ${selectedPredicate.kana}です`);
                      }}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#5C4B9E] text-white border-[#5C4B9E]'
                          : 'bg-white text-[#272042] border-[#E4DCF4] hover:bg-[#FAF8FD]'
                      }`}
                    >
                      <span className="font-jp">{subj.kana}</span> ({subj.ru})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#5E557A]">Выберите описание (B):</p>
              <div className="flex flex-wrap gap-2">
                {PREDICATE_OPTIONS.map((pred) => {
                  const active = pred.id === selectedPredicate.id;
                  return (
                    <button
                      key={pred.id}
                      type="button"
                      onClick={() => {
                        setSelectedPredicate(pred);
                        handlePlay(`${selectedSubject.kana}は ${pred.kana}です`);
                      }}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#5C4B9E] text-white border-[#5C4B9E]'
                          : 'bg-white text-[#272042] border-[#E4DCF4] hover:bg-[#FAF8FD]'
                      }`}
                    >
                      <span className="font-jp">{pred.kana}</span> ({pred.ru})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resulting sentence preview */}
          <div className="rounded-xl bg-[#FAF8FD] border border-[#D8CEF0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-jp text-2xl sm:text-3xl font-bold text-[#272042]">{builtSentenceKana}</p>
              {showRomaji && (
                <p className="text-sm text-[#5C4B9E] font-medium">
                  {selectedSubject.romaji} wa {selectedPredicate.romaji} desu.
                </p>
              )}
              <p className="text-sm text-[#4A4266]">{builtSentenceRu}</p>
            </div>

            <button
              type="button"
              onClick={() => handlePlay(builtSentenceKana)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              <span>Озвучить</span>
            </button>
          </div>
        </div>

        {/* Polite question tip */}
        <div className="border-t border-[#EFEAF9] pt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          {[
            {
              jp: 'おなまえは？',
              romaji: 'Onamae wa?',
              ru: 'Как вас зовут?',
              ans: 'わたしは サナです。',
            },
            {
              jp: 'おしごとは？',
              romaji: 'Oshigoto wa?',
              ru: 'Кем вы работаете?',
              ans: 'せんせいです。',
            },
            {
              jp: 'おくには どちらですか？',
              romaji: 'Okuni wa dochira desu ka?',
              ru: 'Из какой вы страны?',
              ans: 'ロシアです。',
            },
          ].map((q) => (
            <button
              key={q.jp}
              type="button"
              onClick={() => handlePlay(`${q.jp} ${q.ans}`)}
              className="text-left p-4 rounded-xl bg-[#FAF8FD] hover:bg-[#F3EFFB] border border-[#E4DCF4] transition-colors cursor-pointer space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-jp font-bold text-[#272042]">{q.jp}</span>
                <Volume2 className="w-4 h-4 text-[#5C4B9E] shrink-0" />
              </div>
              {showRomaji && <p className="text-xs text-[#5C4B9E]">{q.romaji}</p>}
              <p className="text-xs text-[#5E557A]">{q.ru}</p>
              <p className="font-jp text-xs font-medium text-[#272042] pt-1">→ {q.ans}</p>
            </button>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onCompleteStage}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <span>Перейти к словарю профессий</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
