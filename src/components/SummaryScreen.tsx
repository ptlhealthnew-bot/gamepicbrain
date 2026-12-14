import React from 'react';
import { Award, RotateCcw, Home, CheckCircle2 } from 'lucide-react';
import { GameMode, PuzzleCategory } from '../data/questions';

export interface CategoryScore {
  category: PuzzleCategory;
  correct: number;
  total: number;
}

interface SummaryScreenProps {
  score: number;
  totalQuestions: number;
  mode: GameMode;
  bestScore: number;
  isNewBest: boolean;
  categoryBreakdown: CategoryScore[];
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

function getEvaluationMessage(score: number): string {
  if (score >= 18) {
    return 'ยอดเยี่ยมมาก! สายตาและความจำของคุณเฉียบคมสุด ๆ';
  }
  if (score >= 14) {
    return 'เก่งมากครับ/ค่ะ สังเกตรายละเอียดได้แม่นยำดีมาก';
  }
  if (score >= 10) {
    return 'ทำได้ดีเลยครับ/ค่ะ ฝึกเล่นเป็นประจำจะยิ่งคล่องและจำแม่นขึ้น';
  }
  return 'เยี่ยมมากที่ตั้งใจเล่นจนครบ 20 ข้อ การฝึกสมองทุกวันช่วยให้สมองสดใสแข็งแรงครับ/ค่ะ';
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  score,
  totalQuestions,
  mode,
  bestScore,
  isNewBest,
  categoryBreakdown,
  onPlayAgain,
  onBackToMenu,
}) => {
  const modeLabel = mode === 'observation' ? 'โหมดสังเกต' : 'โหมดฝึกความจำ';
  const evaluationText = getEvaluationMessage(score);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <section className="bg-white border-2 border-[#D6D3CD] rounded-2xl p-6 sm:p-10 shadow-sm text-center animate-pop-in">
        <div className="w-20 h-20 rounded-full bg-[#F0FDF4] border-2 border-[#15803D] flex items-center justify-center mx-auto mb-5">
          <Award className="w-11 h-11 text-[#15803D]" aria-hidden="true" />
        </div>

        <h1 className="font-display text-[30px] sm:text-[38px] font-bold text-[#1C1917] mb-3">
          สรุปผลคะแนนการฝึกสมอง
        </h1>

        <p className="text-[22px] text-[#44403C] mb-6">
          คุณเล่นครบทั้ง {totalQuestions} ข้อใน{modeLabel}เรียบร้อยแล้ว
        </p>

        {/* Big Score Block */}
        <div className="bg-[#F7F5F0] border-2 border-[#D6D3CD] rounded-2xl py-7 px-6 mb-6 max-w-lg mx-auto">
          <p className="text-[20px] font-semibold text-[#44403C] mb-1">
            คะแนนรวม (ตอบถูกตั้งแต่ครั้งแรก)
          </p>
          <p className="font-display text-[52px] sm:text-[60px] font-bold text-[#0F766E] leading-none tabular-nums my-2">
            {score} / {totalQuestions}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[20px] font-semibold text-[#44403C] mt-3 tabular-nums">
            <span>สถิติสูงสุดในโหมดนี้: {bestScore} / {totalQuestions}</span>
            {isNewBest && (
              <>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#15803D] font-bold">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  <span>สถิติใหม่!</span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Encouraging Evaluation */}
        <p className="font-display text-[24px] font-semibold text-[#1C1917] max-w-2xl mx-auto leading-relaxed mb-8">
          {evaluationText}
        </p>

        {/* Category Breakdown */}
        <div className="border-t-2 border-[#E7E5E4] pt-7 mb-8 text-left">
          <h2 className="font-display text-[22px] font-bold text-[#1C1917] mb-4 text-center">
            ผลคะแนนแยกตามหมวดภาพ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categoryBreakdown.map((item) => (
              <div
                key={item.category}
                className="flex items-center justify-between bg-[#F7F5F0] border border-[#D6D3CD] rounded-xl px-5 py-4 text-[20px]"
              >
                <span className="font-semibold text-[#1C1917]">
                  หมวด{item.category}
                </span>
                <span className="font-bold text-[#0F766E] tabular-nums">
                  {item.correct} / {item.total} ข้อ
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Replay & Home Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full sm:w-auto min-w-[260px] min-h-[64px] px-8 py-4 rounded-2xl bg-[#0F766E] hover:bg-[#115E59] text-white font-display text-[24px] font-bold inline-flex items-center justify-center gap-3 shadow-sm transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-7 h-7" aria-hidden="true" />
            <span>เล่นซ้ำอีกครั้ง</span>
          </button>

          <button
            type="button"
            onClick={onBackToMenu}
            className="w-full sm:w-auto min-w-[260px] min-h-[64px] px-8 py-4 rounded-2xl bg-white hover:bg-[#F5F5F4] border-2 border-[#D6D3CD] text-[#1C1917] font-display text-[24px] font-bold inline-flex items-center justify-center gap-3 transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
          >
            <Home className="w-7 h-7 text-[#44403C]" aria-hidden="true" />
            <span>เปลี่ยนโหมดการเล่น</span>
          </button>
        </div>
      </section>
    </main>
  );
};
