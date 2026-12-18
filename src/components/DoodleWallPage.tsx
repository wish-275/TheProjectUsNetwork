import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eraser, Heart, PenLine, RotateCcw, Sparkles } from 'lucide-react';
import { TranslationPack } from '../data/translations';
import { DoodleItem } from '../types';
import { formatRelativeTime } from '../utils/storage';

interface DoodleWallPageProps {
  doodles: DoodleItem[];
  myHearts: string[];
  dataSaver: boolean;
  isDark: boolean;
  t: TranslationPack;
  onSubmitDoodle: (imageDataUrl: string, caption: string, surface: 'light' | 'dark') => void;
  onToggleHeart: (id: string) => void;
  onBack: () => void;
}

const DOODLE_COLORS_LIGHT = ['#231B2E', '#6D1D8E', '#9B7EDB', '#C06C84'];
const DOODLE_COLORS_DARK = ['#F2ECF9', '#B8A9E6', '#9B7EDB', '#E09F87'];

export const DoodleWallPage: React.FC<DoodleWallPageProps> = ({
  doodles,
  myHearts,
  dataSaver,
  isDark,
  t,
  onSubmitDoodle,
  onToggleHeart,
  onBack,
}) => {
  const [fadeEpoch, setFadeEpoch] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);

  // Inline mini-pad state when user taps "draw & add yours" on the wall
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [hasDoodled, setHasDoodled] = useState(false);
  const [colorIdx, setColorIdx] = useState(0);
  const [caption, setCaption] = useState('');

  const colors = isDark ? DOODLE_COLORS_DARK : DOODLE_COLORS_LIGHT;

  useEffect(() => {
    if (!composerOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(280, Math.floor(rect.width * dpr));
    canvas.height = Math.max(160, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  }, [composerOpen]);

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

  const clearPad = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDoodled(false);
  };

  const handleSubmitFromWall = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasDoodled) return;
    const dataUrl = canvas.toDataURL('image/png');
    onSubmitDoodle(dataUrl, caption.trim(), isDark ? 'dark' : 'light');
    clearPad();
    setCaption('');
    setComposerOpen(false);
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.navHome}</span>
        </button>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#231B2E] dark:text-[#F2ECF9]">
              {t.wallTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#5F5570] dark:text-[#B6ABC9] max-w-2xl leading-relaxed">
              {t.wallSub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setFadeEpoch((n) => n + 1)}
              className="px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs sm:text-sm font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] inline-flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.wallReplayFade}</span>
            </button>

            <button
              type="button"
              onClick={() => setComposerOpen((v) => !v)}
              className="px-4 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>{composerOpen ? t.wallCloseDraw : t.wallDrawNew}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Optional inline doodle composer */}
      {composerOpen && (
        <section className="zine-card-soft p-5 sm:p-6 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold text-[#231B2E] dark:text-[#F2ECF9] inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#6D1D8E] dark:text-[#B8A9E6]" />
              <span>{t.doodleLabel}</span>
            </span>

            <div className="flex items-center gap-2.5">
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
                onClick={clearPad}
                className="px-2.5 py-1 rounded-lg border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-xs font-medium text-[#5F5570] dark:text-[#B6ABC9] hover:text-[#231B2E] dark:hover:text-[#F2ECF9] flex items-center gap-1 transition-colors"
              >
                <Eraser className="w-3 h-3" />
                <span>{t.doodleClear}</span>
              </button>
            </div>
          </div>

          <div className="relative rounded-2xl border border-dashed border-[#D6CBE8] dark:border-[#352D48] bg-[#FAF7FC] dark:bg-[#15121D] overflow-hidden h-44">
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

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              maxLength={90}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={t.doodleCaptionPlaceholder}
              className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl border-[1.5px] border-[#E3DAF0] dark:border-[#352D48] bg-white dark:bg-[#1E1A29] text-sm text-[#231B2E] dark:text-[#F2ECF9] focus:outline-none focus:border-[#7C4DBA]"
            />
            <button
              type="button"
              onClick={handleSubmitFromWall}
              disabled={!hasDoodled}
              className="px-5 py-2 rounded-xl bg-[#6D1D8E] hover:bg-[#5B1777] disabled:opacity-40 text-white text-sm font-bold transition-colors"
            >
              {t.doodleSubmit}
            </button>
          </div>
        </section>
      )}

      {/* Staggered Fade-In Doodle & Message Grid */}
      <div
        key={fadeEpoch}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {doodles.map((item, idx) => {
          const hearted = myHearts.includes(item.id);
          return (
            <article
              key={`${item.id}-${fadeEpoch}`}
              style={
                dataSaver
                  ? undefined
                  : { animationDelay: `${Math.min(idx * 170, 1500)}ms` }
              }
              className="zine-card p-4 flex flex-col justify-between gap-3 doodle-fade-in"
            >
              <div className="space-y-3">
                <div
                  className={`rounded-xl border border-[#E3DAF0] dark:border-[#352D48] overflow-hidden aspect-[16/10] flex items-center justify-center ${
                    item.surface === 'dark' ? 'bg-[#15121D]' : 'bg-[#FAF7FC]'
                  }`}
                >
                  <img
                    src={item.imageDataUrl}
                    alt={item.caption || `Doodle by ${item.handle}`}
                    className="w-full h-full object-contain"
                  />
                </div>

                {item.caption && (
                  <p className="text-sm text-[#231B2E] dark:text-[#DFD7EC] leading-snug px-0.5">
                    {item.caption}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 text-xs text-[#5F5570] dark:text-[#B6ABC9]">
                <span className="truncate">
                  {item.handle} · {formatRelativeTime(item.createdAt)}
                </span>

                <button
                  type="button"
                  onClick={() => onToggleHeart(item.id)}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-medium inline-flex items-center gap-1 transition-colors shrink-0 ${
                    hearted
                      ? 'border-[#6D1D8E] bg-[#EFE9FA] dark:bg-[#2D2440] text-[#6D1D8E] dark:text-[#C7B3F2]'
                      : 'border-[#E3DAF0] dark:border-[#352D48] text-[#5F5570] dark:text-[#B6ABC9] hover:border-[#9B7EDB]'
                  }`}
                >
                  <Heart
                    className={`w-3 h-3 ${hearted ? 'fill-current' : ''}`}
                  />
                  <span>{t.wallFeltThis}</span>
                  <span className="tabular-nums">({item.hearts})</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
