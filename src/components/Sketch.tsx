import type { ReactNode } from "react";
import type { SketchName } from "../data/sectionContent";

const cursor = "l0 34 l9 -8 l7 15 l7 -3 l-7 -15 l12 -1 Z";

const drawings: Record<SketchName, ReactNode> = {
  buddy: (
    <>
      <path d="M34 28C92 24 152 25 207 29C210 58 209 88 205 117C148 121 90 121 36 117C32 88 31 57 34 28Z" />
      <path d="M35 45C92 42 150 42 208 46" />
      <path d="M46 37h.5M57 36.500h.5M68 37h.5" strokeWidth="4" />
      <path d="M54 62C76 60 96 61 114 63M54 76C70 74 88 75 101 77M54 90C74 88 92 89 109 91" />
      <path d="M118 121L114 143M124 121L128 143M96 145C112 142 132 142 147 145" />
      <path className="sketch__fill" d={`M150 66${cursor}`} />
      <path d="M137 58L130 52M146 53L144 44M157 55L162 47" />
    </>
  ),
  chip: (
    <>
      <path d="M82 42C108 39 134 40 160 43C162 68 162 94 159 119C133 122 107 121 82 118C79 93 79 67 82 42Z" />
      <path d="M100 60C114 58 128 59 142 61C143 74 143 88 141 101C128 103 114 102 100 100C98 87 98 73 100 60Z" />
      <path d="M96 40V24M112 39V21M128 39V23M144 40V22M96 120V137M112 121V140M128 121V138M144 120V139" />
      <path d="M80 58H62M79 73H58M79 88H61M80 103H59M161 58H180M162 73H183M162 88H179M161 103H182" />
      <path d="M112 82C115 74 119 74 121 81C123 88 127 88 130 79" />
    </>
  ),
  queue: (
    <>
      <path d="M160 52C177 50 194 50 210 53C212 71 211 90 209 107C193 110 176 109 161 107C158 89 157 70 160 52Z" />
      <path d="M174 80C177 72 181 72 184 79C187 87 191 87 195 77" />
      <path d="M32 26C34 22 42 22 43 28C43 34 33 34 32 26ZM31 54C33 50 41 50 42 56C42 62 32 62 31 54ZM32 82C34 78 42 78 43 84C43 90 33 90 32 82ZM31 110C33 106 41 106 42 112C42 118 32 118 31 110ZM32 137C34 133 42 133 43 139C43 145 33 145 32 137Z" />
      <path d="M50 28C90 30 124 45 152 65M50 56C88 57 122 64 150 73M50 83C86 82 118 81 150 81M50 112C88 109 122 99 151 90M50 139C92 135 126 118 154 99" strokeDasharray="7 5" />
    </>
  ),
  desk: (
    <>
      <path d="M58 34C98 31 140 31 180 35C182 55 181 76 179 96C139 99 98 99 60 96C56 76 56 54 58 34Z" />
      <path d="M118 98V116M96 118C111 115 128 115 143 118" />
      <path d="M22 121C88 118 154 118 219 121M36 121V148M205 121V147" />
      <path d="M190 118C189 111 189 105 191 99C197 98 203 98 208 99C210 106 209 112 208 119M80 56L92 66L80 77M100 78H114" />
    </>
  ),
  open: (
    <>
      <path d="M46 92C62 88 78 88 94 91C96 103 95 116 93 128C78 131 62 131 47 128C44 116 43 104 46 92Z" />
      <path d="M44 80C60 70 76 62 92 57" />
      <path className="sketch__drift" d="M118 60C126 56 134 60 134 68C134 76 124 78 119 73C115 69 115 63 118 60ZM126 57V50M126 77V84M135 67H142M116 67H109" />
      <path className="sketch__drift sketch__drift--late" d="M162 94L188 80M184 72C190 68 198 72 198 79M160 92C154 94 152 102 158 105" />
      <path className="sketch__drift sketch__drift--later" d="M166 36C174 34 182 34 190 37L188 52C181 54 174 53 168 51ZM170 34V28M178 33V27M186 34V28" />
    </>
  ),
};

type SketchProps = {
  name: SketchName;
  className?: string;
};

/** Pencil drawings that stand in until there is a real photo. */
export function Sketch({ name, className = "" }: SketchProps) {
  return (
    <svg className={`sketch ${className}`} viewBox="0 0 240 160" aria-hidden="true">
      {drawings[name]}
    </svg>
  );
}
