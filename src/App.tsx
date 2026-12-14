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
import { TitleScreen, BestScores } from './components/TitleScreen';
import { QuizScreen } from './components/QuizScreen';
import { SummaryScreen, CategoryScore } from './components/SummaryScreen';
import { playVictorySound } from './utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

const STORAGE_KEY = 'senior_visual_match_best_scores_v1';

function loadBestScores(): BestScores {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { observation: null, memory: null };
    const parsed = JSON.parse(raw) as Partial<BestScores>;
    return {
      observation:
        typeof parsed.observation === 'number' ? parsed.observation : null,
      memory: typeof parsed.memory === 'number' ? parsed.memory : null,
    };
  } catch {
    return { observation: null, memory: null };
  }
}

function saveBestScores(scores: BestScores): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [mode, setMode] = useState<GameMode>('observation');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [firstTryResults, setFirstTryResults] = useState<boolean[]>([]);
  const [roundOptions, setRoundOptions] = useState<ShuffledOption[][]>([]);
  const [bestScores, setBestScores] = useState<BestScores>(() => loadBestScores());
  const [isNewBest, setIsNewBest] = useState<boolean>(false);

  const totalQuestions = PUZZLE_QUESTIONS.length;

  const score = useMemo(
    () => firstTryResults.filter(Boolean).length,
    [firstTryResults]
  );

  const startNewRound = useCallback(
    (targetMode: GameMode) => {
      const generatedOptions = PUZZLE_QUESTIONS.map(() =>
        createShuffledOptions()
      );
      setMode(targetMode);
      setRoundOptions(generatedOptions);
      setQuestionIndex(0);
      setFirstTryResults([]);
      setIsNewBest(false);
      setGameState('PLAYING');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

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
      const previousBest = bestScores[mode];
      const beatBest = previousBest === null || finalScore > previousBest;
      const updatedBest =
        previousBest === null ? finalScore : Math.max(previousBest, finalScore);

      if (beatBest) {
        const nextBestScores: BestScores = {
          ...bestScores,
          [mode]: updatedBest,
        };
        setBestScores(nextBestScores);
        saveBestScores(nextBestScores);
        setIsNewBest(previousBest !== null && finalScore > previousBest);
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
  }, [questionIndex, totalQuestions, firstTryResults, bestScores, mode, soundEnabled]);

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
        mode={mode}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onGoHome={handleGoHome}
      />

      <div className="flex-1">
        {gameState === 'TITLE_MENU' && (
          <TitleScreen
            selectedMode={mode}
            onSelectMode={setMode}
            onStartGame={() => startNewRound(mode)}
            bestScores={bestScores}
          />
        )}

        {gameState === 'PLAYING' && currentQuestion && (
          <QuizScreen
            key={currentQuestion.id}
            question={currentQuestion}
            questionIndex={questionIndex}
            totalQuestions={totalQuestions}
            mode={mode}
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
            mode={mode}
            bestScore={bestScores[mode] ?? score}
            isNewBest={isNewBest}
            categoryBreakdown={categoryBreakdown}
            onPlayAgain={() => startNewRound(mode)}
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
