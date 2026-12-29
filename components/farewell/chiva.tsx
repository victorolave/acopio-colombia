/**
 * La chiva: el bus de carga y pasajeros de las veredas colombianas. Mira a la
 * derecha y su origen (0,0) es el punto donde la rueda trasera toca la vía.
 *
 * `loaded` cuenta la historia: de noche va con el techo lleno de donaciones y al
 * amanecer vuelve vacía, porque ya las entregó.
 */
const RED = "#d5402b";
const YELLOW = "#f7bb3d";
const BLUE = "#2566a8";
const GREEN = "#1f8a63";
const CREAM = "#fff1d6";
const DARK = "#14201f";

export function Chiva({ loaded, night }: { loaded: boolean; night: boolean }) {
  return (
    <g>
      {night && <path d="M322-66 620-34V34L322-52Z" fill="url(#farewell-beam)" />}

      {loaded && <Load />}

      {/* Parrilla del techo */}
      <path d="M-4-176H238M-4-176v14M44-176v14M92-176v14M140-176v14M188-176v14M238-176v14" stroke={DARK} strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Interior y bancas */}
      <rect x="0" y="-152" width="236" height="70" fill={night ? "#ffcf6b" : "#7a4a33"} />
      {[8, 54, 100, 146, 192].map((x, i) => (
        <rect key={x} x={x} y="-112" width="30" height="34" rx="6" fill={[BLUE, GREEN, RED, BLUE, GREEN][i]} />
      ))}
      {[-3, 43, 89, 135, 181, 229].map((x) => (
        <rect key={x} x={x} y="-152" width="7" height="72" fill={RED} />
      ))}

      {/* Techo con fleco de ondas */}
      <rect x="-14" y="-164" width="286" height="13" rx="6" fill={YELLOW} />
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} d={`M${-10 + i * 14.4}-151h14.4a7.2 8 0 0 1-14.4 0Z`} fill={i % 2 ? CREAM : BLUE} />
      ))}

      {/* Cabina y capó */}
      <path d="M236-151H262L276-94H236Z" fill={night ? "#ffe0a0" : "#cfe9ea"} />
      <path d="M262-151h7l15 59h-8Z" fill={RED} />
      <path d="M232-94H284L322-88Q332-86 332-74V-34H232Z" fill={RED} />
      <path d="M244-80h60M244-70h64M244-60h50" stroke={YELLOW} strokeWidth="4" strokeLinecap="round" />
      <rect x="326" y="-80" width="8" height="42" rx="3" fill={CREAM} />
      <circle cx="322" cy="-60" r="9" fill={night ? "#fff3c4" : CREAM} stroke={YELLOW} strokeWidth="4" />

      {/* Costado pintado a mano: franjas, rombos y flores */}
      <rect x="-6" y="-84" width="242" height="54" fill={BLUE} />
      <rect x="-6" y="-84" width="242" height="8" fill={YELLOW} />
      <rect x="-6" y="-38" width="242" height="8" fill={RED} />
      {[20, 72, 124, 176, 228].map((x, i) => (
        <g key={x} transform={`translate(${x - 9} -57)`}>
          <path d="M-22 0 0-16 22 0 0 16Z" fill={i % 2 ? GREEN : RED} />
          <path d="M-13 0 0-9.5 13 0 0 9.5Z" fill={YELLOW} />
          <circle r="4" fill={CREAM} />
        </g>
      ))}
      {[46, 98, 150, 202].map((x) => (
        <g key={x} fill={CREAM} transform={`translate(${x - 9} -57)`}>
          <circle cy="-10" r="3" />
          <circle cy="10" r="3" />
        </g>
      ))}

      {/* Escalera trasera, guardabarros y defensa */}
      <path d="M-18-160V-30M-8-160V-30M-18-140h10M-18-118h10M-18-96h10M-18-74h10M-18-52h10" stroke={night ? "#c9d8cf" : DARK} strokeWidth="3" strokeLinecap="round" />
      <rect x="-14" y="-32" width="352" height="9" rx="4" fill={DARK} />
      <path d="M8-28a38 38 0 0 1 76 0Z" fill={YELLOW} />
      <path d="M240-28a38 38 0 0 1 76 0Z" fill={YELLOW} />
      {[46, 278].map((x) => (
        <g key={x} transform={`translate(${x} -25)`}>
          <circle r="28" fill={DARK} />
          <circle r="15" fill={CREAM} />
          <circle r="9" fill={RED} />
          <circle r="3" fill={YELLOW} />
        </g>
      ))}
    </g>
  );
}

function Box({ x, y, w, h, tone }: { x: number; y: number; w: number; h: number; tone: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y={-h} width={w} height={h} rx="2" fill={tone} />
      <rect y={-h} width={w} height="6" fill="#000" fillOpacity="0.12" />
      <rect x={w / 2 - 5} y={-h} width="10" height={h * 0.55} fill="#f6dcb0" />
    </g>
  );
}

/** Lo que se donó: cajas, costales de comida, cobijas y botellones de agua. */
function Load() {
  return (
    <g>
      <Box x={2} y={-168} w={58} h={44} tone="#d3935a" />
      <Box x={62} y={-168} w={46} h={36} tone="#e4ae72" />
      <Box x={12} y={-212} w={48} h={36} tone="#e9ba82" />
      <Box x={64} y={-204} w={52} h={40} tone="#c17f47" />
      <Box x={36} y={-246} w={46} h={32} tone="#d9a065" />
      {/* Costales */}
      <path d="M112-168c-6-20-2-38 8-46l-5-9h26l-5 9c12 8 15 26 9 46Z" fill={CREAM} />
      <path d="M120-190h18" stroke={RED} strokeWidth="5" strokeLinecap="round" />
      <path d="M142-168c-5-17-2-32 7-39l-4-8h23l-4 8c10 7 13 22 8 39Z" fill="#f0d9ae" />
      <path d="M149-187h15" stroke={GREEN} strokeWidth="5" strokeLinecap="round" />
      {/* Cobijas enrolladas */}
      {[
        [188, -181, RED],
        [214, -181, BLUE],
        [201, -204, YELLOW],
      ].map(([x, y, tone]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          <circle r="13" fill={tone as string} />
          <path d="M0 0a4 4 0 0 1 4-4 7 7 0 0 1-4 12A9 9 0 0 1-6-6" stroke={CREAM} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}
