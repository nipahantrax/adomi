/**
 * Logotipo oficial de Adomi — Médicos a Domicilio (Telemedicina & Atención Directa).
 * Replica fielmente el isotipo A + Techo de Hogar + Cruz Médica en degradado
 * azul marino (#0B2846) -> cian (#0097DB) -> turquesa (#06D6A0).
 */
export function AdomiIcon({ className = 'h-10 w-10', idSuffix = 'hdr' }) {
  const gradMain = `adomiMain-${idSuffix}`;
  const gradRoof = `adomiRoof-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradMain}
          x1="16"
          y1="104"
          x2="104"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0B2846" />
          <stop offset="50%" stopColor="#0097DB" />
          <stop offset="100%" stopColor="#06D6A0" />
        </linearGradient>
        <linearGradient
          id={gradRoof}
          x1="30"
          y1="26"
          x2="104"
          y2="98"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="55%" stopColor="#00A6E8" />
          <stop offset="100%" stopColor="#06D6A0" />
        </linearGradient>
      </defs>

      {/* Estructura A con base abierta redondeada */}
      <path
        d="M46 86 L39 98 C36.5 102.5 32 104 26.5 104 C19.5 104 15.5 98 18.8 91.5 L51.5 21 C55 13.8 65 13.8 68.5 21 L101.2 91.5 C104.5 98 100.5 104 93.5 104 C88 104 83.5 102.5 81 98 L74 86"
        stroke={`url(#${gradMain})`}
        strokeWidth="7.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Techo de casa */}
      <path
        d="M16 56 L60 25 L104 56"
        stroke={`url(#${gradRoof})`}
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cruz médica central */}
      <path
        d="M54 47 C54 44.8 55.8 43 58 43 H62 C64.2 43 66 44.8 66 47 V57 H76 C78.2 57 80 58.8 80 61 V65 C80 67.2 78.2 69 76 69 H66 V79 C66 81.2 64.2 83 62 83 H58 C55.8 83 54 81.2 54 79 V69 H44 C41.8 69 40 67.2 40 65 V61 C40 58.8 41.8 57 44 57 H54 V47 Z"
        stroke={`url(#${gradMain})`}
        strokeWidth="6.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AdomiLogo({
  dark = false,
  showSubline = true,
  compactMobile = false,
  idSuffix = 'main',
}) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-11 sm:w-11 ${
          dark
            ? 'bg-white shadow-sm'
            : 'bg-white shadow-2xs ring-1 ring-azure/15'
        }`}
      >
        <AdomiIcon className="h-8 w-8 sm:h-9 sm:w-9" idSuffix={idSuffix} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[18px] font-extrabold tracking-tight sm:text-[21px] ${
            dark ? 'text-white' : 'text-[#0B2846]'
          }`}
        >
          Adomi
        </span>
        {showSubline && (
          <span
            className={`mt-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.08em] ${
              compactMobile ? 'hidden min-[460px]:block' : 'block'
            } ${dark ? 'text-[#38BDF8]' : 'text-[#0097DB]'}`}
          >
            Médicos a Domicilio
          </span>
        )}
      </span>
    </span>
  );
}
