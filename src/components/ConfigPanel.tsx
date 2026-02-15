"use client";

import React, { useState, KeyboardEvent } from 'react';

interface ConfigPanelProps {
  segments: string[];
  setSegments: (segments: string[]) => void;
  isSpinning: boolean;
  onSpin: () => void;
  history: string[];
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ segments, setSegments, isSpinning, onSpin, history }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddSegment = () => {
    if (!inputValue.trim()) return;
    setSegments([...segments, inputValue.trim()]);
    setInputValue('');
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddSegment();
    }
  };

  const handleRemoveSegment = (index: number) => {
    if (segments.length <= 2) return;
    const newSegments = [...segments];
    newSegments.splice(index, 1);
    setSegments(newSegments);
  };

  return (
    <div className="glass-morphism p-4 sm:p-6 w-full max-w-sm sm:max-w-md flex flex-col gap-4 sm:gap-6 lg:max-h-[85vh]">
      <div className="flex flex-col gap-1 sm:gap-2 text-center lg:text-left">
        <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-primary">Cấu hình ô quay</h2>
        <p className="text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-widest font-medium">Nhấn Enter để thêm ô mới</p>
      </div>

      <div className="flex gap-1.5 sm:gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={isSpinning}
          placeholder="Nhập tiền (vd: 10k)..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 focus:outline-none focus:border-primary transition-colors text-xs sm:text-sm font-medium"
        />
        <button
          onClick={handleAddSegment}
          disabled={isSpinning || !inputValue.trim()}
          className="bg-primary hover:bg-primary/80 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all disabled:opacity-50"
        >
          Thêm
        </button>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto pr-2 custom-scrollbar min-h-[120px] max-h-[200px] lg:max-h-[300px]">
        {segments.map((segment, index) => (
          <div key={index} className="flex gap-2 items-center group animate-in slide-in-from-left duration-200">
            <div 
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[8px] sm:text-[9px] font-bold shadow-md"
              style={{ backgroundColor: ['#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'][index % 6] }}
            >
              {index + 1}
            </div>
            <div className="flex-1 bg-white/5 border border-white/5 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-300 truncate">
              {segment}
            </div>
            <button
              onClick={() => handleRemoveSegment(index)}
              disabled={isSpinning}
              className="text-gray-600 hover:text-red-500 p-2 transition-colors opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {history.length > 0 && (
        <div className="mt-1 pt-3 sm:pt-4 border-t border-white/5 hidden sm:block">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Lịch sử trúng giải</h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {history.map((h, i) => (
              <span key={i} className="bg-white/5 px-2 py-1 rounded text-[9px] text-gray-400 font-mono">
                {h}
              </span>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onSpin}
        disabled={isSpinning}
        className={`w-full py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl uppercase tracking-[0.2em] transition-all relative overflow-hidden group ${
          isSpinning 
          ? 'bg-gray-800 text-gray-500' 
          : 'bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] hover:bg-right transition-[background-position] duration-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] text-white'
        }`}
      >
        <span className="relative z-10">{isSpinning ? 'Đang quay...' : 'QUAY NGAY'}</span>
      </button>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.3);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default ConfigPanel;
