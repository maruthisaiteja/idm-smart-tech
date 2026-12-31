import { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';

interface GraphPoint {
  month: string;
  value: number;
  delta: string;
}

const POINTS: GraphPoint[] = [
  { month: 'M1', value: 24, delta: '+18%' },
  { month: 'M2', value: 36, delta: '+51%' },
  { month: 'M3', value: 50, delta: '+117%' },
  { month: 'M4', value: 65, delta: '+188%' },
  { month: 'M5', value: 80, delta: '+246%' },
  { month: 'M6', value: 94, delta: '+287%' },
];

const BARS = [28, 42, 56, 70, 84, 96];

function buildSplinePaths(points: GraphPoint[], width = 320, height = 104, padX = 12, padY = 12) {
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;
  const coords = points.map((pt, i) => ({
    x: padX + (i / Math.max(1, points.length - 1)) * usableW,
    y: padY + ((100 - pt.value) / 100) * usableH,
    pt,
  }));

  let lineD = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const cx = (p0.x + p1.x) / 2;
    lineD += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }

  const areaD = `${lineD} L ${coords[coords.length - 1].x} ${height - 4} L ${coords[0].x} ${height - 4} Z`;
  return { coords, lineD, areaD };
}

/**
 * Refined, non-dominant animated side graph built to complement the Hero marketing headline.
 */
export function HeroSideGraph() {
  const [selectedIdx, setSelectedIdx] = useState(5);
  const { coords, lineD, areaD } = buildSplinePaths(POINTS);
  const active = coords[selectedIdx] ?? coords[coords.length - 1];

  return (
    <div className="w-full max-w-[380px] mx-auto lg:ml-auto lg:mr-0 rounded-3xl bg-white/94 backdrop-blur-xs p-5 sm:p-6 ring-1 ring-[#011D42]/10 shadow-[0_18px_46px_-20px_rgba(1,29,66,0.12)]">
      {/* Header Row */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-semibold text-[#2C4473]">
            <TrendingUp className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={2} aria-hidden="true" />
            <span>Organic &amp; Maps Lift</span>
          </div>
          <div className="mt-1 font-serif text-[30px] font-extrabold leading-none tracking-[-0.03em] text-[#011D42] tabular-nums">
            {active.pt.delta}
          </div>
        </div>

        <span className="rounded-full bg-[#FFF5BE] px-2.5 py-1 font-mono text-[11px] font-bold text-[#011D42] ring-1 ring-[#011D42]/10 tabular-nums shrink-0">
          {active.pt.month} · {active.pt.delta}
        </span>
      </div>

      {/* Animated SVG Spline Area Chart */}
      <div className="mt-4 rounded-2xl bg-[#FAF8F5] px-2.5 pt-3 pb-1.5 ring-1 ring-[#011D42]/8">
        <svg
          viewBox="0 0 320 104"
          className="w-full h-[98px] overflow-visible"
          role="img"
          aria-label="Six-month organic and Google Maps growth curve"
        >
          <defs>
            <linearGradient id="heroSideAreaWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FECE03" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#FECE03" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[24, 58, 100].map((y) => (
            <line
              key={y}
              x1="8"
              y1={y}
              x2="312"
              y2={y}
              stroke="rgba(1, 29, 66, 0.08)"
              strokeDasharray={y === 100 ? undefined : '3 5'}
            />
          ))}

          <line
            x1={active.x}
            y1={active.y}
            x2={active.x}
            y2="100"
            stroke="#011D42"
            strokeOpacity="0.2"
            strokeDasharray="3 4"
          />

          <motion.path
            d={areaD}
            fill="url(#heroSideAreaWash)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />

          <motion.path
            d={lineD}
            fill="none"
            stroke="#011D42"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          />

          {coords.map((c, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <g
                key={c.pt.month}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => setSelectedIdx(idx)}
                role="button"
                tabIndex={0}
                aria-label={`${c.pt.month}: ${c.pt.delta}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx={c.x} cy={c.y} r="13" fill="transparent" />
                <motion.circle
                  cx={c.x}
                  cy={c.y}
                  r={isActive ? 6 : 3.5}
                  fill={isActive ? '#FECE03' : '#FFFFFF'}
                  stroke="#011D42"
                  strokeWidth={isActive ? 2.5 : 1.75}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: 0.14 + idx * 0.045,
                    type: 'spring',
                    stiffness: 360,
                    damping: 24,
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Compact Synced 6-Bar Mini Histogram */}
      <div className="mt-3 grid grid-cols-6 gap-1.5 items-end h-[36px] px-1">
        {BARS.map((pct, idx) => {
          const isActive = idx === selectedIdx;
          const pt = POINTS[idx];
          return (
            <button
              key={pt.month}
              type="button"
              onMouseEnter={() => setSelectedIdx(idx)}
              onClick={() => setSelectedIdx(idx)}
              aria-label={`Inspect ${pt.month} growth (${pt.delta})`}
              className="group flex flex-col items-center justify-end h-full gap-1 focus:outline-none"
            >
              <motion.span
                className={`w-full rounded-t-sm transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#FECE03] ring-1 ring-[#011D42]/20'
                    : 'bg-[#011D42]/16 group-hover:bg-[#011D42]/40'
                }`}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(8, pct * 0.22)}px` }}
                transition={{ delay: idx * 0.04, type: 'spring', stiffness: 260, damping: 22 }}
              />
              <span
                className={`font-mono text-[9.5px] leading-none tabular-nums ${
                  isActive ? 'font-bold text-[#011D42]' : 'font-medium text-[#2C4473]'
                }`}
              >
                {pt.month}
              </span>
            </button>
          );
        })}
      </div>

      {/* Minimal 2-Item Footer Strip */}
      <div className="mt-4 pt-3 border-t border-[#011D42]/10 flex items-center justify-between text-[12px] font-semibold text-[#132B5E] tabular-nums">
        <span>
          <strong className="font-serif text-[13.5px] font-extrabold text-[#011D42]">5.2x</strong>{' '}
          ROAS
        </span>
        <span aria-hidden="true" className="text-[#011D42]/25">
          ·
        </span>
        <span>
          <strong className="font-serif text-[13.5px] font-extrabold text-[#011D42]">48h</strong>{' '}
          GBP
        </span>
      </div>
    </div>
  );
}
