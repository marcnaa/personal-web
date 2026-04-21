type PencilProps = {
  className?: string;
  label?: string;
};

export function PencilUnderline({ className = "" }: PencilProps) {
  return (
    <svg className={`pencil-mark ${className}`} viewBox="0 0 220 18" aria-hidden="true">
      <path d="M4 10.1 C42 6.7 72 8.4 108 9.2 C149 10.2 183 6.2 216 8.8" />
      <path d="M7 12.8 C55 10.2 101 11.8 148 10.7 C177 10.1 196 9.6 214 11.6" />
    </svg>
  );
}

export function PencilArrow({ className = "" }: PencilProps) {
  return (
    <svg className={`pencil-mark ${className}`} viewBox="0 0 130 72" aria-hidden="true">
      <path d="M6 52 C31 18 68 12 112 18" />
      <path d="M100 8 C106 11 114 15 122 21" />
      <path d="M101 31 C107 27 116 23 122 21" />
      <path d="M8 55 C33 23 70 16 110 21" />
    </svg>
  );
}

export function PencilCircle({ className = "" }: PencilProps) {
  return (
    <svg className={`pencil-mark ${className}`} viewBox="0 0 128 58" aria-hidden="true">
      <path d="M8 28 C8 12 37 5 67 7 C101 9 122 18 119 34 C116 50 86 55 53 51 C24 48 7 42 8 28" />
      <path d="M11 30 C10 17 34 8 66 9 C99 11 117 20 116 33 C114 47 85 52 53 49 C25 46 12 40 11 30" />
    </svg>
  );
}

export function PencilFrame({ className = "" }: PencilProps) {
  return (
    <svg className={`pencil-mark ${className}`} viewBox="0 0 260 260" aria-hidden="true">
      <path d="M132 8 C192 9 247 53 250 127 C253 197 200 252 131 251 C61 250 10 202 9 130 C8 60 61 7 132 8" />
      <path d="M130 13 C194 14 242 56 245 126 C248 194 198 246 130 245 C64 244 15 198 15 131 C15 63 64 12 130 13" />
      <path d="M30 69 C42 39 74 22 108 17" />
    </svg>
  );
}
