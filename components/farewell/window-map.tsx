import POINTS from "@/components/farewell/windows.json";
import styles from "./farewell.module.css";

/**
 * Los 144 centros que servía producción el 29 de diciembre de 2026 (108
 * verificados y 36 reportados), dibujados como ventanas encendidas. No coinciden
 * con el seed del repositorio, que tiene menos: la base de datos recibió altas
 * que nunca volvieron a `data/centers.ts`.
 *
 * Es un recuerdo, no un mapa consultable, y está hecho para que no pueda
 * confundirse con uno: sin nombres ni enlaces, con las coordenadas redondeadas a
 * ~1 km y además separadas entre sí para que cada ventana se vea. Nadie puede
 * sacar de aquí una dirección a la que ir.
 */
const SCALE = 46;
const WEST = -79.6;
const NORTH = 12.8;
const GAP = 11;

type Point = [x: number, y: number];

const project = ([latitude, longitude]: number[]): Point => [
  (longitude - WEST) * SCALE,
  (NORTH - latitude) * SCALE,
];

/** Contorno simplificado de Colombia continental, en [longitud, latitud]. */
const OUTLINE = [
  [-66.88,1.25],[-67.07,1.13],[-67.26,1.72],[-67.54,2.04],[-67.87,1.69],[-69.82,1.71],[-69.80,1.09],[-69.22,0.99],
  [-69.25,0.60],[-69.45,0.71],[-70.02,0.54],[-70.02,-0.19],[-69.58,-0.55],[-69.42,-1.12],[-69.44,-1.56],[-69.89,-4.30],
  [-70.39,-3.77],[-70.69,-3.74],[-70.05,-2.73],[-70.81,-2.26],[-71.41,-2.34],[-71.77,-2.17],[-72.33,-2.43],[-73.07,-2.31],
  [-73.66,-1.26],[-74.12,-1.00],[-74.44,-0.53],[-75.11,-0.06],[-75.37,-0.15],[-75.80,0.08],[-76.29,0.42],[-76.58,0.26],
  [-77.42,0.40],[-77.67,0.83],[-77.86,0.81],[-78.86,1.38],[-78.99,1.69],[-78.62,1.77],[-78.66,2.27],[-78.43,2.63],
  [-77.93,2.70],[-77.51,3.33],[-77.13,3.85],[-77.50,4.09],[-77.31,4.67],[-77.53,5.58],[-77.32,5.85],[-77.48,6.69],
  [-77.88,7.22],[-77.75,7.71],[-77.43,7.64],[-77.24,7.94],[-77.47,8.52],[-77.35,8.67],[-76.84,8.64],[-76.09,9.34],
  [-75.67,9.44],[-75.66,9.77],[-75.48,10.62],[-74.91,11.08],[-74.28,11.10],[-74.20,11.31],[-73.41,11.23],[-72.63,11.73],
  [-72.24,11.96],[-71.75,12.44],[-71.40,12.38],[-71.14,12.11],[-71.33,11.78],[-71.97,11.61],[-72.23,11.11],[-72.61,10.82],
  [-72.91,10.45],[-73.03,9.74],[-73.30,9.15],[-72.79,9.09],[-72.66,8.63],[-72.44,8.41],[-72.36,8.00],[-72.48,7.63],
  [-72.44,7.42],[-72.20,7.34],[-71.96,6.99],[-70.67,7.09],[-70.09,6.96],[-69.39,6.10],[-68.99,6.21],[-68.27,6.15],
  [-67.70,6.27],[-67.34,6.10],[-67.52,5.56],[-67.74,5.22],[-67.82,4.50],[-67.62,3.84],[-67.34,3.54],[-67.30,3.32],
  [-67.81,2.82],[-67.45,2.60],[-67.18,2.25],
].map(([longitude, latitude]) => project([latitude, longitude]).map((n) => n.toFixed(1)).join(" "));

/**
 * Separa las ventanas que caerían una encima de otra. Medellín y Bogotá tienen
 * decenas en pocos kilómetros: sin esto se verían como una sola luz, y la página
 * dice que cada centro tiene la suya. Es determinista, así que el HTML no cambia
 * entre compilaciones.
 */
function spread(points: Point[]): Point[] {
  const out = points.map(([x, y], i): Point => [x + Math.cos(i * 2.4) * 0.5, y + Math.sin(i * 2.4) * 0.5]);
  for (let pass = 0; pass < 200; pass++) {
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const dx = out[j][0] - out[i][0];
        const dy = out[j][1] - out[i][1];
        const distance = Math.hypot(dx, dy) || 0.01;
        if (distance >= GAP) continue;
        const push = (GAP - distance) / 2 / distance;
        out[i] = [out[i][0] - dx * push, out[i][1] - dy * push];
        out[j] = [out[j][0] + dx * push, out[j][1] + dy * push];
      }
    }
  }
  return out;
}

const WINDOWS = spread(POINTS.map(project));

/** Referencias para reconocer el país. */
const CITIES: { name: string; at: [number, number]; dx: number; dy?: number }[] = [
  { name: "Barranquilla", at: [10.98, -74.79], dx: -22, dy: -8 },
  { name: "Cúcuta", at: [7.89, -72.5], dx: 24 },
  { name: "Medellín", at: [6.25, -75.57], dx: -48 },
  { name: "Bogotá", at: [4.65, -74.08], dx: 50, dy: -14 },
  { name: "Cali", at: [3.44, -76.52], dx: -30, dy: 12 },
  { name: "Pasto", at: [1.21, -77.28], dx: -20, dy: 20 },
];

export function WindowMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 800"
      role="img"
      aria-label={`Mapa de Colombia con ${POINTS.length} ventanas encendidas, una por cada centro de acopio que estuvo publicado.`}
      className={className}
    >
      <path d={`M${OUTLINE.join("L")}Z`} className={styles.country} strokeLinejoin="round" />
      {WINDOWS.map(([x, y], i) => (
        <rect
          key={i}
          x={(x - 4).toFixed(1)}
          y={(y - 4.5).toFixed(1)}
          width="8"
          height="9"
          rx="1.5"
          className={styles.window}
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
      <g className={styles.city} aria-hidden="true">
        {CITIES.map(({ name, at, dx, dy = 0 }) => {
          const [x, y] = project(at);
          return (
            <text key={name} x={x + dx} y={y + dy} textAnchor={dx > 0 ? "start" : "end"} dominantBaseline="middle">
              {name}
            </text>
          );
        })}
      </g>
    </svg>
  );
}
