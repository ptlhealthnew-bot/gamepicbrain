/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useCallback } from 'react';
import {
  GameMode,
  PUZZLE_QUESTIONS,
  PuzzleCategory,
  ShuffledOption,
  createShuffledOptions,
} from './data/questions';
import { GameHeader } from './components/GameHeader';
import { TitleScreen } from './components/TitleScreen';
import { QuizScreen } from './components/QuizScreen';
import { SummaryScreen, CategoryScore } from './components/SummaryScreen';
import { playVictorySound } from './utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

const STORAGE_KEY = 'senior_visual_match_best_scores_v1';
const MEMORY_MODE: GameMode = 'memory';

function loadBestMemoryScore(): number | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { memory?: unknown };
    return typeof parsed.memory === 'number' ? parsed.memory : null;
  } catch {
    return null;
  }
}

function saveBestMemoryScore(memoryScore: number): void {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...existing, memory: memoryScore })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [firstTryResults, setFirstTryResults] = useState<boolean[]>([]);
  const [roundOptions, setRoundOptions] = useState<ShuffledOption[][]>([]);
  const [bestScore, setBestScore] = useState<number | null>(() =>
    loadBestMemoryScore()
  );
  const [isNewBest, setIsNewBest] = useState<boolean>(false);

  const totalQuestions = PUZZLE_QUESTIONS.length;

  const score = useMemo(
    () => firstTryResults.filter(Boolean).length,
    [firstTryResults]
  );

  const startNewRound = useCallback(() => {
    const generatedOptions = PUZZLE_QUESTIONS.map(() =>
      createShuffledOptions()
    );
    setRoundOptions(generatedOptions);
    setQuestionIndex(0);
    setFirstTryResults([]);
    setIsNewBest(false);
    setGameState('PLAYING');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuestionSolved = useCallback(
    (wasFirstTry: boolean) => {
      setFirstTryResults((prev) => {
        if (prev.length > questionIndex) return prev;
        return [...prev, wasFirstTry];
      });
    },
    [questionIndex]
  );

  const handleNextQuestion = useCallback(() => {
    if (questionIndex + 1 >= totalQuestions) {
      const finalScore = firstTryResults.filter(Boolean).length;
      const beatBest = bestScore === null || finalScore > bestScore;
      const updatedBest =
        bestScore === null ? finalScore : Math.max(bestScore, finalScore);

      if (beatBest) {
        setBestScore(updatedBest);
        saveBestMemoryScore(updatedBest);
        setIsNewBest(bestScore !== null && finalScore > bestScore);
      } else {
        setIsNewBest(false);
      }

      playVictorySound(soundEnabled);
      setGameState('GAME_OVER');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setQuestionIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [questionIndex, totalQuestions, firstTryResults, bestScore, soundEnabled]);

  const handleGoHome = useCallback(() => {
    setGameState('TITLE_MENU');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const categoryBreakdown: CategoryScore[] = useMemo(() => {
    const categories: PuzzleCategory[] = [
      'ผลไม้',
      'ดอกไม้',
      'สิ่งของ',
      'รูปทรงเรขาคณิต',
    ];
    return categories.map((category) => {
      let total = 0;
      let correct = 0;
      PUZZLE_QUESTIONS.forEach((q, idx) => {
        if (q.category === category) {
          total += 1;
          if (firstTryResults[idx]) {
            correct += 1;
          }
        }
      });
      return { category, correct, total };
    });
  }, [firstTryResults]);

  const currentQuestion = PUZZLE_QUESTIONS[questionIndex];
  const currentOptions = roundOptions[questionIndex] ?? createShuffledOptions();

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1C1917] flex flex-col">
      <GameHeader
        isPlaying={gameState === 'PLAYING'}
        isSummary={gameState === 'GAME_OVER'}
        currentQuestionNumber={questionIndex + 1}
        totalQuestions={totalQuestions}
        score={score}
        mode={MEMORY_MODE}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onGoHome={handleGoHome}
      />

      <div className="flex-1">
        {gameState === 'TITLE_MENU' && (
          <TitleScreen
            onStartGame={startNewRound}
            bestScore={bestScore}
          />
        )}

        {gameState === 'PLAYING' && currentQuestion && (
          <QuizScreen
            key={currentQuestion.id}
            question={currentQuestion}
            questionIndex={questionIndex}
            totalQuestions={totalQuestions}
            mode={MEMORY_MODE}
            options={currentOptions}
            soundEnabled={soundEnabled}
            onQuestionSolved={handleQuestionSolved}
            onNextQuestion={handleNextQuestion}
            onGoHome={handleGoHome}
          />
        )}

        {gameState === 'GAME_OVER' && (
          <SummaryScreen
            score={score}
            totalQuestions={totalQuestions}
            mode={MEMORY_MODE}
            bestScore={bestScore ?? score}
            isNewBest={isNewBest}
            categoryBreakdown={categoryBreakdown}
            onPlayAgain={startNewRound}
            onBackToMenu={handleGoHome}
          />
        )}
      </div>

      <footer className="w-full bg-white border-t-2 border-[#D6D3CD] py-5 px-4 sm:px-6 text-center">
        <p className="text-[20px] font-medium text-[#44403C]">
          พัฒนาเกมส์โดย.. นายอดิศร ชุมคช กลุ่มงานสุขศึกษา โรงพยาบาลพัทลุง
        </p>
      </footer>
    </div>
  );
}
