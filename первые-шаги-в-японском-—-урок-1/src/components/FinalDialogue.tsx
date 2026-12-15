import React, { useState } from 'react';
import { Volume2, Mic, MicOff, ArrowRight } from 'lucide-react';
import { COUNTRY_VOCAB, JOB_VOCAB } from '../data/lessonData';
import { DialogueSceneIllustration } from './CharacterArt';
import { toKatakanaName } from '../utils/katakana';
import {
  speakJapanese,
  playChime,
  isSpeechRecognitionSupported,
  listenJapaneseSpeech,
  matchesJapaneseKeywords,
} from '../utils/speech';

interface FinalDialogueProps {
  studentName: string;
  onChangeStudentName: (name: string) => void;
  showRomaji: boolean;
  soundEnabled: boolean;
  onCompleteLesson: () => void;
}

export const FinalDialogue: React.FC<FinalDialogueProps> = ({
  studentName,
  onChangeStudentName,
  showRomaji,
  soundEnabled,
  onCompleteLesson,
}) => {
  const [selectedCountryId, setSelectedCountryId] = useState('roshia');
  const [selectedJobId, setSelectedJobId] = useState('gakusei');
  const [isListening, setIsListening] = useState(false);
  const [speechFeedback, setSpeechFeedback] = useState<string | null>(null);

  const katakanaName = toKatakanaName(studentName) || 'アンナ';
  const country = COUNTRY_VOCAB.find((c) => c.id === selectedCountryId) ?? COUNTRY_VOCAB[1];
  const job = JOB_VOCAB.find((j) => j.id === selectedJobId) ?? JOB_VOCAB[2];
  const speechSupported = isSpeechRecognitionSupported();

  const line1Partner = 'はじめまして！ わたしは たけだです。おなまえは？';
  const line1Student = `はじめまして！ わたしは ${katakanaName}です。どうぞ よろしく おねがいします。`;
  const line2Partner = 'おくには どちらですか？';
  const line2Student = `${country.kana}です。`;
  const line3Partner = 'おしごとは なんですか？ がくせいですか？';
  const line3Student =
    job.id === 'gakusei'
      ? 'はい、がくせいです。'
      : `いいえ、がくせいじゃないです。${job.kana}です。`;

  const fullStudentIntro = `${line1Student} ${line2Student} ${line3Student}`;

  const handleListenDialogue = () => {
    const script = [
      line1Partner,
      line1Student,
      line2Partner,
      line2Student,
      line3Partner,
      line3Student,
    ].join(' ');
    speakJapanese(script, { rate: 0.86 });
  };

  const handleFinish = () => {
    playChime('complete', soundEnabled);
    onCompleteLesson();
  };

  const handleSpeakOwnIntro = () => {
    if (isListening) return;
    setSpeechFeedback(null);
    setIsListening(true);
    listenJapaneseSpeech({
      onTranscript: (transcript) => {
        const matched = matchesJapaneseKeywords(transcript, [
          'はじめまして',
          'わたし',
          katakanaName,
          country.kana,
          job.kana,
          'よろしく',
        ]);
        if (matched) {
          playChime('correct', soundEnabled);
          setSpeechFeedback(`Замечательно! Мы услышали: «${transcript}». Нажмите «Завершить Урок 1».`);
        } else {
          setSpeechFeedback(`Распознано: «${transcript}». Попробуйте прочитать ваши 3 реплики чётче!`);
        }
      },
      onError: (err) => setSpeechFeedback(err),
      onEnd: () => setIsListening(false),
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4DCF4] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EFEAF9] pb-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#272042]">
            Финальный диалог: Представьтесь по-японски
          </h2>
          <p className="text-sm text-[#5E557A] mt-1">
            Заполните пропуски своими данными, послушайте диалог и прочитайте свои реплики вслух
          </p>
        </div>
        <button
          type="button"
          onClick={handleListenDialogue}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#5C4B9E] hover:bg-[#4B3C87] text-white text-sm font-semibold cursor-pointer shrink-0"
        >
          <Volume2 className="w-4 h-4" />
          <span>Прослушать весь диалог</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <DialogueSceneIllustration />

          <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-4 sm:p-5 space-y-4">
            <p className="text-sm font-bold text-[#272042]">Ваши данные для диалога:</p>

            <div className="space-y-1.5">
              <label htmlFor="final-name" className="block text-xs font-semibold text-[#5E557A]">
                1. Ваше имя:
              </label>
              <input
                id="final-name"
                type="text"
                value={studentName}
                onChange={(e) => onChangeStudentName(e.target.value)}
                placeholder="Анна, Иван, Мария..."
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#D8CEF0] text-sm text-[#272042] focus:outline-none focus:border-[#5C4B9E]"
              />
              <p className="text-xs text-[#5C4B9E]">
                Катаканой: <strong className="font-jp">{katakanaName}</strong>
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="final-country" className="block text-xs font-semibold text-[#5E557A]">
                2. Ваша страна:
              </label>
              <select
                id="final-country"
                value={selectedCountryId}
                onChange={(e) => setSelectedCountryId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#D8CEF0] text-sm text-[#272042] focus:outline-none focus:border-[#5C4B9E]"
              >
                {COUNTRY_VOCAB.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.ru} ({c.kana})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="final-job" className="block text-xs font-semibold text-[#5E557A]">
                3. Ваша профессия / статус:
              </label>
              <select
                id="final-job"
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#D8CEF0] text-sm text-[#272042] focus:outline-none focus:border-[#5C4B9E]"
              >
                {JOB_VOCAB.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.ru} ({j.kana})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {/* Turn 1: Takeda */}
          <div className="flex justify-start">
            <div className="max-w-lg rounded-2xl rounded-tl-sm bg-[#FAF8FD] border border-[#E4DCF4] p-4 space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#5E557A]">たけだ (Такеда)</span>
                <button
                  type="button"
                  onClick={() => speakJapanese(line1Partner, { rate: 0.88 })}
                  aria-label="Послушать реплику Такеды"
                  className="text-[#5C4B9E] hover:text-[#4B3C87] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="font-jp text-base sm:text-lg font-bold text-[#272042]">{line1Partner}</p>
              {showRomaji && (
                <p className="text-xs text-[#5C4B9E]">Hajimemashite! Watashi wa Takeda desu. Onamae wa?</p>
              )}
              <p className="text-xs text-[#5E557A]">Приятно познакомиться! Я Такеда. Как вас зовут?</p>
            </div>
          </div>

          {/* Turn 1: Student */}
          <div className="flex justify-end">
            <div className="max-w-lg rounded-2xl rounded-tr-sm bg-[#F3EFFB] border border-[#CFC2EE] p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#5C4B9E]">あなた (Вы)</span>
                <button
                  type="button"
                  onClick={() => speakJapanese(line1Student, { rate: 0.88 })}
                  aria-label="Послушать вашу первую реплику"
                  className="text-[#5C4B9E] hover:text-[#4B3C87] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="font-jp text-base sm:text-lg font-bold text-[#272042] leading-relaxed">
                はじめまして！ わたしは{' '}
                <span className="inline-block px-2.5 py-0.5 mx-0.5 rounded-md bg-white border border-[#5C4B9E] text-[#5C4B9E]">
                  {katakanaName}
                </span>
                です。どうぞ よろしく おねがいします。
              </p>
              {showRomaji && (
                <p className="text-xs text-[#5C4B9E]">
                  Hajimemashite! Watashi wa {katakanaName} desu. Douzo yoroshiku onegaishimasu.
                </p>
              )}
              <p className="text-xs text-[#4A4266]">
                Приятно познакомиться! Меня зовут {studentName.trim() || 'Анна'}. Прошу любить и жаловать!
              </p>
            </div>
          </div>

          {/* Turn 2: Takeda */}
          <div className="flex justify-start">
            <div className="max-w-lg rounded-2xl rounded-tl-sm bg-[#FAF8FD] border border-[#E4DCF4] p-4 space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#5E557A]">たけだ (Такеда)</span>
                <button
                  type="button"
                  onClick={() => speakJapanese(line2Partner, { rate: 0.88 })}
                  aria-label="Послушать вопрос о стране"
                  className="text-[#5C4B9E] hover:text-[#4B3C87] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="font-jp text-base sm:text-lg font-bold text-[#272042]">{line2Partner}</p>
              {showRomaji && <p className="text-xs text-[#5C4B9E]">Okuni wa dochira desu ka?</p>}
              <p className="text-xs text-[#5E557A]">Из какой вы страны?</p>
            </div>
          </div>

          {/* Turn 2: Student */}
          <div className="flex justify-end">
            <div className="max-w-lg rounded-2xl rounded-tr-sm bg-[#F3EFFB] border border-[#CFC2EE] p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#5C4B9E]">あなた (Вы)</span>
                <button
                  type="button"
                  onClick={() => speakJapanese(line2Student, { rate: 0.88 })}
                  aria-label="Послушать ответ о стране"
                  className="text-[#5C4B9E] hover:text-[#4B3C87] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="font-jp text-base sm:text-lg font-bold text-[#272042]">
                <span className="inline-block px-2.5 py-0.5 mr-1 rounded-md bg-white border border-[#5C4B9E] text-[#5C4B9E]">
                  {country.kana}
                </span>
                です。
              </p>
              {showRomaji && <p className="text-xs text-[#5C4B9E]">{country.romaji} desu.</p>}
              <p className="text-xs text-[#4A4266]">Страна: {country.ru}.</p>
            </div>
          </div>

          {/* Turn 3: Takeda */}
          <div className="flex justify-start">
            <div className="max-w-lg rounded-2xl rounded-tl-sm bg-[#FAF8FD] border border-[#E4DCF4] p-4 space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#5E557A]">たけだ (Такеда)</span>
                <button
                  type="button"
                  onClick={() => speakJapanese(line3Partner, { rate: 0.88 })}
                  aria-label="Послушать вопрос о профессии"
                  className="text-[#5C4B9E] hover:text-[#4B3C87] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="font-jp text-base sm:text-lg font-bold text-[#272042]">{line3Partner}</p>
              {showRomaji && <p className="text-xs text-[#5C4B9E]">Oshigoto wa nan desu ka? Gakusei desu ka?</p>}
              <p className="text-xs text-[#5E557A]">Кем вы работаете? Вы студент?</p>
            </div>
          </div>

          {/* Turn 3: Student */}
          <div className="flex justify-end">
            <div className="max-w-lg rounded-2xl rounded-tr-sm bg-[#F3EFFB] border border-[#CFC2EE] p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#5C4B9E]">あなた (Вы)</span>
                <button
                  type="button"
                  onClick={() => speakJapanese(line3Student, { rate: 0.88 })}
                  aria-label="Послушать ответ о профессии"
                  className="text-[#5C4B9E] hover:text-[#4B3C87] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              {job.id === 'gakusei' ? (
                <p className="font-jp text-base sm:text-lg font-bold text-[#272042]">
                  はい、
                  <span className="inline-block px-2.5 py-0.5 mx-0.5 rounded-md bg-white border border-[#5C4B9E] text-[#5C4B9E]">
                    がくせい
                  </span>
                  です。
                </p>
              ) : (
                <p className="font-jp text-base sm:text-lg font-bold text-[#272042] leading-relaxed">
                  いいえ、がくせいじゃないです。
                  <span className="inline-block px-2.5 py-0.5 mx-0.5 rounded-md bg-white border border-[#5C4B9E] text-[#5C4B9E]">
                    {job.kana}
                  </span>
                  です。
                </p>
              )}
              {showRomaji && (
                <p className="text-xs text-[#5C4B9E]">
                  {job.id === 'gakusei'
                    ? 'Hai, gakusei desu.'
                    : `Iie, gakusei janai desu. ${job.romaji} desu.`}
                </p>
              )}
              <p className="text-xs text-[#4A4266]">
                {job.id === 'gakusei' ? 'Да, я студент.' : `Нет, я не студент. Я ${job.ru}.`}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => speakJapanese(fullStudentIntro, { rate: 0.86 })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FCEBF2] hover:bg-[#F9DCE8] text-[#7A284B] text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Прослушать свой рассказ</span>
            </button>

            {speechSupported && (
              <button
                type="button"
                onClick={handleSpeakOwnIntro}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                  isListening
                    ? 'bg-[#D96B93] text-white'
                    : 'bg-[#5C4B9E] hover:bg-[#4B3C87] text-white'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isListening ? 'Говорите...' : 'Представиться вслух'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-sm font-semibold cursor-pointer"
            >
              <span>Завершить Урок 1</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {speechFeedback && (
            <div className="rounded-xl bg-[#FAF8FD] border border-[#E4DCF4] p-3.5 text-sm text-[#4A4266]">
              {speechFeedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
