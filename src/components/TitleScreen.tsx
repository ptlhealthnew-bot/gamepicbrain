import React from 'react';
import { Eye, Clock, Play, CheckCircle2 } from 'lucide-react';
import { GameMode } from '../data/questions';
import { PuzzleArtwork } from './PuzzleArtwork';

export interface BestScores {
  observation: number | null;
  memory: number | null;
}

interface TitleScreenProps {
  selectedMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  onStartGame: () => void;
  bestScores: BestScores;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedMode,
  onSelectMode,
  onStartGame,
  bestScores,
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
              แบบฝึกหัดบริหารสมอง ฝึกการสังเกต และฝึกความจำสำหรับผู้สูงอายุ
              จำนวนทั้งหมด 20 ข้อ
            </p>
            {(bestScores.observation !== null || bestScores.memory !== null) && (
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-[20px] font-semibold text-[#0F766E] tabular-nums">
                <span>สถิติคะแนนสูงสุด</span>
                {bestScores.observation !== null && (
                  <>
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                    <span>โหมดสังเกต {bestScores.observation} / 20</span>
                  </>
                )}
                {bestScores.memory !== null && (
                  <>
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                    <span>โหมดฝึกความจำ {bestScores.memory} / 20</span>
                  </>
                )}
              </div>
            )}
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

      {/* Mode Selection */}
      <section aria-labelledby="mode-heading" className="mb-8">
        <h2
          id="mode-heading"
          className="font-display text-[26px] font-bold text-[#1C1917] mb-5"
        >
          1. เลือกโหมดการเล่นที่ต้องการ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mode 1: Observation */}
          <button
            type="button"
            onClick={() => onSelectMode('observation')}
            aria-pressed={selectedMode === 'observation'}
            className={`text-left rounded-2xl p-6 sm:p-7 border-3 transition-colors focus-visible:outline-4 focus-visible:outline-[#0F766E] ${
              selectedMode === 'observation'
                ? 'bg-[#F0FDFA] border-[#0F766E] shadow-sm'
                : 'bg-white border-[#D6D3CD] hover:border-[#78716C]'
            }`}
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedMode === 'observation'
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#F5F5F4] text-[#44403C]'
                  }`}
                >
                  <Eye className="w-7 h-7" aria-hidden="true" />
                </div>
                <span className="font-display text-[26px] font-bold text-[#1C1917]">
                  โหมดสังเกต
                </span>
              </div>
              {selectedMode === 'observation' && (
                <CheckCircle2
                  className="w-8 h-8 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="text-[20px] text-[#44403C] leading-relaxed">
              เห็นภาพโจทย์ด้านบนตลอดเวลา แล้วค่อย ๆ
              เปรียบเทียบเพื่อเลือกภาพที่เหมือนกันทุกประการ
            </p>
          </button>

          {/* Mode 2: Memory */}
          <button
            type="button"
            onClick={() => onSelectMode('memory')}
            aria-pressed={selectedMode === 'memory'}
            className={`text-left rounded-2xl p-6 sm:p-7 border-3 transition-colors focus-visible:outline-4 focus-visible:outline-[#0F766E] ${
              selectedMode === 'memory'
                ? 'bg-[#F0FDFA] border-[#0F766E] shadow-sm'
                : 'bg-white border-[#D6D3CD] hover:border-[#78716C]'
            }`}
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedMode === 'memory'
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#F5F5F4] text-[#44403C]'
                  }`}
                >
                  <Clock className="w-7 h-7" aria-hidden="true" />
                </div>
                <span className="font-display text-[26px] font-bold text-[#1C1917]">
                  โหมดฝึกความจำ
                </span>
              </div>
              {selectedMode === 'memory' && (
                <CheckCircle2
                  className="w-8 h-8 text-[#0F766E] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="text-[20px] text-[#44403C] leading-relaxed">
              แสดงภาพโจทย์ให้จดจำ 4 วินาทีแล้วซ่อน
              จากนั้นให้เลือกภาพที่จำได้จาก 3 ตัวเลือก
            </p>
          </button>
        </div>
      </section>

      {/* Primary Start Button */}
      <div className="flex flex-col items-center gap-6 mb-10">
        <button
          type="button"
          onClick={onStartGame}
          className="w-full sm:w-auto min-w-[320px] min-h-[68px] px-10 py-4 rounded-2xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.99] text-white font-display text-[26px] font-bold inline-flex items-center justify-center gap-3 shadow-sm transition-all focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
        >
          <Play className="w-7 h-7 fill-current" aria-hidden="true" />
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
            ดูภาพโจทย์ต้นแบบขนาดใหญ่ด้านบน (ผลไม้ ดอกไม้ สิ่งของ หรือรูปทรงสีต่าง ๆ)
          </li>
          <li>
            กดเลือกภาพด้านล่าง 1 ภาพจาก 3 ตัวเลือก ที่เหมือนกันกับภาพต้นแบบทุกประการ
          </li>
          <li>
            หากตอบผิดสามารถลองเลือกใหม่ได้ทันที และสะสมคะแนนเมื่อตอบถูกตั้งแต่ครั้งแรกครบ 20 ข้อ
          </li>
        </ol>
      </section>
    </main>
  );
};
