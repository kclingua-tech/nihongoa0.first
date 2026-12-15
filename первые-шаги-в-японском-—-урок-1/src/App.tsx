import { useEffect, useState } from 'react';
import {
  COUNTRY_SPEAKING_PROMPTS,
  COUNTRY_VOCAB,
  JOB_SPEAKING_PROMPTS,
  JOB_VOCAB,
  LESSON_STAGES,
  LessonStageId,
} from './data/lessonData';
import { Header } from './components/Header';
import { LessonToolbar } from './components/LessonToolbar';
import { GrammarDesu } from './components/GrammarDesu';
import { WordbankSection } from './components/WordbankSection';
import { FlashcardsSection } from './components/FlashcardsSection';
import { MatchingQuiz } from './components/MatchingQuiz';
import { SpeakingPractice } from './components/SpeakingPractice';
import { GrammarJanai } from './components/GrammarJanai';
import { TrueFalsePractice } from './components/TrueFalsePractice';
import { FinalDialogue } from './components/FinalDialogue';
import { CongratulationsPage } from './components/CongratulationsPage';

const STORAGE_KEY = 'nihongo_lesson1_state_v1';

interface SavedProgress {
  currentStageId: LessonStageId;
  completedStages: LessonStageId[];
  studentName: string;
  showRomaji: boolean;
  soundEnabled: boolean;
}

function loadSavedProgress(): SavedProgress {
  const defaults: SavedProgress = {
    currentStageId: 'grammar-desu',
    completedStages: [],
    studentName: '',
    showRomaji: true,
    soundEnabled: true,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const validStage = LESSON_STAGES.some((s) => s.id === parsed.currentStageId);
    return {
      currentStageId: validStage && parsed.currentStageId ? parsed.currentStageId : defaults.currentStageId,
      completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      showRomaji: typeof parsed.showRomaji === 'boolean' ? parsed.showRomaji : true,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return defaults;
  }
}

export default function App() {
  const [initial] = useState<SavedProgress>(() => loadSavedProgress());
  const [currentStageId, setCurrentStageId] = useState<LessonStageId>(initial.currentStageId);
  const [completedStages, setCompletedStages] = useState<LessonStageId[]>(initial.completedStages);
  const [studentName, setStudentName] = useState<string>(initial.studentName);
  const [showRomaji, setShowRomaji] = useState<boolean>(initial.showRomaji);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initial.soundEnabled);

  useEffect(() => {
    try {
      const payload: SavedProgress = {
        currentStageId,
        completedStages,
        studentName,
        showRomaji,
        soundEnabled,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [currentStageId, completedStages, studentName, showRomaji, soundEnabled]);

  const currentStageIndex = LESSON_STAGES.findIndex((s) => s.id === currentStageId);
  const currentStage = LESSON_STAGES[currentStageIndex] ?? LESSON_STAGES[0];

  const navigateToStage = (stageId: LessonStageId) => {
    setCurrentStageId(stageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndAdvance = (stageId: LessonStageId, nextStageId?: LessonStageId) => {
    setCompletedStages((prev) => (prev.includes(stageId) ? prev : [...prev, stageId]));
    if (nextStageId) {
      navigateToStage(nextStageId);
    }
  };

  const handlePrimaryHeaderAction = () => {
    if (currentStageId === 'congratulations') {
      navigateToStage('grammar-desu');
      return;
    }
    const nextStage = LESSON_STAGES[currentStageIndex + 1];
    if (nextStage) {
      navigateToStage(nextStage.id);
    }
  };

  const handleRestartLesson = () => {
    setCompletedStages([]);
    navigateToStage('grammar-desu');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8FD] text-[#272042]">
      <Header
        activeChapter={currentStage.chapter}
        onSelectChapter={navigateToStage}
        onPrimaryAction={handlePrimaryHeaderAction}
        primaryLabel={currentStageId === 'congratulations' ? 'В начало' : 'Следующий шаг'}
      />

      <LessonToolbar
        currentStageId={currentStageId}
        completedStages={completedStages}
        showRomaji={showRomaji}
        onToggleRomaji={() => setShowRomaji((v) => !v)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        onSelectStage={navigateToStage}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {currentStageId === 'grammar-desu' && (
          <GrammarDesu
            studentName={studentName}
            onChangeStudentName={setStudentName}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            onCompleteStage={() => completeAndAdvance('grammar-desu', 'jobs-wordbank')}
          />
        )}

        {currentStageId === 'jobs-wordbank' && (
          <WordbankSection
            key="jobs-wordbank"
            title="Часть 1 · Словарь профессий"
            description="Изучите двенадцать профессий, послушайте произношение и примеры фраз"
            items={JOB_VOCAB}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="Перейти к карточкам"
            onCompleteStage={() => completeAndAdvance('jobs-wordbank', 'jobs-flashcards')}
          />
        )}

        {currentStageId === 'jobs-flashcards' && (
          <FlashcardsSection
            key="jobs-flashcards"
            title="Часть 1 · Карточки: Профессии"
            items={JOB_VOCAB}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="Перейти к игре на соответствие"
            onCompleteStage={() => completeAndAdvance('jobs-flashcards', 'jobs-matching')}
          />
        )}

        {currentStageId === 'jobs-matching' && (
          <MatchingQuiz
            key="jobs-matching"
            title="Часть 1 · Игра на соответствие: Профессии"
            items={JOB_VOCAB}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="К устной практике"
            onCompleteStage={() => completeAndAdvance('jobs-matching', 'jobs-speaking')}
          />
        )}

        {currentStageId === 'jobs-speaking' && (
          <SpeakingPractice
            key="jobs-speaking"
            title="Часть 1 · Практика по картинкам: Имена и профессии"
            description="Напишите и произнесите вслух, кто изображён на картинке и кем он работает"
            modelFormula="これは 〇〇さんです。〇〇さんは 〇〇です。"
            prompts={JOB_SPEAKING_PROMPTS}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="Перейти к Части 2: Страны"
            onCompleteStage={() => completeAndAdvance('jobs-speaking', 'countries-wordbank')}
          />
        )}

        {currentStageId === 'countries-wordbank' && (
          <WordbankSection
            key="countries-wordbank"
            title="Часть 2 · Словарь стран"
            description="Учимся называть девять стран и национальности по-японски"
            items={COUNTRY_VOCAB}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            extraTip={{
              title: 'Полезное правило: Страна + じん (人) = национальность',
              body: 'Например, ロシア (Roshia) → ロシアじん (roshiajin). А в коротком ответе на «Откуда вы?» можно сказать просто «ロシアです».',
              exampleJp: 'わたしは ロシアじんです。',
              exampleRu: 'Я из России.',
            }}
            nextButtonLabel="Перейти к карточкам стран"
            onCompleteStage={() => completeAndAdvance('countries-wordbank', 'countries-flashcards')}
          />
        )}

        {currentStageId === 'countries-flashcards' && (
          <FlashcardsSection
            key="countries-flashcards"
            title="Часть 2 · Карточки: Страны"
            items={COUNTRY_VOCAB}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="Перейти к игре на соответствие"
            onCompleteStage={() => completeAndAdvance('countries-flashcards', 'countries-matching')}
          />
        )}

        {currentStageId === 'countries-matching' && (
          <MatchingQuiz
            key="countries-matching"
            title="Часть 2 · Игра на соответствие: Страны"
            items={COUNTRY_VOCAB}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="К устной практике стран"
            onCompleteStage={() => completeAndAdvance('countries-matching', 'countries-speaking')}
          />
        )}

        {currentStageId === 'countries-speaking' && (
          <SpeakingPractice
            key="countries-speaking"
            title="Часть 2 · Практика по картинкам: Имена и страны"
            description="Посмотрите на героя и флаг страны, затем представьте человека самостоятельно"
            modelFormula="これは 〇〇さんです。〇〇さんは 〇〇じんです。"
            prompts={COUNTRY_SPEAKING_PROMPTS}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            nextButtonLabel="Перейти к Части 3: じゃないです"
            onCompleteStage={() => completeAndAdvance('countries-speaking', 'grammar-janai')}
          />
        )}

        {currentStageId === 'grammar-janai' && (
          <GrammarJanai
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            onCompleteStage={() => completeAndAdvance('grammar-janai', 'janai-practice')}
          />
        )}

        {currentStageId === 'janai-practice' && (
          <TrueFalsePractice
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            onCompleteStage={() => completeAndAdvance('janai-practice', 'final-dialogue')}
          />
        )}

        {currentStageId === 'final-dialogue' && (
          <FinalDialogue
            studentName={studentName}
            onChangeStudentName={setStudentName}
            showRomaji={showRomaji}
            soundEnabled={soundEnabled}
            onCompleteLesson={() => {
              setCompletedStages((prev): LessonStageId[] => {
                const withFinal: LessonStageId[] = prev.includes('final-dialogue')
                  ? prev
                  : [...prev, 'final-dialogue'];
                return withFinal.includes('congratulations')
                  ? withFinal
                  : [...withFinal, 'congratulations'];
              });
              navigateToStage('congratulations');
            }}
          />
        )}

        {currentStageId === 'congratulations' && (
          <CongratulationsPage
            studentName={studentName}
            showRomaji={showRomaji}
            onReviewDialogue={() => navigateToStage('final-dialogue')}
            onRestartLesson={handleRestartLesson}
          />
        )}
      </main>

      <footer className="border-t border-[#E5DDF5] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5E557A]">
          <span>はじめての にほんご · Урок 1: Знакомство (じこしょうかい)</span>
          <span>Озвучка и распознавание речи работают через встроенный японский синтезатор браузера</span>
        </div>
      </footer>
    </div>
  );
}
