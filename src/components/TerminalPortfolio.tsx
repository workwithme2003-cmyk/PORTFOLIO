/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import {
  Terminal,
  Cpu,
  Network,
  BookOpen,
  Database,
  Award,
  Briefcase,
  Volume2,
  VolumeX,
  Sparkles,
  FolderGit2,
  CheckCircle2,
  Mail,
  ExternalLink,
  Copy,
  Check,
  Phone,
  MapPin,
  Trophy,
  Activity,
  ChevronRight,
  Code2,
} from 'lucide-react';
import {
  portfolioContact,
  portfolioHeroMetrics,
  portfolioEducationList,
  portfolioExperience,
  portfolioSkillGroups,
  portfolioSkills,
  portfolioProjects,
  portfolioCertifications,
  portfolioActivities,
  helpCommands,
} from '../data';
import { retroAudio } from '../utils/audio';
import { Project, TerminalTheme } from '../types';

type ProjectFilter = 'all' | Project['category'];

const QUICK_NAV = [
  { id: 'education-section-details', label: 'Education' },
  { id: 'experience-section-details', label: 'Experience' },
  { id: 'skills-section-details', label: 'Skills' },
  { id: 'projects-section-details', label: 'Projects' },
  { id: 'certs-section-details', label: 'Certs' },
  { id: 'contact-section-details', label: 'Contact' },
];

const QUICK_CLI_COMMANDS = [
  'help',
  'about',
  'experience',
  'skills',
  'projects',
  'certs',
  'activities',
  'contact',
  'theme',
  'matrix',
  'clear',
];

function SectionHeader({
  num,
  title,
  icon,
  textColor,
}: {
  num: string;
  title: string;
  icon: React.ReactNode;
  textColor: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`inline-flex items-center justify-center font-mono font-bold text-sm px-2.5 py-1 rounded-md border-2 border-stone-800 bg-[#faf8f5] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${textColor} select-none`}
      >
        {num}
      </span>
      <span className="text-stone-700">{icon}</span>
      <h2 className="font-sans-grotesk text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
        {title}
      </h2>
    </div>
  );
}

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  key?: React.Key;
}

function InteractiveCard({
  children,
  className = '',
  id,
}: InteractiveCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [2.5, -2.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-2.5, 2.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1000,
        rotateX,
        rotateY,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TerminalPortfolioProps {
  id?: string;
}

export default function TerminalPortfolio({
  id = 'retro-terminal-portfolio',
}: TerminalPortfolioProps) {
  const [theme, setTheme] = useState<TerminalTheme>('classic-green');
  const [isAudioActive, setIsAudioActive] = useState<boolean>(false);
  const [cliInput, setCliInput] = useState<string>('');
  const [cliHistory, setCliHistory] = useState<
    Array<{ command: string; output: React.ReactNode }>
  >([]);
  const [matrixActive, setMatrixActive] = useState<boolean>(false);
  const [runningProjectCode, setRunningProjectCode] = useState<string | null>(null);
  const [activeProjectAnalysis, setActiveProjectAnalysis] = useState<string>('');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simIntervalRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const circuitRotation = useTransform(scrollYProgress, [0.1, 0.9], [0, 360]);
  const circuitX = useTransform(scrollYProgress, [0.1, 0.9], [-28, 28]);

  useEffect(() => {
    setIsAudioActive(retroAudio.getEnabled());
    return () => {
      if (simIntervalRef.current) {
        window.clearInterval(simIntervalRef.current);
      }
    };
  }, []);

  const copyText = (text: string, key: string) => {
    navigator.clipboard?.writeText(text).catch(() => { });
    setCopiedKey(key);
    if (isAudioActive) retroAudio.playBeep(820, 0.06);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const getThemeColors = () => {
    switch (theme) {
      case 'amber-glow':
        return {
          textColor: 'text-[#8c3619]',
          borderColor: 'border-[#8c3619]',
          caretColor: '#8c3619',
          accentBg: 'bg-[#8c3619]',
          badgeStyle: 'bg-[#8c3619]/10 border border-[#8c3619]/40 text-[#8c3619]',
          gridColor: 'rgba(140, 54, 25, 0.075)',
        };
      case 'cyber-cyan':
        return {
          textColor: 'text-[#1b366a]',
          borderColor: 'border-[#1b366a]',
          caretColor: '#1b366a',
          accentBg: 'bg-[#1b366a]',
          badgeStyle: 'bg-[#1b366a]/10 border border-[#1b366a]/40 text-[#1b366a]',
          gridColor: 'rgba(27, 54, 106, 0.075)',
        };
      case 'matrix-white':
        return {
          textColor: 'text-[#242322]',
          borderColor: 'border-[#242322]',
          caretColor: '#242322',
          accentBg: 'bg-[#242322]',
          badgeStyle: 'bg-stone-900/8 border border-stone-700/30 text-stone-900',
          gridColor: 'rgba(36, 35, 34, 0.07)',
        };
      case 'classic-green':
      default:
        return {
          textColor: 'text-[#234a31]',
          borderColor: 'border-[#234a31]',
          caretColor: '#234a31',
          accentBg: 'bg-[#234a31]',
          badgeStyle: 'bg-[#234a31]/10 border border-[#234a31]/40 text-[#234a31]',
          gridColor: 'rgba(35, 74, 49, 0.075)',
        };
    }
  };

  const styleSet = getThemeColors();

  const simulateProjectExecution = (projectId: string) => {
    const project = portfolioProjects.find((p) => p.id === projectId);
    if (!project) return;

    if (simIntervalRef.current) {
      window.clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }

    setRunningProjectCode(projectId);
    setActiveProjectAnalysis('');
    if (isAudioActive) {
      retroAudio.playFloppySeek();
    }

    const lines = project.simulationLogs;
    let currentLine = 0;

    simIntervalRef.current = window.setInterval(() => {
      if (currentLine < lines.length) {
        const line = lines[currentLine];
        setActiveProjectAnalysis((prev) => (prev ? `${prev}\n${line}` : line));
        if (isAudioActive) retroAudio.playKey();
        currentLine++;
      } else {
        if (simIntervalRef.current) {
          window.clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
        }
        if (isAudioActive) retroAudio.playBeep(860, 0.12);
      }
    }, 140);
  };

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let response: React.ReactNode = null;
    const colors = getThemeColors();

    if (trimmed === 'help') {
      response = (
        <div className="grid grid-cols-1 gap-1.5 text-xs border border-stone-300 p-3 rounded-lg bg-[#fbfaf7] font-mono">
          {helpCommands.map((c) => (
            <div key={c.name} className="flex gap-2 items-baseline">
              <button
                type="button"
                onClick={() => executeCommand(c.name)}
                className={`${colors.textColor} font-bold min-w-[82px] text-left hover:underline cursor-pointer`}
              >
                {c.name}
              </button>
              <span className="text-stone-600 text-[11px]">{c.desc}</span>
            </div>
          ))}
        </div>
      );
    } else if (trimmed === 'about' || trimmed === 'whoami') {
      response = (
        <div className="text-xs leading-relaxed font-mono p-3 bg-[#fbfaf7] border border-stone-300 rounded-lg space-y-1.5">
          <p className={`${colors.textColor} font-bold text-sm`}>{portfolioContact.name}</p>
          <p className="text-stone-500 text-[11px]">{portfolioContact.headline}</p>
          <p className="text-stone-700 text-[11px] leading-relaxed">{portfolioContact.summary}</p>
        </div>
      );
    } else if (trimmed === 'education') {
      response = (
        <div className="text-xs font-mono space-y-2 p-3 bg-[#fbfaf7] border border-stone-300 rounded-lg">
          {portfolioEducationList.map((ed) => (
            <div key={ed.degree} className="border-l-2 border-stone-400 pl-2.5">
              <p className={`${colors.textColor} font-bold`}>{ed.degree}</p>
              <p className="text-stone-700 text-[11px]">{ed.institution}</p>
              <p className="text-stone-500 text-[10px]">
                {ed.duration}
                {ed.gpa ? ` | ${ed.gpa}` : ''}
              </p>
            </div>
          ))}
        </div>
      );
    } else if (trimmed === 'experience') {
      response = (
        <div className="text-xs font-mono space-y-2.5 p-3 bg-[#fbfaf7] border border-stone-300 rounded-lg">
          {portfolioExperience.map((exp) => (
            <div key={exp.id} className="space-y-1 border-b border-stone-200 last:border-b-0 pb-2 last:pb-0">
              <p className={`${colors.textColor} font-bold`}>
                {exp.role} — {exp.company}
              </p>
              <p className="text-stone-500 text-[10px]">{exp.mode}</p>
              {exp.highlights.map((h, i) => (
                <p key={i} className="text-stone-700 text-[11px]">
                  • {h}
                </p>
              ))}
            </div>
          ))}
        </div>
      );
    } else if (trimmed === 'skills') {
      response = (
        <div className="text-xs font-mono space-y-2.5 bg-[#fbfaf7] border border-stone-300 rounded-lg p-3">
          {portfolioSkills.map((s) => (
            <div key={s.name} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-stone-800 font-semibold">{s.name}</span>
                <span className={`${colors.textColor} font-bold`}>{s.level}%</span>
              </div>
              <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${s.level}%`, backgroundColor: colors.caretColor }}
                />
              </div>
            </div>
          ))}
        </div>
      );
    } else if (trimmed === 'projects') {
      response = (
        <div className="text-xs font-mono space-y-2">
          {portfolioProjects.map((p, idx) => (
            <div
              key={p.id}
              className="border border-stone-300 p-2.5 rounded-lg bg-[#fbfaf7] space-y-1"
            >
              <p className={`${colors.textColor} font-bold`}>
                [{idx + 1}] {p.title}
              </p>
              <p className="text-stone-600 text-[11px]">{p.subtitle}</p>
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => simulateProjectExecution(p.id)}
                  className={`${colors.textColor} text-[10px] font-bold underline cursor-pointer`}
                >
                  Trace pipeline →
                </button>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-700 hover:text-stone-950 text-[10px] font-bold underline inline-flex items-center gap-1"
                  >
                    GitHub Repo <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    } else if (trimmed.startsWith('project ')) {
      const idx = parseInt(trimmed.split(' ')[1], 10) - 1;
      if (idx >= 0 && idx < portfolioProjects.length) {
        const p = portfolioProjects[idx];
        response = (
          <div className="text-xs font-mono border border-stone-300 p-3 rounded-lg bg-[#fbfaf7] space-y-1.5">
            <p className={`${colors.textColor} font-bold`}>{p.title}</p>
            <p className="text-stone-500 text-[10px]">{p.tech.join(' • ')}</p>
            {p.details.map((d, i) => (
              <p key={i} className="text-stone-700 text-[11px]">
                • {d}
              </p>
            ))}
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`${colors.textColor} text-[10px] font-bold underline inline-flex items-center gap-1 pt-1`}
              >
                Open GitHub Repo <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>
        );
      } else {
        response = (
          <span className="text-red-700 font-mono text-xs">
            Project index out of range (1–{portfolioProjects.length}).
          </span>
        );
      }
    } else if (trimmed === 'certs' || trimmed === 'certifications') {
      response = (
        <div className="text-xs font-mono space-y-2 p-3 bg-[#fbfaf7] border border-stone-300 rounded-lg">
          {portfolioCertifications.map((cert) => (
            <div key={cert.id} className="text-[11px]">
              <p className={`${colors.textColor} font-bold`}>{cert.title}</p>
              <p className="text-stone-600">
                {cert.issuer}
                {cert.platform ? ` (${cert.platform})` : ''}
                {cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
              </p>
            </div>
          ))}
        </div>
      );
    } else if (trimmed === 'activities') {
      response = (
        <div className="text-xs font-mono space-y-2 p-3 bg-[#fbfaf7] border border-stone-300 rounded-lg">
          {portfolioActivities.map((act) => (
            <div key={act.id} className="text-[11px]">
              <p className={`${colors.textColor} font-bold`}>{act.title}</p>
              <p className="text-stone-600">
                {act.organization}
                {act.date ? ` • ${act.date}` : ''}
              </p>
            </div>
          ))}
        </div>
      );
    } else if (trimmed === 'contact') {
      response = (
        <div className="text-xs font-mono space-y-1 p-3 bg-[#fbfaf7] border border-stone-300 rounded-lg">
          <p>
            <span className="text-stone-500">Email:</span> {portfolioContact.email}
          </p>
          <p>
            <span className="text-stone-500">Phone:</span> {portfolioContact.phone}
          </p>
          <p>
            <span className="text-stone-500">GitHub:</span> github.com/{portfolioContact.githubHandle}
          </p>
          <p>
            <span className="text-stone-500">Location:</span> {portfolioContact.location}
          </p>
        </div>
      );
    } else if (trimmed === 'matrix') {
      const next = !matrixActive;
      setMatrixActive(next);
      response = (
        <span className={`${colors.textColor} font-bold font-mono text-xs`}>
          Matrix rain overlay toggled {next ? 'ON' : 'OFF'}.
        </span>
      );
    } else if (trimmed === 'theme') {
      const themes: TerminalTheme[] = [
        'classic-green',
        'amber-glow',
        'cyber-cyan',
        'matrix-white',
      ];
      const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];
      setTheme(nextTheme);
      response = (
        <span className={`${colors.textColor} font-bold font-mono text-xs`}>
          Switched ink theme to {nextTheme.toUpperCase()}.
        </span>
      );
    } else if (trimmed === 'audio') {
      const active = retroAudio.toggle();
      setIsAudioActive(active);
      response = (
        <span className={`${colors.textColor} font-bold font-mono text-xs`}>
          Retro sound synthesis toggled {active ? 'ON' : 'OFF'}.
        </span>
      );
    } else if (trimmed === 'clear') {
      setCliHistory([]);
      return;
    } else if (trimmed === '') {
      return;
    } else {
      response = (
        <span className="text-red-700 font-mono text-xs">
          Unknown command: &ldquo;{cmdStr}&rdquo;. Try{' '}
          <button
            type="button"
            className={`${colors.textColor} font-bold underline cursor-pointer`}
            onClick={() => executeCommand('help')}
          >
            help
          </button>
          .
        </span>
      );
    }

    setCliHistory((prev) => [...prev, { command: cmdStr, output: response }]);
    if (isAudioActive) {
      retroAudio.playBeep(700, 0.06);
    }
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(cliInput);
    setCliInput('');
  };

  useEffect(() => {
    if (cliHistory.length > 0) {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [cliHistory]);

  // Background Matrix Rain Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const alphabets =
      'アィイゥウェエォオカキクケコサシスセソタチツテト0123456789ABCDEFGHIKLMNOPRSTUVWXYZ'.split(
        ''
      );
    const fontSize = 14;
    const columns = Math.floor(width / fontSize) + 1;
    const drops = Array(columns).fill(1);

    const getThemeRGB = () => {
      switch (theme) {
        case 'amber-glow':
          return '140, 54, 25';
        case 'cyber-cyan':
          return '27, 54, 106';
        case 'matrix-white':
          return '36, 35, 34';
        case 'classic-green':
        default:
          return '35, 74, 49';
      }
    };

    const draw = () => {
      const themeRGB = getThemeRGB();
      if (matrixActive) {
        ctx.fillStyle = 'rgba(233, 228, 217, 0.22)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px monospace`;
        for (let i = 0; i < drops.length; i++) {
          const text = alphabets[Math.floor(Math.random() * alphabets.length)];
          ctx.fillStyle =
            Math.random() > 0.95 ? '#000000' : `rgba(${themeRGB}, 0.72)`;
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      } else {
        ctx.clearRect(0, 0, width, height);
      }
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [matrixActive, theme]);

  const filteredProjects =
    projectFilter === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === projectFilter);

  return (
    <div
      id={id}
      ref={containerRef}
      className="relative min-h-screen select-text flex flex-col items-center justify-start overflow-x-clip py-8 sm:py-12 transition-all duration-700 bg-blueprint-light-animated"
    >
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none opacity-60 z-0"
      />

      {/* Sticky Header Bar with Quick Jump Navigation */}
      <header
        id="terminal-header-bar"
        className={`w-[calc(100%-2rem)] max-w-6xl mx-auto px-4 sm:px-5 py-3 flex justify-between items-center gap-3 border-2 border-stone-800 rounded-2xl z-50 bg-[#faf8f5]/95 backdrop-blur-md sticky top-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.12)] ${styleSet.textColor}`}
      >
        <div className="flex items-center gap-2 shrink-0">
          <Terminal className="w-5 h-5" />
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-stone-900">
            AKHIL.DEV
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1 text-xs font-mono">
          {QUICK_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-2.5 py-1 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 font-semibold transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5">
            {(
              ['classic-green', 'amber-glow', 'cyber-cyan', 'matrix-white'] as TerminalTheme[]
            ).map((t) => (
              <button
                key={t}
                type="button"
                aria-label={`Switch theme to ${t}`}
                onClick={() => {
                  setTheme(t);
                  if (isAudioActive) retroAudio.playBeep(650, 0.05);
                }}
                className={`w-4 h-4 rounded-full border-2 border-stone-800 cursor-pointer transition-transform ${t === 'classic-green'
                  ? 'bg-[#234a31]'
                  : t === 'amber-glow'
                    ? 'bg-[#8c3619]'
                    : t === 'cyber-cyan'
                      ? 'bg-[#1b366a]'
                      : 'bg-[#242322]'
                  } ${theme === t ? 'scale-120 ring-2 ring-stone-800/30' : 'opacity-45 hover:opacity-100'}`}
                title={t.replace('-', ' ')}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Toggle audio"
            onClick={() => setIsAudioActive(retroAudio.toggle())}
            className="cursor-pointer p-1.5 rounded-lg border-2 border-stone-800 hover:bg-stone-100 transition-colors text-stone-800"
          >
            {isAudioActive ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main
        id="terminal-scroll-area"
        className="w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-10 flex flex-col lg:flex-row gap-8 z-10 flex-1 relative"
      >
        {/* Left Column: Structured Professional Portfolio */}
        <section id="retro-scrolling-resume" className="flex-1 min-w-0 space-y-14 pb-20">
          {/* HERO / PROFESSIONAL SUMMARY */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
          >
            <InteractiveCard
              id="retro-terminal-ui-header"
              className="border-2 border-stone-800 bg-[#faf8f5] rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.12)] space-y-6"
            >
              <div className="flex flex-wrap justify-between items-center gap-2 border-b-2 border-stone-800/10 pb-3">
                <span className="text-[11px] text-stone-500 uppercase tracking-widest font-bold font-mono flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {portfolioContact.location}
                </span>
                <span className="text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded-full font-mono font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Open to Internships
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-sans-grotesk text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight leading-[1.08]">
                  {portfolioContact.name}
                </h1>
                <p className={`text-sm sm:text-base font-mono font-semibold ${styleSet.textColor}`}>
                  {portfolioContact.headline}
                </p>
                <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
                  {portfolioContact.summary}
                </p>
              </div>

              {/* Key Highlights Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {portfolioHeroMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-stone-300 bg-white/80 px-3.5 py-2.5"
                  >
                    <p className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
                      {m.label}
                    </p>
                    <p className="text-sm sm:text-base font-bold font-mono text-stone-900 mt-0.5">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={`mailto:${portfolioContact.email}`}
                  className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white ${styleSet.accentBg} border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all`}
                >
                  <Mail className="w-3.5 h-3.5" /> EMAIL ME
                </a>
                <a
                  href={portfolioContact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-[#ffb703] text-stone-900 border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  <FolderGit2 className="w-3.5 h-3.5" /> GITHUB
                </a>
                <a
                  href={portfolioContact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-[#0077b5] text-white border-2 border-stone-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all"
                >
                  <Network className="w-3.5 h-3.5" /> LINKEDIN
                </a>
                <button
                  type="button"
                  onClick={() => copyText(portfolioContact.phone, 'hero-phone')}
                  className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-white text-stone-800 border-2 border-stone-800 hover:bg-stone-100 transition-colors"
                >
                  {copiedKey === 'hero-phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" /> COPIED
                    </>
                  ) : (
                    <>
                      <Phone className="w-3.5 h-3.5" /> {portfolioContact.phone}
                    </>
                  )}
                </button>
              </div>
            </InteractiveCard>
          </motion.div>

          {/* 01: EDUCATION */}
          <motion.div
            id="education-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <SectionHeader
              num="01"
              title="Education"
              icon={<BookOpen className="w-6 h-6" />}
              textColor={styleSet.textColor}
            />

            <div className="space-y-4">
              {portfolioEducationList.map((edu, index) => (
                <InteractiveCard
                  key={edu.degree}
                  className={`border-2 border-stone-800 bg-[#faf8f5] rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] ${index === 0 ? 'p-6' : 'p-4 sm:p-5'
                    }`}
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div>
                      <h3
                        className={`font-sans-grotesk font-bold text-stone-900 ${index === 0 ? 'text-lg sm:text-xl' : 'text-base'
                          }`}
                      >
                        {edu.degree}
                      </h3>
                      <p className={`text-sm font-mono font-medium ${index === 0 ? styleSet.textColor : 'text-stone-600'}`}>
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <span className="bg-stone-100 text-stone-700 text-xs px-2.5 py-1 rounded-md border border-stone-300 font-mono font-semibold">
                        {edu.duration}
                      </span>
                      {edu.gpa && (
                        <span className="border-2 border-stone-800 px-3 py-0.5 bg-[#ffb703]/25 font-mono text-xs font-bold text-stone-900 rounded">
                          {edu.gpa}
                        </span>
                      )}
                    </div>
                  </div>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="pt-4 border-t border-stone-200 space-y-2 mt-4">
                      {edu.highlights.map((highlight, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex gap-2.5 text-xs sm:text-sm text-stone-700 items-start leading-relaxed"
                        >
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 mt-0.5 ${styleSet.textColor}`}
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </InteractiveCard>
              ))}
            </div>
          </motion.div>

          {/* 02: EXPERIENCE */}
          <motion.div
            id="experience-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <SectionHeader
              num="02"
              title="Experience"
              icon={<Briefcase className="w-6 h-6" />}
              textColor={styleSet.textColor}
            />

            <div className="space-y-4">
              {portfolioExperience.map((exp) => (
                <InteractiveCard
                  key={exp.id}
                  className="border-2 border-stone-800 bg-[#faf8f5] p-6 rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,0.1)] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-b border-stone-200 pb-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-sans-grotesk text-stone-900">
                        {exp.role}
                      </h3>
                      <p className={`text-sm font-mono font-semibold ${styleSet.textColor}`}>
                        {exp.company}
                      </p>
                    </div>
                    <span className="self-start text-[11px] font-mono font-bold px-2.5 py-1 rounded-md bg-stone-100 border border-stone-300 text-stone-700">
                      {exp.mode}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {exp.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex gap-2.5 text-sm text-stone-700 leading-relaxed items-start"
                      >
                        <span className={`font-bold mt-0.5 ${styleSet.textColor}`}>•</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white border border-stone-300 text-stone-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </motion.div>

          {/* 03: TECHNICAL SKILLS */}
          <motion.div
            id="skills-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <SectionHeader
              num="03"
              title="Technical Skills"
              icon={<Cpu className="w-6 h-6" />}
              textColor={styleSet.textColor}
            />

            {/* Resume Skill Categories */}
            <div className="grid grid-cols-1 gap-4">
              {portfolioSkillGroups.map((group) => (
                <InteractiveCard
                  key={group.id}
                  className="border-2 border-stone-800 bg-[#faf8f5] p-5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-sans-grotesk text-base sm:text-lg font-bold text-stone-900">
                      {group.title}
                    </h3>
                    <span className="text-[11px] font-mono text-stone-500">
                      {group.subtitle}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className={`text-xs font-mono font-semibold px-3 py-1 rounded-lg ${styleSet.badgeStyle}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </InteractiveCard>
              ))}
            </div>

            {/* Proficiency Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {portfolioSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="border-2 border-stone-800 bg-[#faf8f5] p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] space-y-2"
                >
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-stone-900">{skill.name}</span>
                    <span className={`font-bold ${styleSet.textColor}`}>{skill.level}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-200 border border-stone-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: styleSet.caretColor }}
                    />
                  </div>
                  {skill.details && (
                    <p className="text-[11px] text-stone-600 font-mono leading-relaxed">
                      {skill.details}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Compact Interactive Vector Coil Widget */}
            <div className="border-2 border-stone-800 bg-[#faf8f5] p-4 sm:p-5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono font-bold text-stone-700 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#d97706]" />
                  SCROLL-LINKED CORE DIAGNOSTIC
                </span>
                <span className="text-[10px] font-mono text-stone-500 font-semibold">
                  60Hz NOMINAL
                </span>
              </div>
              <div className="h-[104px] bg-stone-900 border border-stone-800 rounded-lg relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 pointer-events-none light-scanlines opacity-20" />
                <svg className="absolute inset-0 w-full h-full stroke-stone-700/50 stroke-1 fill-none">
                  <line x1="0" y1="52" x2="100%" y2="52" />
                  <line x1="50%" y1="0" x2="50%" y2="100%" />
                </svg>
                <motion.svg
                  style={{ rotate: circuitRotation, x: circuitX }}
                  className="w-16 h-16 z-10 origin-center"
                  viewBox="0 0 100 100"
                >
                  <rect
                    x="25"
                    y="25"
                    width="50"
                    height="50"
                    rx="8"
                    className="stroke-[#39ff14] stroke-2 fill-stone-950"
                  />
                  <rect
                    x="40"
                    y="40"
                    width="20"
                    height="20"
                    rx="4"
                    className="stroke-[#ffa100] stroke-2 fill-stone-900"
                  />
                  {Array.from({ length: 4 }).map((_, i) => (
                    <g key={i} transform={`rotate(${i * 90} 50 50)`}>
                      <line
                        x1="50"
                        y1="10"
                        x2="50"
                        y2="25"
                        className="stroke-[#39ff14] stroke-2"
                      />
                      <circle cx="50" cy="10" r="2.2" className="fill-[#39ff14]" />
                    </g>
                  ))}
                </motion.svg>
              </div>
            </div>
          </motion.div>

          {/* 04: PROJECTS */}
          <motion.div
            id="projects-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <SectionHeader
                num="04"
                title="Projects"
                icon={<Database className="w-6 h-6" />}
                textColor={styleSet.textColor}
              />

              {/* Category Filters */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { key: 'all', label: 'All' },
                    { key: 'web', label: 'Web & Auth' },
                    { key: 'database', label: 'Database' },
                    { key: 'data', label: 'AI & Data' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setProjectFilter(tab.key)}
                    className={`cursor-pointer px-3 py-1 rounded-lg text-xs font-mono font-semibold border transition-colors ${projectFilter === tab.key
                      ? `border-stone-900 ${styleSet.accentBg} text-white`
                      : 'border-stone-300 bg-[#faf8f5] text-stone-700 hover:bg-stone-100'
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {filteredProjects.map((project, index) => (
                <InteractiveCard
                  key={project.id}
                  className="border-2 border-stone-800 bg-[#faf8f5] p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.12)] rounded-xl space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 border-b border-stone-200 pb-3">
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-widest font-bold font-mono">
                        PROJECT_0{index + 1}
                      </span>
                      <h3 className="text-xl font-bold text-stone-900 mt-0.5 font-sans-grotesk">
                        {project.title}
                      </h3>
                      <p className={`text-xs font-mono font-semibold mt-0.5 ${styleSet.textColor}`}>
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      className={`self-start text-[10px] font-bold font-mono px-2.5 py-1 rounded-md ${styleSet.badgeStyle}`}
                    >
                      {project.categoryLabel}
                    </span>
                  </div>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-white text-stone-700 text-[11px] font-mono px-2.5 py-0.5 border border-stone-300 rounded-md font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 pt-1">
                    {project.details.map((detail, idx) => (
                      <div
                        key={idx}
                        className="flex gap-2.5 text-sm text-stone-700 items-start leading-relaxed"
                      >
                        <span className={`font-bold mt-0.5 ${styleSet.textColor}`}>•</span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <span className="text-[11px] text-stone-500 font-mono flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" /> Source &amp; interactive workflow
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            if (isAudioActive) retroAudio.playBeep(920, 0.08);
                          }}
                          className={`cursor-pointer px-4 py-2 rounded-lg text-xs font-mono font-bold border-2 border-stone-900 inline-flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all text-white ${styleSet.accentBg}`}
                        >
                          LIVE DEMO <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            if (isAudioActive) retroAudio.playBeep(880, 0.08);
                          }}
                          className="cursor-pointer px-4 py-2 rounded-lg text-xs font-mono font-bold border-2 border-stone-900 inline-flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all bg-[#ffb703] hover:bg-[#ffb703]/90 text-stone-900"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" /> VIEW REPO
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => simulateProjectExecution(project.id)}
                        className={`cursor-pointer px-4 py-2 rounded-lg text-xs font-mono font-bold border-2 border-stone-800 inline-flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all bg-white hover:bg-stone-50 ${styleSet.textColor}`}
                      >
                        <Sparkles className="w-3.5 h-3.5" /> TRACE PIPELINE
                      </button>
                    </div>
                  </div>

                  {runningProjectCode === project.id && activeProjectAnalysis && (
                    <div className="bg-stone-900 text-emerald-300 border-2 border-stone-800 p-4 rounded-xl relative">
                      <div className="flex justify-between items-center border-b border-stone-700 pb-2 mb-2.5 text-[10px] text-stone-400 font-mono">
                        <span>SIMULATION_OUTPUT // {project.id.toUpperCase()}</span>
                        <span className="text-amber-400 font-bold animate-pulse">● ACTIVE</span>
                      </div>
                      <pre className="text-[11px] font-mono whitespace-pre-wrap leading-relaxed max-h-[170px] overflow-y-auto">
                        {activeProjectAnalysis}
                        <span className="animate-pulse ml-0.5">█</span>
                      </pre>
                    </div>
                  )}
                </InteractiveCard>
              ))}
            </div>
          </motion.div>

          {/* 05: CERTIFICATIONS */}
          <motion.div
            id="certs-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <SectionHeader
              num="05"
              title="Certifications"
              icon={<Award className="w-6 h-6" />}
              textColor={styleSet.textColor}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolioCertifications.map((cert) => (
                <InteractiveCard
                  key={cert.id}
                  className="border-2 border-stone-800 bg-[#faf8f5] p-4 sm:p-5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.09)] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <h3 className="font-sans-grotesk font-bold text-stone-900 text-base leading-snug">
                      {cert.title}
                    </h3>
                    <p className={`text-xs font-mono font-semibold ${styleSet.textColor}`}>
                      {cert.issuer}
                      {cert.platform ? ` • ${cert.platform}` : ''}
                    </p>
                    {cert.date && (
                      <p className="text-[11px] font-mono text-stone-500">{cert.date}</p>
                    )}
                    {cert.verifiedNote && (
                      <p className="text-[11px] font-mono text-stone-500">{cert.verifiedNote}</p>
                    )}
                  </div>

                  {cert.credentialId && (
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-200">
                      <span className="text-[11px] font-mono text-stone-600 truncate">
                        ID: <strong className="text-stone-900">{cert.credentialId}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(cert.credentialId!, cert.id)}
                        className="cursor-pointer inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-1 rounded border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 shrink-0"
                        title="Copy Credential ID"
                      >
                        {copiedKey === cert.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-700" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </InteractiveCard>
              ))}
            </div>
          </motion.div>

          {/* 06: EXTRACURRICULAR ACTIVITIES */}
          <motion.div
            id="activities-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <SectionHeader
              num="06"
              title="Activities & Recognition"
              icon={<Trophy className="w-6 h-6" />}
              textColor={styleSet.textColor}
            />

            <div className="space-y-3">
              {portfolioActivities.map((act) => (
                <InteractiveCard
                  key={act.id}
                  className="border-2 border-stone-800 bg-[#faf8f5] p-4 sm:p-5 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="font-sans-grotesk font-bold text-stone-900 text-sm sm:text-base">
                        {act.title}
                      </h3>
                      <p className={`text-xs font-mono font-semibold ${styleSet.textColor}`}>
                        {act.organization}
                        {act.date ? ` • ${act.date}` : ''}
                      </p>
                    </div>
                    {act.badge && (
                      <span className="self-start text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 shrink-0">
                        {act.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {act.description}
                  </p>
                  {act.credentialId && (
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-[11px] font-mono text-stone-500">
                        ID: <strong className="text-stone-800">{act.credentialId}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(act.credentialId!, act.id)}
                        className="cursor-pointer inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded border border-stone-300 bg-white hover:bg-stone-100 text-stone-700"
                      >
                        {copiedKey === act.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-700" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </InteractiveCard>
              ))}
            </div>
          </motion.div>

          {/* 07: CONTACT GATEWAY */}
          <motion.div
            id="contact-section-details"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 scroll-mt-24"
          >
            <SectionHeader
              num="07"
              title="Get In Touch"
              icon={<Network className="w-6 h-6" />}
              textColor={styleSet.textColor}
            />

            <InteractiveCard className="border-2 border-stone-800 bg-[#faf8f5] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.12)] rounded-xl space-y-6">
              <p className="text-sm text-stone-600 leading-relaxed">
                Looking for an AI &amp; ML or software/data engineering intern who ships cleanly, learns fast, and communicates clearly? Reach out through any channel below:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={portfolioContact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (isAudioActive) retroAudio.playBeep(900, 0.08);
                  }}
                  className="group border-2 border-stone-800 bg-[#ffb703] p-4 rounded-xl flex items-center gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-stone-900"
                >
                  <div className="p-2.5 rounded-lg border-2 border-stone-800 bg-white/60">
                    <FolderGit2 className="w-5 h-5 text-stone-900" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-stone-800/75 uppercase font-bold font-mono block">
                      GitHub
                    </span>
                    <span className="font-mono text-sm font-bold text-stone-900 flex items-center gap-1 truncate">
                      {portfolioContact.githubHandle}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100" />
                    </span>
                  </div>
                </a>

                <a
                  href={portfolioContact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (isAudioActive) retroAudio.playBeep(900, 0.08);
                  }}
                  className="group border-2 border-stone-800 bg-[#0077b5] p-4 rounded-xl flex items-center gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-white"
                >
                  <div className="p-2.5 rounded-lg border-2 border-white/80 bg-white/15">
                    <Network className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-white/75 uppercase font-bold font-mono block">
                      LinkedIn
                    </span>
                    <span className="font-mono text-sm font-bold text-white flex items-center gap-1 truncate">
                      {portfolioContact.linkedinHandle}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100" />
                    </span>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-stone-500" />
                    <a
                      href={`mailto:${portfolioContact.email}`}
                      className="font-bold text-stone-900 hover:underline break-all"
                    >
                      {portfolioContact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-stone-500" />
                    <span className="font-bold text-stone-900">{portfolioContact.phone}</span>
                    <button
                      type="button"
                      onClick={() => copyText(portfolioContact.phone, 'contact-phone')}
                      className="cursor-pointer text-[10px] px-1.5 py-0.5 rounded border border-stone-300 bg-white hover:bg-stone-100"
                    >
                      {copiedKey === 'contact-phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="flex sm:justify-end">
                  <a
                    href={`mailto:${portfolioContact.email}`}
                    className={`cursor-pointer px-5 py-2.5 rounded-xl font-mono text-xs font-bold border-2 border-stone-900 text-white ${styleSet.accentBg} shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-center`}
                  >
                    SEND EMAIL →
                  </a>
                </div>
              </div>
            </InteractiveCard>
          </motion.div>
        </section>

        {/* Right Column: Interactive CLI Terminal */}
        <aside
          id="retro-cli-workspace"
          className="w-full lg:w-[360px] xl:w-[380px] shrink-0 flex flex-col z-20 lg:self-start lg:sticky lg:top-24"
        >
          <div
            onClick={() => inputRef.current?.focus()}
            className="cursor-text border-2 border-stone-800 bg-[#faf8f5] rounded-2xl flex flex-col h-[460px] lg:h-[540px] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.12)] relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none mix-blend-multiply light-scanlines opacity-40 z-0" />

            {/* Window Header */}
            <div className="bg-[#f0ece5] px-4 py-3 flex justify-between items-center border-b-2 border-stone-800 select-none z-10">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400 border border-stone-800" />
                <span className="w-3 h-3 rounded-full bg-yellow-400 border border-stone-800" />
                <span className="w-3 h-3 rounded-full bg-green-400 border border-stone-800" />
                <span className="text-[11px] font-bold tracking-wider uppercase text-stone-700 ml-2 font-mono">
                  interactive_cli.sys
                </span>
              </div>
              <span className="text-[10px] px-2 py-0.5 border border-stone-400 rounded bg-[#e1ddd5] text-stone-700 font-mono font-bold">
                v5.0
              </span>
            </div>

            {/* Quick Command Chips */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="px-3 py-2 border-b border-stone-300 bg-[#f5f2eb] flex flex-wrap gap-1 z-10"
            >
              {QUICK_CLI_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="cursor-pointer text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white border border-stone-300 text-stone-700 hover:bg-stone-900 hover:text-white transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* History Output */}
            <div
              id="cli-history-container"
              className="flex-1 p-4 overflow-y-auto cli-scroll font-mono text-xs text-stone-800 space-y-3.5 z-10"
            >
              <div className="text-[11px] text-stone-500 space-y-1 border-b border-stone-200 pb-3">
                <p className="font-bold text-stone-800">AP_CHAUDHARY_OS [Version 5.0]</p>
                <p>
                  Click a command chip above or type{' '}
                  <strong className={styleSet.textColor}>&ldquo;help&rdquo;</strong> to inspect resume data.
                </p>
              </div>

              {cliHistory.map((item, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-stone-400 font-bold">C:\&gt;</span>
                    <span className="text-stone-950 font-bold">{item.command}</span>
                  </div>
                  {item.output && (
                    <div className="pl-3 border-l-2 border-stone-300 text-stone-700">
                      {item.output}
                    </div>
                  )}
                </div>
              ))}

              <div ref={terminalEndRef} />
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={handleCommandSubmit}
              className="bg-[#f5f2eb] border-t-2 border-stone-800 p-3 flex items-center gap-2 z-10"
            >
              <span className="text-stone-500 font-bold text-xs font-mono">C:\&gt;</span>
              <input
                id="retro-terminal-input"
                ref={inputRef}
                type="text"
                value={cliInput}
                onChange={(e) => setCliInput(e.target.value)}
                onKeyDown={() => {
                  if (isAudioActive) retroAudio.playKey();
                }}
                placeholder='Type "help", "experience", "certs"...'
                className="flex-1 bg-transparent border-0 outline-none text-stone-900 font-mono text-xs focus:ring-0 focus:outline-hidden p-0 placeholder-stone-400"
                style={{ caretColor: styleSet.caretColor }}
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>
        </aside>
      </main>

      <style>{`
        @keyframes grid-pan {
          from { background-position: 0 0; }
          to { background-position: 24px 24px; }
        }
        .bg-blueprint-light-animated {
          background-size: 24px 24px;
          background-image: 
            linear-gradient(to right, ${styleSet.gridColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${styleSet.gridColor} 1px, transparent 1px);
          animation: grid-pan 18s linear infinite;
        }
      `}</style>
    </div>
  );
}
