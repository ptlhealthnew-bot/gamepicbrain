import React from 'react';
import { Volume2, VolumeX, Home } from 'lucide-react';
import { GameMode } from '../data/questions';

interface GameHeaderProps {
  isPlaying: boolean;
  isSummary: boolean;
  currentQuestionNumber: number;
  totalQuestions: number;
  score: number;
  mode: GameMode;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  isPlaying,
  isSummary,
  currentQuestionNumber,
  totalQuestions,
  score,
  mode,
  soundEnabled,
  onToggleSound,
  onGoHome,
}) => {
  return (
    <header className="w-full bg-white border-b-2 border-[#D6D3CD]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        {/* Zone 1: Brand Title */}
        <div className="font-display text-[22px] sm:text-[26px] font-bold text-[#1C1917] whitespace-nowrap shrink-0">
          เกมทายคู่ภาพ 1 ต่อ 3
        </div>

        {/* Zone 2: Clean unboxed tabular progress metadata during play */}
        {isPlaying && (
          <div className="flex items-center gap-4 text-[20px] sm:text-[22px] font-semibold text-[#44403C] tabular-nums">
            <span>
              ข้อที่ {currentQuestionNumber} / {totalQuestions}
            </span>
            <span aria-hidden="true" className="text-[#A8A29E]">
              ·
            </span>
            <span className="text-[#0F766E]">
              คะแนน {score} / {totalQuestions}
            </span>
            <span aria-hidden="true" className="hidden md:inline text-[#A8A29E]">
              ·
            </span>
            <span className="hidden md:inline text-[#44403C]">
              {mode === 'observation' ? 'โหมดสังเกต' : 'โหมดฝึกความจำ'}
            </span>
          </div>
        )}

        {/* Zone 3: Sound & Home Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'ปิดเสียงประกอบ' : 'เปิดเสียงประกอบ'}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl border-2 border-[#D6D3CD] bg-white text-[#1C1917] text-[20px] font-semibold hover:bg-[#F5F5F4] focus-visible:outline-4 focus-visible:outline-[#0F766E] transition-colors whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="w-6 h-6 text-[#0F766E]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-6 h-6 text-[#78716C]" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'เสียงเปิด' : 'เสียงปิด'}</span>
          </button>

          {(isPlaying || isSummary) && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl border-2 border-[#D6D3CD] bg-white text-[#1C1917] text-[20px] font-semibold hover:bg-[#F5F5F4] focus-visible:outline-4 focus-visible:outline-[#0F766E] transition-colors whitespace-nowrap shrink-0"
            >
              <Home className="w-6 h-6 text-[#44403C]" aria-hidden="true" />
              <span>กลับหน้าหลัก</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
