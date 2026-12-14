import React from 'react';
import { Clock, Play } from 'lucide-react';
import { MEMORY_PREVIEW_SECONDS } from '../data/questions';
import { PuzzleArtwork } from './PuzzleArtwork';

interface TitleScreenProps {
  onStartGame: () => void;
  bestScore: number | null;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStartGame,
  bestScore,
}) => {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Intro Hero Banner */}
      <section className="bg-white border-2 border-[#D6D3CD] rounded-2xl p-6 sm:p-10 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-display text-[32px] sm:text-[42px] font-bold text-[#1C1917] leading-tight mb-4">
              เกมทายคู่ภาพ 1 ต่อ 3
            </h1>
            <p className="text-[22px] sm:text-[24px] text-[#44403C] leading-relaxed mb-4">
              แบบฝึกหัดบริหารสมอง ฝึกความจำสำหรับผู้สูงอายุ จำนวนทั้งหมด 20 ข้อ
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-[20px] font-semibold text-[#0F766E] tabular-nums">
              <span className="inline-flex items-center gap-2">
                <Clock className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span>โหมดฝึกความจำ (จำภาพ {MEMORY_PREVIEW_SECONDS} วินาที)</span>
              </span>
              {bestScore !== null && (
                <>
                  <span aria-hidden="true" className="text-[#A8A29E]">
                    ·
                  </span>
                  <span>สถิติคะแนนสูงสุด {bestScore} / 20</span>
                </>
              )}
            </div>
          </div>

          {/* Sample visual preview */}
          <div className="flex items-center gap-4 shrink-0" aria-hidden="true">
            <div className="w-32 h-32 sm:w-36 sm:h-36 bg-[#F7F5F0] border-2 border-[#D6D3CD] rounded-2xl p-3 flex items-center justify-center">
              <PuzzleArtwork artworkId="sunflower" variant="exact" />
            </div>
            <div className="w-32 h-32 sm:w-36 sm:h-36 bg-[#F7F5F0] border-2 border-[#D6D3CD] rounded-2xl p-3 flex items-center justify-center">
              <PuzzleArtwork artworkId="apple" variant="exact" />
            </div>
          </div>
        </div>
      </section>

      {/* Primary Start Button */}
      <div className="flex flex-col items-center gap-6 mb-10">
        <button
          type="button"
          onClick={onStartGame}
          className="w-full sm:w-auto min-w-[320px] min-h-[72px] px-12 py-5 rounded-2xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.99] text-white font-display text-[28px] font-bold inline-flex items-center justify-center gap-3 shadow-sm transition-all focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
        >
          <Play className="w-8 h-8 fill-current" aria-hidden="true" />
          <span>เริ่มเล่นเกม (20 ข้อ)</span>
        </button>
      </div>

      {/* Simple 3-step How to Play */}
      <section className="bg-white border-2 border-[#D6D3CD] rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-[24px] font-bold text-[#1C1917] mb-4">
          กติกาการเล่นง่าย ๆ
        </h2>
        <ol className="space-y-3 text-[20px] text-[#44403C] leading-relaxed list-decimal list-inside">
          <li>
            ดูภาพโจทย์ต้นแบบขนาดใหญ่ด้านบน และจดจำรายละเอียดไว้ภายใน {MEMORY_PREVIEW_SECONDS} วินาที
          </li>
          <li>
            เมื่อซ่อนภาพโจทย์แล้ว ให้กดเลือกภาพที่จำได้ 1 ภาพจาก 3 ตัวเลือกด้านล่าง
          </li>
          <li>
            หากตอบผิดสามารถลองเลือกใหม่ได้ทันที และสะสมคะแนนเมื่อตอบถูกตั้งแต่ครั้งแรกครบ 20 ข้อ
          </li>
        </ol>
      </section>
    </main>
  );
};
