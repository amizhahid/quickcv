export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="48" height="48" rx="11" fill="#3157d5" />
      <rect x="14" y="7" width="20" height="33" rx="3" fill="#ffffff" />
      <path d="M27 7 L34 14 L27 14 Z" fill="#dce6ff" />
      <rect x="18.5" y="19" width="11" height="2.4" rx="1.2" fill="#3157d5" />
      <rect x="18.5" y="24.5" width="11" height="2.4" rx="1.2" fill="#7f9bff" />
      <rect x="18.5" y="30" width="7" height="2.4" rx="1.2" fill="#a9bcff" />
      <circle cx="35" cy="36" r="8" fill="#10b981" stroke="#ffffff" strokeWidth="2.5" />
      <path
        d="M31.2 36.2 L34.1 39 L39 33.4"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ markSize = 32, textClassName = "" }: { markSize?: number; textClassName?: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={markSize} />
      <span className={`font-bold leading-none text-slate-900 ${textClassName}`}>
        QuickCV<span className="text-indigo-600">.cv</span>
      </span>
    </span>
  );
}
