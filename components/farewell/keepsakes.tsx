import { CREAM, RED, YELLOW } from "./palette";

/**
 * Los objetos del agradecimiento. Van DENTRO del texto, a la altura de la letra,
 * y por eso se ocultan a los lectores de pantalla: la palabra de al lado ya los
 * nombra.
 */
const base = { viewBox: "0 0 64 64", "aria-hidden": true, focusable: false } as const;
type Props = { className?: string };

export function DonatedBag({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M14 60C6 44 10 26 22 20l-6-12h32l-6 12c12 6 16 24 8 40Z" fill={CREAM} />
      <path d="M20 20h24" stroke={RED} strokeWidth="5" strokeLinecap="round" />
      <path d="M32 52C22 44 20 39 23 35.5c3-3 7-1.5 9 1.5 2-3 6-4.5 9-1.5 3 3.5 1 8.5-9 16.5Z" fill={RED} />
    </svg>
  );
}

export function StackedBoxes({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M4 34h28v26H4Z" fill="#c17f47" />
      <path d="M32 34h28v26H32Z" fill="#e4ae72" />
      <path d="M17 8h30v26H17Z" fill="#d3935a" />
      <path d="M14 34h8v13h-8ZM42 34h8v13h-8ZM28 8h8v13h-8Z" fill={CREAM} />
    </svg>
  );
}

export function Telephone({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M14 30h36l8 26a4 4 0 0 1-4 5H10a4 4 0 0 1-4-5Z" fill="#2f86cf" />
      <path d="M4 22C4 8 18 5 32 5s28 3 28 17v5a3 3 0 0 1-3 3H46a3 3 0 0 1-3-3v-5H21v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z" fill="#1d5c98" />
      <circle cx="32" cy="44" r="11" fill={CREAM} />
      <circle cx="32" cy="44" r="4" fill={YELLOW} />
    </svg>
  );
}

export function ClosedSign({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M12 26 32 6l20 20" stroke={CREAM} strokeWidth="3" fill="none" strokeLinejoin="round" />
      <circle cx="32" cy="6" r="4" fill={YELLOW} />
      <rect x="3" y="25" width="58" height="32" rx="5" fill={RED} />
      <path d="M14 41h36" stroke={CREAM} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
