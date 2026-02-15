"use client";

import React, { useState } from 'react';
import Wheel from '@/components/Wheel';
import ConfigPanel from '@/components/ConfigPanel';
import { parseCurrency } from '@/utils/currency';

export default function Home() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [segments, setSegments] = useState<string[]>([]);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [forcedIndex, setForcedIndex] = useState<number | null>(null);

  const handleSpin = () => {
    if (isSpinning) return;
    if (segments.length < 2) {
      alert("Cần ít nhất 2 ô giá trị để có thể quay!");
      return;
    }

    const validIndices: number[] = [];
    segments.forEach((val, idx) => {
      const numVal = parseCurrency(val);
      if (numVal <= 100000) {
        validIndices.push(idx);
      }
    });

    if (validIndices.length === 0) {
      alert("Cần ít nhất một ô dưới 100k để trúng giải!");
      return;
    }

    const randomIndex = validIndices[Math.floor(Math.random() * validIndices.length)];
    setForcedIndex(randomIndex);
    
    setIsSpinning(true);
    setLastResult(null);
  };

  const handleFinished = (winner: string) => {
    setIsSpinning(false);
    setLastResult(winner);
    setHistory(prev => [winner, ...prev].slice(0, 15));
    setForcedIndex(null);
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-start lg:justify-center p-4 sm:p-6 bg-[#020202] overflow-x-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary/10 blur-[150px] rounded-full pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-secondary/10 blur-[150px] rounded-full pointer-events-none animate-pulse animate-delay-1000"></div>

      <div className="z-10 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20 w-full max-w-[1400px]">
        
        <div className="flex flex-col items-center gap-2 lg:hidden mb-6">
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">
            Lucky Wheel
          </h1>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        </div>

        <div className="flex-[2] flex flex-col items-center gap-8 lg:gap-14 w-full">
          <header className="hidden lg:block relative text-center">
            <h1 className="text-7xl xl:text-8xl font-black italic tracking-tighter bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent uppercase drop-shadow-[0_0_30px_rgba(139,92,246,0.4)]">
              Lucky Wheel
            </h1>
            <div className="flex items-center justify-center gap-4 mt-6">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary/50"></span>
              <span className="text-primary text-[10px] uppercase font-bold tracking-[0.6em] animate-pulse">BIASED EDITION</span>
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary/50"></span>
            </div>
          </header>
          
          <div className="relative group p-4 sm:p-10">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-[60px] pointer-events-none animate-pulse"></div>
            <Wheel 
              segments={segments} 
              onFinished={handleFinished} 
              isSpinning={isSpinning}
              forcedTargetIndex={forcedIndex}
              onSpin={handleSpin}
            />
          </div>
        </div>

        <div className="w-full lg:w-auto lg:flex-1 flex justify-center items-start">
          <ConfigPanel 
            segments={segments}
            setSegments={setSegments}
            isSpinning={isSpinning}
            onSpin={handleSpin}
            history={history}
          />
        </div>
      </div>

      {lastResult && !isSpinning && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/98 backdrop-blur-3xl animate-in fade-in duration-700 cursor-pointer"
          onClick={() => setLastResult(null)}
        >
          <div className="relative flex flex-col items-center w-full max-w-lg px-6">
            <div className="absolute -inset-60 bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
            
            <div className="relative glass-morphism w-full px-10 py-16 border-white/10 border-2 shadow-[0_0_15px_rgba(139,92,246,0.2)] animate-in zoom-in slide-in-from-bottom-10 duration-500 ease-out text-center">
              <div className="text-primary/70 text-sm sm:text-base uppercase tracking-[0.8em] mb-8 font-black animate-in fade-in slide-in-from-bottom duration-700 delay-200">KẾT QUẢ CỦA BẠN</div>
              
              <div className="text-7xl sm:text-9xl font-black text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.6)] mb-12 animate-in zoom-in duration-700 delay-300">
                {lastResult}
              </div>
              
              <button 
                className="bg-gradient-to-r from-primary to-secondary text-white px-12 py-4 rounded-full font-black uppercase tracking-[0.3em] text-sm hover:scale-110 transition-transform active:scale-95 shadow-xl shadow-primary/20"
                onClick={(e) => { e.stopPropagation(); setLastResult(null); }}
              >
                NHẬN THƯỞNG
              </button>
            </div>
            
            <p className="mt-12 text-white/10 text-xs uppercase tracking-[0.5em] animate-bounce">Chạm để tiếp tục</p>
          </div>
        </div>
      )}

      <footer className="mt-12 lg:mt-24 flex flex-col items-center gap-4 text-white/5 text-center px-4 w-full">
        <div className="flex flex-wrap justify-center gap-6 lg:gap-12 text-[9px] uppercase tracking-[0.4em] font-medium opacity-50">
          <span>AI-Biased RNG</span>
          <span>Responsive Canvas</span>
          <span>Next.js 15+</span>
        </div>
        <div className="text-[10px] opacity-30 pb-10 uppercase tracking-[0.3em] font-light italic">Premium Gambling Simulation Engine</div>
      </footer>
    </main>
  );
}
