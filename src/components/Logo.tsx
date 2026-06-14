export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fg-grad" x1="0" y1="0" x2="32" y2="32">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#fg-grad)" />
        <path
          d="M10 22V10h9M10 16h7"
          stroke="#0a0a14"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="21" r="2.4" fill="#0a0a14" />
      </svg>
      <span className="text-xl font-bold tracking-tight text-white">
        Flow<span className="text-brand-400">Genix</span>
      </span>
    </div>
  );
}
