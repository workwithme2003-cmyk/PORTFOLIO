/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import ScanlineOverlay from './ScanlineOverlay';
import { bootSequence, portfolioContact } from '../data';
import { retroAudio } from '../utils/audio';

interface CRTComputerProps {
  onZoomComplete: (complete: boolean) => void;
}

export default function CRTComputer({ onZoomComplete }: CRTComputerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [bootProgress, setBootProgress] = useState<number>(0);
  const [typedCommand, setTypedCommand] = useState<string>('');
  const [powerOn, setPowerOn] = useState<boolean>(false);
  const [isFloppyActive, setIsFloppyActive] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const lastCharCountRef = useRef<number>(0);
  const audioTriggered = useRef({ power: false, seek: false, end: false });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.75, 1], [1, 3.5, 4.5]);
  const yTranslate = useTransform(scrollYProgress, [0, 0.75, 1], ['0%', '15%', '15%']);
  const accessoriesOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const accessoriesY = useTransform(scrollYProgress, [0, 0.25], [0, 50]);
  const introCueOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      // 1. Power On
      if (latest >= 0.15) {
        setPowerOn(true);
        if (!audioTriggered.current.power && !isMuted) {
          retroAudio.playBeep(440, 0.15);
          setTimeout(() => retroAudio.playBeep(880, 0.25), 150);
          audioTriggered.current.power = true;
        }
      } else {
        setPowerOn(false);
        setBootProgress(0);
        setTypedCommand('');
        lastCharCountRef.current = 0;
        audioTriggered.current.power = false;
        audioTriggered.current.seek = false;
      }

      // 2. Typing boot command
      const fullCommand = 'C:\\> run akhil_portfolio.bat';
      if (latest >= 0.18 && latest < 0.35) {
        const ratio = (latest - 0.18) / (0.35 - 0.18);
        const charsToShow = Math.floor(fullCommand.length * ratio);
        setTypedCommand(fullCommand.substring(0, charsToShow));
        if (!isMuted && charsToShow > lastCharCountRef.current) {
          retroAudio.playKey();
        }
        lastCharCountRef.current = charsToShow;
      } else if (latest >= 0.35) {
        setTypedCommand(fullCommand);
        lastCharCountRef.current = fullCommand.length;
      }

      // 3. Floppy seek state
      const seeking = latest >= 0.35 && latest < 0.45;
      setIsFloppyActive(seeking);
      if (seeking && !audioTriggered.current.seek && !isMuted) {
        retroAudio.playFloppySeek();
        audioTriggered.current.seek = true;
      }

      // 4. BIOS boot log progression
      if (latest >= 0.38 && latest < 0.72) {
        const ratio = (latest - 0.38) / (0.72 - 0.38);
        const steps = Math.floor(bootSequence.length * ratio);
        setBootProgress(Math.min(steps, bootSequence.length));
      } else if (latest >= 0.72) {
        setBootProgress(bootSequence.length);
      } else {
        setBootProgress(0);
      }

      // 5. Notify parent when zoom completes
      if (latest >= 0.95) {
        onZoomComplete(true);
        if (!audioTriggered.current.end && !isMuted) {
          retroAudio.playBeep(600, 0.35);
          audioTriggered.current.end = true;
        }
      } else {
        onZoomComplete(false);
        audioTriggered.current.end = false;
      }
    });
  }, [scrollYProgress, onZoomComplete, isMuted]);

  const handleToggleAudio = () => {
    const nextState = retroAudio.toggle();
    setIsMuted(!nextState);
  };

  const handleSkipIntro = () => {
    const target = document.getElementById('main-terminal-portfolio-view');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth || 400);
    let height = (canvas.height = canvas.offsetHeight || 300);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const alphabet =
      'アァカサタナハマヤャラワガザダバパイィウゥエェオォキシチニヒミリヰギジヂビピウゥクスツヌフムユュルヲグズヅブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ+-*/=<>_!@#%'.split(
        ''
      );

    const fontSize = 10;
    const columns = Math.floor(width / fontSize);
    const rainDrops: number[] = Array(Math.max(columns, 1)).fill(1);

    const stars = Array.from({ length: 140 }, () => ({
      x: (Math.random() - 0.5) * 600,
      y: (Math.random() - 0.5) * 600,
      z: Math.random() * 800 + 200,
      char: alphabet[Math.floor(Math.random() * alphabet.length)],
      color: `rgba(0, ${Math.floor(150 + Math.random() * 105)}, 0, `,
    }));

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 8, 5, 0.16)';
      ctx.fillRect(0, 0, width, height);

      const currentScroll = scrollYProgress.get();

      if (currentScroll >= 0.35 && currentScroll < 0.7) {
        ctx.font = `${fontSize}px monospace`;
        for (let i = 0; i < rainDrops.length; i++) {
          const text = alphabet[Math.floor(Math.random() * alphabet.length)];
          const x = i * fontSize;
          const y = rainDrops[i] * fontSize;

          ctx.fillStyle = Math.random() > 0.95 ? '#ffffff' : '#00cc44';
          ctx.fillText(text, x, y);

          if (y > height && Math.random() > 0.975) {
            rainDrops[i] = 0;
          }
          rainDrops[i]++;
        }
      }

      if (currentScroll >= 0.7) {
        ctx.fillStyle = `rgba(0, 0, 0, ${0.15 + (currentScroll - 0.7) * 0.4})`;
        ctx.fillRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;
        const zoomSpeed = 12 + (currentScroll - 0.7) * 40;

        stars.forEach((star) => {
          star.z -= zoomSpeed;
          if (star.z <= 0) {
            star.z = 1000;
            star.x = (Math.random() - 0.5) * 600;
            star.y = (Math.random() - 0.5) * 600;
          }

          const k = 400 / star.z;
          const px = star.x * k + cx;
          const py = star.y * k + cy;

          if (px >= 0 && px < width && py >= 0 && py < height) {
            const size = Math.max(1, Math.floor(12 * k));
            const opacity = Math.min(1, (1000 - star.z) / 400);
            ctx.fillStyle = `${star.color}${opacity})`;
            ctx.font = `${size}px monospace`;
            ctx.fillText(star.char, px, py);
          }

          if (Math.random() > 0.9) {
            star.char = alphabet[Math.floor(Math.random() * alphabet.length)];
          }
        });
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollYProgress]);

  return (
    <div
      id="retro-computer-zoom-container"
      ref={containerRef}
      className="relative w-full h-[290vh] bg-[#f0ede6] flex flex-col items-center justify-start overflow-clip"
    >
      <div
        id="computer-viewport"
        className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Top Controls Bar */}
        <div className="absolute top-5 right-5 left-5 z-50 flex items-center justify-between gap-3">
          <button
            id="skip-intro-btn"
            onClick={handleSkipIntro}
            className="cursor-pointer inline-flex items-center gap-1.5 bg-stone-900 text-[#faf8f5] hover:bg-stone-800 px-3.5 py-2 rounded-full text-[11px] font-mono font-semibold tracking-wide shadow-sm transition-colors"
          >
            SKIP INTRO <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <div
            id="audio-controls"
            className="flex items-center gap-2.5 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-stone-200/80 shadow-sm"
          >
            <span className="text-[11px] text-stone-500 font-sans tracking-wide hidden sm:inline">
              Synth Audio
            </span>
            <button
              id="toggle-synth-audio-btn"
              onClick={handleToggleAudio}
              className={`cursor-pointer px-3 py-1 rounded-full text-[11px] font-mono transition-all duration-300 ${
                isMuted
                  ? 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                  : 'bg-green-700 text-white shadow-sm font-bold'
              }`}
            >
              {isMuted ? 'OFF' : 'ON'}
            </button>
          </div>
        </div>

        {/* Intro Heading & Scroll Cue */}
        <motion.div
          id="scroll-directions"
          className="absolute top-20 sm:top-24 left-1/2 -translate-x-1/2 z-40 text-center flex flex-col items-center gap-1.5 px-4 w-full max-w-xl"
          style={{ opacity: introCueOpacity }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-stone-500 font-semibold">
            Interactive Portfolio Workstation
          </span>
          <h1 className="font-sans-grotesk text-xl sm:text-2xl font-bold text-stone-800 tracking-tight">
            {portfolioContact.name}
          </h1>
          <p className="text-xs font-mono text-stone-500">
            Scroll down to boot system — or click <span className="font-semibold text-stone-700">Skip Intro</span>
          </p>
          <div className="w-1 h-7 bg-stone-300 rounded-full overflow-hidden mt-1 relative">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-stone-700 rounded-full animate-bounce" />
          </div>
        </motion.div>

        {/* The 3D-Like Retro Computer */}
        <motion.div
          id="retro-computer-chassis"
          style={{ scale, y: yTranslate }}
          className="relative w-[340px] sm:w-[380px] h-[340px] flex flex-col items-center justify-center transition-shadow mt-10"
        >
          {/* Main Beige Macintosh Body Casing */}
          <div className="relative w-full h-[310px] bg-gradient-to-b from-[#e8e4db] via-[#dfdacf] to-[#cfc8bc] rounded-3xl border-t border-white/40 shadow-2xl flex flex-col items-center pt-5 pb-4 px-6 border-b-[6px] border-b-stone-400/80">
            {/* Dark Bezel surrounding screen */}
            <div className="relative w-full h-[210px] bg-gradient-to-b from-[#5c564c] to-[#453f36] rounded-2xl border-2 border-stone-300/40 p-4 shadow-inner flex items-center justify-center">
              {/* Actual CRT glass Screen surface */}
              <div
                id="crt-monitor-screen"
                className={`relative w-full h-full rounded-lg overflow-hidden transition-all duration-500 shadow-inner ${
                  powerOn ? 'bg-[#050805]' : 'bg-[#2b2b2a]'
                }`}
              >
                <canvas
                  id="crt-code-rain-canvas"
                  ref={canvasRef}
                  className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
                    powerOn ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {powerOn && (
                  <div
                    id="system-terminal-screen"
                    className="absolute inset-0 p-3 flex flex-col text-left font-mono leading-tight select-none pointer-events-none"
                  >
                    <div className="text-[9px] text-[#39ff14] glow-green font-semibold">
                      {typedCommand}
                      <span className="animate-[blink_1s_infinite] ml-1">_</span>
                    </div>

                    {bootProgress > 0 && (
                      <div
                        id="bios-logs-scroll"
                        className="flex flex-col gap-0.5 mt-2 overflow-hidden text-[7px]"
                        style={{ maxHeight: '120px' }}
                      >
                        {bootSequence.slice(0, bootProgress).map((step, idx) => (
                          <div
                            key={idx}
                            className={`${
                              step.type === 'success'
                                ? 'text-green-400'
                                : step.type === 'warning'
                                  ? 'text-amber-400'
                                  : step.type === 'error'
                                    ? 'text-red-400'
                                    : 'text-stone-300'
                            }`}
                          >
                            {step.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <ScanlineOverlay
                  id="computer-screen-overlay"
                  className={powerOn ? 'opacity-100' : 'opacity-20'}
                  glowColor={powerOn ? 'rgba(0, 255, 102, 0.15)' : 'rgba(0,0,0,0)'}
                />
              </div>
            </div>

            {/* Badge & Floppy slot */}
            <div className="w-full mt-3 flex justify-between items-center px-2">
              <div className="flex gap-0.5 items-center">
                <div className="w-1.5 h-4 bg-[#ff4b4b] rounded-xs opacity-80" />
                <div className="w-1.5 h-4 bg-[#ffa834] rounded-xs opacity-80" />
                <div className="w-1.5 h-4 bg-[#ffe83c] rounded-xs opacity-80" />
                <div className="w-1.5 h-4 bg-[#41d636] rounded-xs opacity-80" />
                <div className="w-1.5 h-4 bg-[#3da4ff] rounded-xs opacity-80" />
              </div>

              <div className="relative w-32 sm:w-36 h-3 bg-gradient-to-b from-stone-800 to-stone-900 rounded-sm border border-stone-500/30 flex items-center justify-end px-1.5">
                <div
                  className={`w-1 h-1 rounded-full transition-colors duration-200 ${
                    isFloppyActive
                      ? 'bg-red-500 animate-ping'
                      : powerOn
                        ? 'bg-red-900/60'
                        : 'bg-transparent'
                  }`}
                />
              </div>

              <div className="flex items-center gap-1">
                <span className="text-[6px] font-sans text-stone-500 font-bold uppercase tracking-wide">
                  PWR
                </span>
                <div
                  className={`w-2 h-2 rounded-full border border-stone-400/40 transition-all duration-300 ${
                    powerOn ? 'bg-green-500 shadow-xs shadow-green-500/50' : 'bg-stone-500/40'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Stand */}
          <div className="w-[160px] sm:w-[180px] h-[30px] bg-gradient-to-b from-[#b3aca1] to-[#999287] rounded-b-xl border-x border-b border-black/15 shadow-md -mt-1" />

          {/* Keyboard & Mouse */}
          <motion.div
            id="retro-computer-accessories"
            style={{ opacity: accessoriesOpacity, y: accessoriesY }}
            className="absolute -bottom-32 w-[340px] sm:w-[420px] h-28 flex justify-between items-end px-2 sm:px-4"
          >
            <div className="w-[250px] sm:w-[300px] h-20 bg-gradient-to-b from-[#e1ddd3] via-[#ccc5b7] to-[#bfae9b] rounded-xl border border-stone-300 shadow-md flex flex-col justify-between p-1.5 border-b-[4px] border-b-stone-400">
              <div className="grid grid-cols-12 gap-0.5 h-full">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-[#edeae2] rounded-xs border-b border-stone-400 flex items-center justify-center text-[5px] font-mono text-stone-500"
                  />
                ))}
              </div>
            </div>

            <div className="w-[56px] sm:w-[60px] h-12 bg-gradient-to-b from-[#e1ddd3] via-[#ccc5b7] to-[#b3a897] rounded-xl border border-stone-300 shadow-md relative flex flex-col border-b-[3px] border-b-stone-400">
              <div className="w-full h-[18px] border-b border-stone-400 flex">
                <div className="w-1/2 h-full border-r border-stone-300" />
              </div>
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#ff4b4b] rounded-full opacity-60" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .glow-green {
          text-shadow: 0 0 4px rgba(0, 255, 102, 0.7);
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
