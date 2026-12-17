export function RallyrMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" className={className} aria-hidden>
      <path
        d="M120 0H360C426.274 0 480 53.7258 480 120V360C480 426.274 426.274 480 360 480H120C53.7258 480 0 426.274 0 360V120C0 53.7258 53.7258 0 120 0Z"
        fill="#4ADE80"
      />
      <rect x="132" y="96" width="40" height="300" rx="20" fill="#052E16" />
      <path
        d="M172 112C236 84 284 148 356 120C366 116 376 124 374 134L352 238C350 246 344 252 336 254C272 272 228 214 172 238V112Z"
        fill="#052E16"
      />
      <circle cx="152" cy="384" r="34" fill="#052E16" />
    </svg>
  )
}
