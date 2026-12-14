import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  EyeOff,
  Clock,
  Sparkles,
  RotateCcw,
  Home,
} from 'lucide-react';
import {
  GameMode,
  MEMORY_PREVIEW_SECONDS,
  PRAISE_MESSAGES,
  ENCOURAGEMENT_MESSAGES,
  PuzzleQuestion,
  ShuffledOption,
} from '../data/questions';
import { PuzzleArtwork } from './PuzzleArtwork';
import {
  playCorrectSound,
  playWrongSound,
  playHideCardSound,
} from '../utils/sound';

interface QuizScreenProps {
  question: PuzzleQuestion;
  questionIndex: number;
  totalQuestions: number;
  mode: GameMode;
  options: ShuffledOption[];
  soundEnabled: boolean;
  onQuestionSolved: (wasFirstTry: boolean) => void;
  onNextQuestion: () => void;
  onGoHome: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  question,
  questionIndex,
  totalQuestions,
  mode,
  options,
  soundEnabled,
  onQuestionSolved,
  onNextQuestion,
  onGoHome,
}) => {
  const [memorySecondsLeft, setMemorySecondsLeft] = useState<number>(
    mode === 'memory' ? MEMORY_PREVIEW_SECONDS : 0
  );
  const [isTargetVisible, setIsTargetVisible] = useState<boolean>(true);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [shakingIndex, setShakingIndex] = useState<number | null>(null);
  const [solvedIndex, setSolvedIndex] = useState<number | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [feedbackType, setFeedbackType] = useState<'neutral' | 'wrong' | 'correct'>('neutral');

  const solvedRef = useRef(false);

  // Reset per-question state when questionIndex or mode changes
  useEffect(() => {
    solvedRef.current = false;
    setWrongIndices([]);
    setShakingIndex(null);
    setSolvedIndex(null);
    setFeedbackType('neutral');
    setIsTargetVisible(true);

    if (mode === 'memory') {
      setMemorySecondsLeft(MEMORY_PREVIEW_SECONDS);
      setFeedbackMessage(
        `จดจำภาพด้านบนไว้ให้ดี (${MEMORY_PREVIEW_SECONDS} วินาที)`
      );
    } else {
      setMemorySecondsLeft(0);
      setFeedbackMessage('เลือกภาพด้านล่างที่เหมือนกับภาพด้านบนทุกประการ');
    }
  }, [questionIndex, mode]);

  // Memory mode 4-second countdown timer
  useEffect(() => {
    if (mode !== 'memory' || memorySecondsLeft <= 0 || solvedIndex !== null) {
      return;
    }

    const timer = window.setTimeout(() => {
      const next = memorySecondsLeft - 1;
      setMemorySecondsLeft(next);
      if (next <= 0) {
        setIsTargetVisible(false);
        playHideCardSound(soundEnabled);
        setFeedbackMessage('ซ่อนภาพโจทย์แล้ว! เลือกภาพที่ตรงกับภาพเมื่อครู่');
      } else {
        setFeedbackMessage(`จดจำภาพด้านบนไว้ให้ดี (${next} วินาที)`);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [mode, memorySecondsLeft, solvedIndex, soundEnabled]);

  const isWaitingToMemorize = mode === 'memory' && memorySecondsLeft > 0;
  const isSolved = solvedIndex !== null;

  const handleSelectOption = useCallback(
    (idx: number) => {
      if (isWaitingToMemorize || isSolved) return;

      const chosen = options[idx];
      if (!chosen) return;

      if (chosen.isCorrect) {
        const wasFirstTry = wrongIndices.length === 0;
        solvedRef.current = true;
        setSolvedIndex(idx);
        setIsTargetVisible(true); // Reveal target again in memory mode so player sees the match
        setFeedbackType('correct');
        const praise = PRAISE_MESSAGES[questionIndex % PRAISE_MESSAGES.length];
        setFeedbackMessage(praise);
        playCorrectSound(soundEnabled);
        onQuestionSolved(wasFirstTry);
      } else {
        // Trigger gentle shake on the clicked card
        setShakingIndex(null);
        window.requestAnimationFrame(() => {
          setShakingIndex(idx);
        });
        window.setTimeout(() => {
          setShakingIndex((prev) => (prev === idx ? null : prev));
        }, 460);

        setWrongIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
        setFeedbackType('wrong');
        const msg =
          ENCOURAGEMENT_MESSAGES[
            (wrongIndices.length + questionIndex) % ENCOURAGEMENT_MESSAGES.length
          ];
        setFeedbackMessage(msg);
        playWrongSound(soundEnabled);
      }
    },
    [
      isWaitingToMemorize,
      isSolved,
      options,
      wrongIndices.length,
      questionIndex,
      soundEnabled,
      onQuestionSolved,
    ]
  );

  // Keyboard shortcuts (1, 2, 3 to pick option; Enter/Space for next question when solved)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') handleSelectOption(0);
      else if (e.key === '2') handleSelectOption(1);
      else if (e.key === '3') handleSelectOption(2);
      else if ((e.key === 'Enter' || e.key === ' ') && isSolved) {
        e.preventDefault();
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelectOption, isSolved, onNextQuestion]);

  const progressPercent = ((questionIndex + (isSolved ? 1 : 0)) / totalQuestions) * 100;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7">
      {/* Calm Progress Bar */}
      <div className="mb-5">
        <div
          className="w-full h-3.5 bg-[#E7E5E4] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`ความคืบหน้าข้อที่ ${questionIndex + 1} จาก ${totalQuestions}`}
        >
          <div
            className="h-full bg-[#0F766E] transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* TOP ZONE: Large Target Image */}
      <section aria-label="ภาพโจทย์ต้นแบบ" className="flex flex-col items-center mb-5">
        <div className="w-full max-w-md bg-white border-2 border-[#D6D3CD] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col items-center">
          <div className="w-full flex items-center justify-between gap-3 mb-3 text-[20px] font-semibold text-[#44403C]">
            <span>ภาพโจทย์ต้นแบบ</span>
            <span className="text-[#0F766E]">{question.category}</span>
          </div>

          {/* Image Frame or Hidden Memory Cover */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 bg-[#F7F5F0] border-2 border-[#E7E5E4] rounded-2xl p-3 flex items-center justify-center relative">
            {isTargetVisible ? (
              <PuzzleArtwork
                artworkId={question.artworkId}
                variant="exact"
                className="w-full h-full animate-pop-in"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center px-4">
                <EyeOff
                  className="w-14 h-14 text-[#0F766E] mb-3"
                  aria-hidden="true"
                />
                <p className="font-display text-[22px] font-bold text-[#1C1917] leading-snug">
                  ซ่อนภาพโจทย์แล้ว
                </p>
                <p className="text-[20px] text-[#44403C] mt-1">
                  เลือกภาพที่จำได้ด้านล่าง
                </p>
              </div>
            )}
          </div>

          <div className="mt-3 text-center">
            <p className="font-display text-[22px] font-bold text-[#1C1917]">
              ข้อที่ {questionIndex + 1} : {question.title}
            </p>

            {/* Memory Mode 4-second countdown bar */}
            {isWaitingToMemorize && (
              <div className="mt-3 w-full min-w-[260px]">
                <div className="flex items-center justify-center gap-2 text-[20px] font-bold text-[#B45309] tabular-nums mb-2">
                  <Clock className="w-6 h-6" aria-hidden="true" />
                  <span>จำภาพนี้ใน {memorySecondsLeft} วินาที</span>
                </div>
                <div className="w-full h-3 bg-[#FEF3C7] rounded-full overflow-hidden border border-[#F59E0B]">
                  <div
                    className="h-full bg-[#D97706] transition-all duration-1000 ease-linear"
                    style={{
                      width: `${(memorySecondsLeft / MEMORY_PREVIEW_SECONDS) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FEEDBACK & NEXT BUTTON BANNER */}
      <section aria-live="polite" className="mb-6">
        {feedbackType === 'correct' && (
          <div className="bg-[#F0FDF4] border-3 border-[#15803D] rounded-2xl p-5 flex items-center justify-center gap-4 text-center sm:text-left animate-pop-in">
            <CheckCircle2
              className="w-12 h-12 text-[#15803D] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-[24px] font-bold text-[#14532D]">
                {feedbackMessage}
              </p>
              <p className="text-[20px] text-[#166534]">
                {wrongIndices.length === 0
                  ? 'ได้รับ 1 คะแนน (ตอบถูกตั้งแต่ครั้งแรก) กดปุ่ม "ข้อถัดไป" ด้านล่างได้เลย'
                  : 'ยอดเยี่ยมมาก กดปุ่ม "ข้อถัดไป" ด้านล่างเพื่อเล่นต่อ'}
              </p>
            </div>
          </div>
        )}

        {feedbackType === 'wrong' && (
          <div className="bg-[#FEF2F2] border-2 border-[#DC2626] rounded-2xl p-4 sm:p-5 flex items-center gap-4">
            <RotateCcw
              className="w-9 h-9 text-[#B91C1C] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-[22px] font-bold text-[#991B1B]">
                {feedbackMessage}
              </p>
              <p className="text-[20px] text-[#7F1D1D]">
                คำใบ้: {question.hintClue}
              </p>
            </div>
          </div>
        )}

        {feedbackType === 'neutral' && (
          <div className="bg-white border-2 border-[#D6D3CD] rounded-2xl p-4 flex items-center justify-center gap-3 text-center">
            <Sparkles className="w-6 h-6 text-[#0F766E] shrink-0" aria-hidden="true" />
            <p className="text-[22px] font-semibold text-[#1C1917]">
              {feedbackMessage}
            </p>
          </div>
        )}
      </section>

      {/* BOTTOM ZONE: 3 Horizontal Answer Choices */}
      <section aria-label="ตัวเลือกคำตอบ 3 ภาพ">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {options.map((option, idx) => {
            const isThisCorrect = solvedIndex === idx;
            const isThisWrong = wrongIndices.includes(idx);
            const isThisShaking = shakingIndex === idx;
            const isDimmedByOtherWin = isSolved && !isThisCorrect;

            let cardStyle =
              'bg-white border-3 border-[#D6D3CD] hover:border-[#0F766E] hover:bg-[#F0FDFA]/40';
            if (isWaitingToMemorize) {
              cardStyle = 'bg-[#F5F5F4] border-2 border-[#D6D3CD] cursor-not-allowed';
            } else if (isThisCorrect) {
              cardStyle = 'bg-[#F0FDF4] border-4 border-[#15803D] shadow-md';
            } else if (isThisWrong) {
              cardStyle = 'bg-[#FEF2F2] border-3 border-[#DC2626] opacity-80';
            } else if (isDimmedByOtherWin) {
              cardStyle = 'bg-white border-2 border-[#E7E5E4] opacity-45';
            }

            return (
              <button
                key={`${question.id}-${option.variant}`}
                type="button"
                disabled={isWaitingToMemorize || isSolved}
                onClick={() => handleSelectOption(idx)}
                aria-label={`ตัวเลือกที่ ${idx + 1}`}
                className={`relative rounded-2xl p-5 flex flex-col items-center justify-between transition-all focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] min-h-[240px] sm:min-h-[270px] ${cardStyle} ${
                  isThisShaking ? 'animate-gentle-shake' : ''
                }`}
              >
                {/* Top Option Number & State Icon */}
                <div className="w-full flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-display text-[22px] font-bold ${
                      isThisCorrect
                        ? 'text-[#15803D]'
                        : isThisWrong
                        ? 'text-[#B91C1C]'
                        : 'text-[#44403C]'
                    }`}
                  >
                    ภาพที่ {idx + 1}
                  </span>

                  {isThisCorrect && (
                    <span className="inline-flex items-center gap-1.5 text-[#15803D] font-display text-[22px] font-bold">
                      <CheckCircle2 className="w-9 h-9 fill-[#DCFCE7]" aria-hidden="true" />
                      <span>ถูกต้อง</span>
                    </span>
                  )}

                  {isThisWrong && !isThisCorrect && (
                    <span className="inline-flex items-center gap-1.5 text-[#B91C1C] font-display text-[20px] font-bold">
                      <XCircle className="w-7 h-7" aria-hidden="true" />
                      <span>ไม่ใช่ภาพนี้</span>
                    </span>
                  )}
                </div>

                {/* Artwork Area */}
                <div className="w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
                  {isWaitingToMemorize ? (
                    <div className="flex flex-col items-center justify-center text-center text-[#57534E]">
                      <Clock className="w-10 h-10 mb-2 text-[#78716C]" aria-hidden="true" />
                      <span className="text-[20px] font-semibold">
                        รอชมภาพโจทย์...
                      </span>
                    </div>
                  ) : (
                    <PuzzleArtwork
                      artworkId={question.artworkId}
                      variant={option.variant}
                      className="w-full h-full animate-pop-in"
                    />
                  )}
                </div>

                {/* Large checkmark overlay when correct */}
                {isThisCorrect && (
                  <div
                    className="mt-2 font-display text-[20px] font-bold text-[#15803D]"
                    aria-hidden="true"
                  >
                    เหมือนกันทุกประการ
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Action Row: Cancel & Next Question aligned together */}
      <div className="mt-8 flex flex-col-reverse sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="w-full sm:w-auto min-w-[200px] min-h-[60px] px-8 py-3.5 rounded-xl bg-white hover:bg-[#F5F5F4] border-2 border-[#D6D3CD] text-[#1C1917] font-display text-[22px] font-semibold inline-flex items-center justify-center gap-3 transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
        >
          <Home className="w-6 h-6 text-[#44403C]" aria-hidden="true" />
          <span>ยกเลิก</span>
        </button>

        {isSolved && (
          <button
            type="button"
            onClick={onNextQuestion}
            className="w-full sm:w-auto min-w-[240px] min-h-[60px] px-8 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-display text-[22px] font-bold inline-flex items-center justify-center gap-3 shadow-sm transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] whitespace-nowrap shrink-0 animate-pop-in"
          >
            <span>
              {questionIndex + 1 >= totalQuestions
                ? 'ดูสรุปผลคะแนน'
                : 'ข้อถัดไป'}
            </span>
            <ArrowRight className="w-7 h-7" aria-hidden="true" />
          </button>
        )}
      </div>
    </main>
  );
};
