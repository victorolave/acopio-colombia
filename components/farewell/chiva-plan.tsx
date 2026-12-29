import { Chiva } from "@/components/farewell/chiva";
import styles from "@/components/farewell/farewell.module.css";

/**
 * La misma chiva, ahora como plano: el código abierto son los planos, y quien
 * los necesite puede armar la suya. El techo va vacío a propósito, porque los
 * centros no se heredan de esta emergencia.
 *
 * Se oculta a los lectores de pantalla: el texto de la sección ya dice lo mismo.
 */
export function ChivaPlan({ className }: { className?: string }) {
  return (
    <svg viewBox="-50 -268 440 340" className={className} aria-hidden focusable={false}>
      <g className={styles.plan}>
        <Chiva loaded={false} night={false} />
      </g>
      <g className={styles.measure}>
        {/* Carga pendiente: la silueta punteada de lo que pone quien lo reutilice */}
        <path d="M4-182v-40h50v40M58-182v-30h44v30M106-182v-46h50v46M160-182v-34h50v34" strokeDasharray="5 5" />
        {/* Cotas */}
        <path d="M-18 24H338M-18 16v16M338 16v16" />
        <path d="M362-176V3M354-176h16M354 3h16" />
      </g>
      <g className={styles.note} textAnchor="middle">
        <text x="107" y="-244">Aquí van tus centros</text>
        <text x="160" y="52">Mapa, buscador y registro</text>
      </g>
    </svg>
  );
}
