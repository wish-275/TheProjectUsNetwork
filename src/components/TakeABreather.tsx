import React, { useEffect, useRef, useState } from 'react';
import { Check, Eraser, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { TranslationPack } from '../data/translations';
import { rainAudio } from '../utils/audio';

interface TakeABreatherProps {
  t: TranslationPack;
  dataSaver: boolean;
  isDark: boolean;
  onSubmitDoodle: (imageDataUrl: string, caption: string, surface: 'light' | 'dark') => void;
  onOpenWall: () => void;
}

const DOODLE_COLORS_LIGHT = ['#231B2E', '#6D1D8E', '#9B7EDB', '#C06C84'];
const DOODLE_COLORS_DARK = ['#F2ECF9', '#B8A9E6', '#9B7EDB', '#E09F87'];

export const TakeABreather: React.FC<TakeABreatherProps> = ({
  t,
  dataSaver,
  isDark,
  onSubmitDoodle,
  onOpenWall,
}) => {
  const [breathingActive, setBreathingActive] = useState(false);
  const [cycleSec, setCycleSec] = useState(0);
  const [rainPlaying, setRainPlaying] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
  ]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [hasDoodled, setHasDoodled] = useState(false);
  const [colorIdx, setColorIdx] = useState(0);
  const [doodleCaption, setDoodleCaption] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const colors = isDark ? DOODLE_COLORS_DARK : DOODLE_COLORS_LIGHT;

  useEffect(() => {
    if (!breathingActive) {
      setCycleSec(0);
      return;
    }
    const interval = window.setInterval(() => {
      setCycleSec((prev) => (prev + 0.1) % 19);
    }, 100);
    return () => window.clearInterval(interval);
  }, [breathingActive]);

  useEffect(() => {
    return () => {
      rainAudio.stop();
    };
  }, []);

  let phaseLabel = t.breatheReady;
  let circleScale = 1;
  if (breathingActive) {
    if (cycleSec < 4) {
      phaseLabel = t.breatheInhale;
      circleScale = 1 + (cycleSec / 4) * 0.42;
    } else if (cycleSec < 11) {
      phaseLabel = t.breatheHold;
      circleScale = 1.42;
    } else {
      phaseLabel = t.breatheExhale;
      circleScale = 1.42 - ((cycleSec - 11) / 8) * 0.42;
    }
  }

  const handleToggleRain = () => {
    const next = rainAudio.toggle();
    setRainPlaying(next);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(240, Math.floor(rect.width * dpr));
    canvas.height = Math.max(140, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    setHasDoodled(true);
    setSubmittedNotice(false);
    const pt = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.strokeStyle = colors[colorIdx];
    ctx.lineWidth = 3;
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.strokeStyle = colors[colorIdx];
    ctx.lineWidth = 3;
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endDraw = () => {
    drawingRef.current = false;
  };

  const clearDoodle = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDoodled(false);
  };

  const handleSubmitDoodle = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasDoodled) return;
    const imageDataUrl = canvas.toDataURL('image/png');
    onSubmitDoodle(imageDataUrl, doodleCaption.trim(), isDark ? 'dark' : 'light');
    clearDoodle();
    setDoodleCaption('');
    setSubmittedNotice(true);
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const doneCount = checkedSteps.filter(Boolean).length;

  return (
    <section className="zine-card p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
              {t.breatherTitle}
            </h2>
            <span className="text-xs font-semibold text-[#7C4DBA] dark:text-[#B8A9E6]">
              {t.breatherMarginNote}
            </span>
          </div>
          <p className="text-sm text-[#5F5570] dark:text-[#B6ABC9] mt-1">{t.breatherSub}</p>
        </div>

        {/* Soft Rain Web Audio Toggle */}
        <button
          type="button"
          onClick={handleToggleRain}
          className={`px-4 py-2 rounded-xl border-[1.5px] text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
            rainPlaying
              ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440] text-[#6D1D8E] dark:text-[#F2ECF9]'
              : 'border-[#E3DAF0] dark:border-[#352D48] bg-[#F2ECF9] dark:bg-[#272136] text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9]'
          }`}
        >
          {rainPlaying ? (
            <Volume2 className="w-4 h-4 text-[#6D1D8E] dark:text-[#B8A9E6]" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
          <span>{rainPlaying ? t.rainOn : t.rainOff}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* 4-7-8 Breathing Circle */}
        <div className="rounded-[16px] border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#F2ECF9]/70 dark:bg-[#272136]/70 p-5 flex flex-col items-center justify-between min-h-[250px]">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5F5570] dark:text-[#B6ABC9]">
              {t.breatheLabel}
            </span>
            <button
              type="button"
              onClick={() => setBreathingActive((v) => !v)}
              className="px-3 py-1.5 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              {breathingActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{breathingActive ? t.breathePause : t.breatheStart}</span>
            </button>
          </div>

          <div className="relative my-4 flex items-center justify-center w-36 h-36">
            <div
              className="w-24 h-24 rounded-full bg-[#B8A9E6]/30 border-[1.5px] border-[#7C4DBA] flex items-center justify-center text-center transition-transform"
              style={{
                transform: dataSaver ? 'scale(1)' : `scale(${circleScale.toFixed(3)})`,
                transitionDuration: dataSaver ? '0ms' : '120ms',
              }}
            >
              <span className="text-xs font-semibold text-[#231B2E] dark:text-[#F2ECF9] px-2 leading-tight">
                {phaseLabel}
              </span>
            </div>
          </div>

          <div className="text-[11px] text-[#5F5570] dark:text-[#B6ABC9] tabular-nums">
            4s in · 7s hold · 8s out
          </div>
        </div>

        {/* Stress-Doodle Scratchpad */}
        <div className="rounded-[16px] border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] p-4 flex flex-col gap-2.5 min-h-[250px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#5F5570] dark:text-[#B6ABC9]">
              {t.doodleLabel}
            </span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                {colors.map((c, idx) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`ink color ${idx + 1}`}
                    onClick={() => setColorIdx(idx)}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      colorIdx === idx
                        ? 'scale-125 border-[#6D1D8E] ring-2 ring-[#B8A9E6]/60'
                        : 'border-black/20 dark:border-white/20'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={clearDoodle}
                className="px-2.5 py-1 rounded-lg border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] text-xs font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] flex items-center gap-1 transition-colors"
              >
                <Eraser className="w-3 h-3" />
                <span>{t.doodleClear}</span>
              </button>
            </div>
          </div>

          <div className="relative flex-1 rounded-xl border border-dashed border-[#D6CBE8] dark:border-[#352D48] overflow-hidden min-h-[145px]">
            {!hasDoodled && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-[#5F5570]/60 dark:text-[#B6ABC9]/55">
                {t.doodleHint}
              </div>
            )}
            <canvas
              ref={canvasRef}
              onPointerDown={startDraw}
              onPointerMove={moveDraw}
              onPointerUp={endDraw}
              onPointerCancel={endDraw}
              className="w-full h-full cursor-crosshair touch-none block"
            />
          </div>

          {/* Submit Doodle to Wall Row */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <input
              type="text"
              maxLength={90}
              value={doodleCaption}
              onChange={(e) => setDoodleCaption(e.target.value)}
              placeholder={t.doodleCaptionPlaceholder}
              className="flex-1 min-w-[150px] px-3 py-1.5 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
            />
            <button
              type="button"
              onClick={handleSubmitDoodle}
              disabled={!hasDoodled}
              className="px-3.5 py-1.5 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] disabled:opacity-40 text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              {t.doodleSubmit}
            </button>
            <button
              type="button"
              onClick={onOpenWall}
              className="text-xs font-semibold text-[#6D1D8E] dark:text-[#C7B3F2] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {submittedNotice ? `${t.doodleSubmitted} · ${t.doodleViewWall}` : t.doodleViewWall}
            </button>
          </div>
        </div>
      </div>

      {/* 5-4-3-2-1 Sensory Grounding Guide */}
      <div className="rounded-[16px] border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9]">
              {t.groundingTitle}
            </h3>
            <p className="text-xs text-[#5F5570] dark:text-[#B6ABC9]">{t.groundingSub}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#6D1D8E] dark:text-[#C7B3F2] tabular-nums">
              {doneCount} / 5
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedSteps([false, false, false, false, false])}
                className="px-2.5 py-1 rounded-lg border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] text-xs font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.groundingReset}</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {t.groundingSteps.map((step, idx) => {
            const checked = checkedSteps[idx];
            return (
              <button
                key={step}
                type="button"
                onClick={() => toggleStep(idx)}
                className={`p-3 rounded-xl border-[1.5px] text-start flex items-start gap-2.5 transition-colors min-h-[44px] ${
                  checked
                    ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440] text-[#231B2E] dark:text-[#F2ECF9]'
                    : 'border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-[#5F5570] dark:text-[#B6ABC9] hover:border-[#9B7EDB]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    checked
                      ? 'bg-[#6D1D8E] border-[#6D1D8E] text-white'
                      : 'border-[#D4C6EA] dark:border-[#43385C]'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className="text-xs font-medium leading-snug">{step}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
