import { Chiva } from "./chiva";
import styles from "./farewell.module.css";
import { BLUE, GREEN, RED, YELLOW } from "./palette";

/**
 * El mismo paisaje de los Andes en dos momentos. Abre la página de noche y la
 * cierra al amanecer: la repetición es la historia.
 *
 * Todo es SVG propio en el servidor, sin imágenes ni JavaScript: quien entra con
 * mala señal ve lo mismo que los demás.
 */
type Palette = {
  far: string;
  snow: string;
  mid: string;
  near: string;
  crop: string;
  hill: string;
  road: string;
  front: string;
  trunk: string;
  frond: string;
  wall: string;
  roof: string;
  window: string;
};

const PALETTES: Record<"night" | "dawn", Palette> = {
  night: {
    far: "#1b5557",
    snow: "#cfe6dd",
    mid: "#154748",
    near: "#103b3b",
    crop: "#1c5650",
    hill: "#0c2f30",
    road: "#3b6a5f",
    front: "#06191d",
    trunk: "#8fb3a2",
    frond: "#2f7a63",
    wall: "#a9c5b5",
    roof: "#9c4a35",
    window: "#ffc861",
  },
  dawn: {
    far: "#d9805f",
    snow: "#fff3dd",
    mid: "#8a9a6a",
    near: "#4c8a63",
    crop: "#2f7353",
    hill: "#1f6b51",
    road: "#efc78c",
    front: "#0b3b33",
    trunk: "#f3dfba",
    frond: "#17694c",
    wall: "#fff4de",
    roof: "#c9552f",
    window: "#2f6f78",
  },
};

export function Scene({ time, className }: { time: "night" | "dawn"; className?: string }) {
  const c = PALETTES[time];
  const night = time === "night";

  return (
    <svg
      viewBox="0 -140 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={
        night
          ? "Ilustración: una chiva cargada de cajas, costales y cobijas cruza de noche la cordillera, junto a un pueblo con las ventanas encendidas."
          : "Ilustración: amanece sobre la misma cordillera y la chiva regresa vacía, después de entregar la ayuda."
      }
      className={className}
    >
      {night && (
        <defs>
          <linearGradient id="farewell-beam" x1="0" x2="1">
            <stop offset="0" stopColor="#ffe39a" stopOpacity="0.6" />
            <stop offset="1" stopColor="#ffe39a" stopOpacity="0" />
          </linearGradient>
        </defs>
      )}

      {night ? <Stars /> : <circle className={styles.sun} cx="640" cy="330" r="120" fill="#fff0c2" />}

      {/* Cordillera lejana, con su nevado */}
      <path
        d="M0 470 120 400 210 440 340 340 430 400 520 355 640 430 850 320 985 185 1100 300 1170 268 1270 380 1370 300 1480 390 1600 330V860H0Z"
        fill={c.far}
      />
      <path
        d="M985 185 1100 300 1075 480 1015 345ZM340 340 430 400 420 500 360 420ZM1170 268 1270 380 1245 480 1198 365ZM1370 300 1480 390 1470 500 1400 400Z"
        fill="#000"
        fillOpacity="0.13"
      />
      <path d="M985 185 917 253 943 245 965 273 987 247 1011 279 1029 251 1055 255Z" fill={c.snow} />

      <path d="M0 520C160 440 300 470 430 520S720 600 900 500 1250 420 1600 540V860H0Z" fill={c.mid} />

      {/* Palmas de cera, que solo crecen así de altas en estas montañas */}
      <Palm x={1296} y={640} h={300} c={c} />
      <Palm x={1392} y={640} h={410} c={c} />
      <Palm x={1476} y={640} h={270} c={c} />
      <Palm x={1212} y={640} h={200} s={0.8} c={c} />

      <path d="M0 610C220 520 420 560 620 610S1040 640 1240 560 1500 540 1600 580V860H0Z" fill={c.near} />

      {/* Surcos de café */}
      <g fill="none" stroke={c.crop} strokeWidth="13" strokeLinecap="round" strokeDasharray="0 21">
        {[0, 24, 48, 72, 96].map((d) => (
          <path key={d} d={`M${1100 + d * 0.4} ${638 + d}C1240 ${578 + d} 1420 ${562 + d} 1610 ${606 + d}`} />
        ))}
        {[0, 24, 48, 72].map((d) => (
          <path key={d} d={`M-6 ${634 + d}C130 ${578 + d} 300 ${568 + d} 440 ${600 + d}`} />
        ))}
      </g>

      <Palm x={64} y={690} h={92} s={0.8} c={c} />
      <Palm x={128} y={700} h={135} s={0.85} c={c} />
      <Palm x={432} y={690} h={170} s={0.75} c={c} />

      <Village c={c} />

      <path d="M0 706C250 640 500 664 760 692S1300 704 1600 644V860H0Z" fill={c.hill} />
      <path d="M-20 750C300 706 560 726 800 744S1300 748 1620 696" stroke={c.road} strokeWidth="40" fill="none" />

      <g transform={night ? "translate(838 750) rotate(1)" : "translate(1156 752) scale(-1 1)"}>
        <g className={night ? styles.arrive : undefined}>
          <Chiva night={night} />
        </g>
      </g>

      {/* Primer plano: matas que tapan el borde de la vía */}
      <path d="M0 792C200 770 420 802 700 788S1250 776 1600 800V862H0Z" fill={c.front} />
      <Leaves x={250} y={806} c={c} />
      <Leaves x={600} y={812} s={0.7} c={c} />
      <Leaves x={1190} y={806} s={0.8} c={c} />
      <Leaves x={1430} y={812} s={1.15} c={c} />
    </svg>
  );
}

function Stars() {
  // Dispersión determinista: el servidor y el navegador tienen que coincidir.
  return (
    <g fill="#e8f5ec">
      {Array.from({ length: 90 }, (_, i) => {
        const x = (i * 397 + 53) % 1600;
        const y = ((i * 233) % 440) - 130;
        // Detrás del titular un punto se lee como signo de puntuación.
        if (x < 880 && y > -40) return null;
        return (
          <circle key={i} cx={x} cy={y} r={i % 9 === 0 ? 2.6 : 1.4} fillOpacity={0.35 + ((i * 7) % 6) / 10} />
        );
      })}
    </g>
  );
}

function Palm({ x, y, h, s = 1, c }: { x: number; y: number; h: number; s?: number; c: Palette }) {
  const frond = "M0 0C18-24 52-26 78 14 52-6 24-10 0 0Z";
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-4 0-2.5 ${-h}H2.5L4 0Z`} fill={c.trunk} />
      <g transform={`translate(0 ${-h}) scale(${s})`} fill={c.frond}>
        {[-78, -48, -20, 8, 34].map((a) => (
          <g key={a}>
            <path d={frond} transform={`rotate(${a})`} />
            <path d={frond} transform={`scale(-1 1) rotate(${a})`} />
          </g>
        ))}
        <circle r="6" cy="2" fill={c.trunk} />
      </g>
    </g>
  );
}

function Leaves({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: Palette }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={c.front}>
      {[-68, -40, -14, 12, 38, 66].map((a, i) => (
        <path key={a} d={`M0 10C-16-20-12-${54 + (i % 3) * 10} 0-${84 + (i % 3) * 12} 12-${54 + (i % 3) * 10} 16-20 0 10Z`} transform={`rotate(${a})`} />
      ))}
    </g>
  );
}

type HouseProps = { x: number; y: number; w: number; h: number; trim: string; c: Palette; windows?: number };

function House({ x, y, w, h, trim, c, windows = 2 }: HouseProps) {
  const step = w / (windows + 1);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={-h} width={w} height={h} fill={c.wall} />
      <rect y={-9} width={w} height="9" fill={trim} />
      <path d={`M-7 ${-h}L6 ${-h - 19}H${w - 6}L${w + 7} ${-h}Z`} fill={c.roof} />
      {Array.from({ length: windows + 1 }, (_, i) =>
        i === Math.floor(windows / 2) ? (
          <rect key={i} x={step * i + step / 2 - 5} y={-23} width="10" height="23" fill={trim} />
        ) : (
          <g key={i}>
            <rect x={step * i + step / 2 - 6.5} y={-h + 7} width="13" height="15" fill={trim} />
            <rect x={step * i + step / 2 - 4.5} y={-h + 9} width="9" height="11" fill={c.window} />
          </g>
        ),
      )}
    </g>
  );
}

/** Pueblo de vertiente: tapia blanca, teja de barro y zócalos de colores. */
function Village({ c }: { c: Palette }) {
  return (
    <g>
      <House x={500} y={650} w={56} h={34} trim={BLUE} c={c} />
      <House x={690} y={648} w={60} h={34} trim={RED} c={c} />
      <House x={566} y={646} w={42} h={32} trim={YELLOW} c={c} windows={1} />
      {/* Iglesia */}
      <g transform="translate(618 668)">
        <rect x="0" y="-62" width="58" height="62" fill={c.wall} />
        <path d="M-5-62 29-90 63-62Z" fill={c.roof} />
        <rect x="16" y="-116" width="26" height="60" fill={c.wall} />
        <path d="M11-116 29-152 47-116Z" fill={c.roof} />
        <path d="M29-164v14M24-159h10" stroke={c.wall} strokeWidth="2.5" />
        <path d="M23-90v-9a6 6 0 0 1 12 0v9Z" fill={c.window} />
        <path d="M20 0v-22a9 9 0 0 1 18 0V0Z" fill="#7a3b2a" />
        <circle cx="29" cy="-46" r="6" fill={c.window} />
      </g>
      <House x={470} y={690} w={74} h={38} trim={RED} c={c} windows={3} />
      <House x={556} y={694} w={58} h={36} trim={GREEN} c={c} />
      <House x={682} y={698} w={70} h={38} trim={BLUE} c={c} windows={3} />
      <House x={762} y={690} w={48} h={34} trim={YELLOW} c={c} windows={1} />
    </g>
  );
}
