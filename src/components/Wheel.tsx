"use client";

import React, { useRef, useEffect, useState } from 'react';

interface WheelProps {
  segments: string[];
  onFinished: (winner: string) => void;
  isSpinning: boolean;
  forcedTargetIndex?: number | null;
  onSpin?: () => void;
}

const Wheel: React.FC<WheelProps> = ({ segments, onFinished, isSpinning, forcedTargetIndex, onSpin }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);
  const [canvasSize, setCanvasSize] = useState(500);
  const [pulse, setPulse] = useState(1);
  
  const colors = ['#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
  const secondaryColors = ['#7c3aed', '#db2777', '#0891b2', '#d97706', '#059669', '#dc2626'];

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      if (width < 640) setCanvasSize(Math.min(width - 40, 320));
      else if (width < 1024) setCanvasSize(400);
      else setCanvasSize(500);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (segments.length > 0) return;
    let startTime = performance.now();
    let frameId: number;
    const animatePulse = (time: number) => {
      const elapsed = time - startTime;
      setPulse(1 + 0.05 * Math.sin(elapsed / 500));
      frameId = requestAnimationFrame(animatePulse);
    };
    frameId = requestAnimationFrame(animatePulse);
    return () => cancelAnimationFrame(frameId);
  }, [segments.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 30;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (segments.length === 0) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.3)';
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 10]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(pulse, pulse);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#8b5cf6';
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(139, 92, 246, 0.5)';
      ctx.font = `bold ${canvasSize > 400 ? 20 : 14}px "Inter", sans-serif`;
      ctx.fillText("THÊM GIÁ TRỊ ĐỂ QUAY", 0, 0);
      ctx.restore();
      return;
    }

    const angleStep = (2 * Math.PI) / segments.length;

    segments.forEach((segment, i) => {
      const startAngle = i * angleStep + rotation;
      const endAngle = (i + 1) * angleStep + rotation;

      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      gradient.addColorStop(0.3, colors[i % colors.length]);
      gradient.addColorStop(1, secondaryColors[i % colors.length]);

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + angleStep / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      const baseFontSize = canvasSize > 400 ? (segments.length > 12 ? 10 : segments.length > 8 ? 13 : 18) : (segments.length > 10 ? 8 : 12);
      ctx.font = `bold ${baseFontSize}px "Inter", sans-serif`;
      const displayText = segment.length > 12 ? segment.substring(0, 10) + '..' : segment;
      ctx.fillText(displayText, radius - (canvasSize > 400 ? 40 : 25), baseFontSize / 3);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 5, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.5)';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX, centerY, canvasSize > 400 ? 30 : 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX, centerY, canvasSize > 400 ? 8 : 5, 0, 2 * Math.PI);
    ctx.fillStyle = '#1e1e2e';
    ctx.fill();

  }, [segments, rotation, canvasSize, pulse]);

  useEffect(() => {
    if (isSpinning && segments.length > 0) {
      const spinDuration = 7000;
      const startRotation = rotation;
      const indicatorAngle = (1.5 * Math.PI);
      const angleStep = (2 * Math.PI) / segments.length;

      let targetRotation;

      if (forcedTargetIndex !== undefined && forcedTargetIndex !== null) {
        const extraRotations = 8 + Math.floor(Math.random() * 4);
        const segmentOffset = angleStep / 2;
        const targetFinalAngle = (indicatorAngle - (forcedTargetIndex * angleStep) - segmentOffset + 20 * Math.PI) % (2 * Math.PI);
        const currentAngleNormalized = startRotation % (2 * Math.PI);
        let delta = targetFinalAngle - currentAngleNormalized;
        if (delta < 0) delta += 2 * Math.PI;
        targetRotation = startRotation + delta + (extraRotations * 2 * Math.PI);
      } else {
        const extraSpins = 8 + Math.random() * 6;
        targetRotation = startRotation + extraSpins * 2 * Math.PI;
      }

      const startTime = performance.now();
      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / spinDuration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 5);
        const currentRotation = startRotation + (targetRotation - startRotation) * easeOut;
        setRotation(currentRotation);
        if (progress < 1) requestAnimationFrame(animate);
        else {
          const finalRotationNormalized = (currentRotation % (2 * Math.PI));
          const winningIndex = Math.floor(((indicatorAngle - finalRotationNormalized + 4 * Math.PI) % (2 * Math.PI)) / ((2 * Math.PI) / segments.length));
          onFinished(segments[winningIndex]);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isSpinning, forcedTargetIndex]);

  return (
    <div 
      className={`relative flex justify-center items-center select-none ${isSpinning || segments.length < 2 ? 'cursor-default' : 'cursor-pointer active:scale-95 transition-transform'}`}
      onClick={() => !isSpinning && segments.length >= 2 && onSpin?.()}
    >
      <div 
        className="absolute border-[1px] border-white/5 rounded-full pointer-events-none"
        style={{ width: canvasSize + 60, height: canvasSize + 60 }}
      ></div>
      
      {segments.length > 0 && (
        <div className="absolute -top-6 z-20 flex flex-col items-center">
          <div className="w-0 h-0 border-l-[15px] sm:border-l-[20px] border-l-transparent border-r-[15px] sm:border-r-[20px] border-r-transparent border-t-[30px] sm:border-t-[40px] border-t-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"></div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        className="rounded-full shadow-[0_0_80px_rgba(139,92,246,0.3)] bg-black/20 backdrop-blur-lg"
      />
    </div>
  );
};

export default Wheel;
