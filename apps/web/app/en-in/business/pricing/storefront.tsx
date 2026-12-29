export function Storefront({ plus }: { plus: boolean }) {
  return (
    <svg
      viewBox="0 0 180 116"
      fill="none"
      stroke="#272939"
      strokeWidth="1.65"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle
        cx="98"
        cy="85"
        r="74"
        stroke="none"
        fill={plus ? '#d7e1ff' : '#ffe2ad'}
      />
      <path d="M20 38q4-1 7 4 2-6 7-6m5-9q4 0 6 4 2-5 6-5" />
      {plus ? (
        <>
          <path fill="#a2b7ff" d="M56 24h84v34H56z" />
          <path fill="white" d="M52 18h92v7H52z" />
          {[64, 89, 114].map((x) => (
            <g key={x} transform={`translate(${x} 33)`}>
              <path fill="white" d="M0 0h18v16H0z" />
              <path d="M9 0v16M0 6h18" />
            </g>
          ))}
          <path fill="white" d="M45 64h106v54H45z" />
          <path fill="#6488ec" d="M49 56h98l10 11H39z" />
          <path fill="white" d="M39 67h118v5H39z" />
          <path fill="#a2b7ff" d="M55 118V81h21v37" />
          <path fill="white" d="M60 86h11v12H60z" />
          <path d="M60 104v4" />
          <path fill="#6488ec" d="M85 118V80h56v38" />
          <path fill="#d7e1ff" d="M83 78h60v12H83z" />
          <path d="M84 84h58" />
          {[
            [94, 106],
            [113, 106],
            [103, 93],
          ].map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path fill="#ffce7a" d="M0 0h19v13H0z" />
              <path fill="white" d="M7 0h5v5H7z" />
            </g>
          ))}
        </>
      ) : (
        <>
          <path fill="#fffaf2" d="M48 60h96v58H48z" />
          <path fill="#ffce7a" d="M48 100h96v18H48z" />
          <circle cx="96" cy="37" r="16" fill="white" />
          <path fill="#ffce7a" d="M89 33h14l1 11H88z" />
          <path d="M93 35v-4a3 3 0 1 1 6 0v4" />
          <path fill="white" d="M57 73h42v21H57zm53 45V73h24v45" />
          <path fill="#ffce7a" d="M115 78h14v16h-14zM54 94h48v5H54z" />
          <path d="M115 100v5M78 73v21m-15-7 7-7m-3 8 3-3m14 1 6-6" />
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              fill={i % 2 ? 'white' : '#f59956'}
              d={`M${40 + i * 16} 61L${47 + i * 14} 47h14L${56 + i * 16} 61a8 7 0 0 1-16 0Z`}
            />
          ))}
          <path d="M40 61h112" />
        </>
      )}
      <path
        fill="#85c4a5"
        d="M23 87a8 8 0 0 1-1-13c-1-19 15-21 16 0a8 8 0 0 1-1 13c6 16-22 17-14 0Z"
      />
      <path d="M30 74v34m0-17-4-5m4-4 4-5" />
      <path fill="white" d="M20 103h20l-2 14H22z" />
      <path
        fill="#85c4a5"
        d="M140 117q-5-13 5-14 1-18 11-13 5 2 4 13 12-2 12 14"
      />
      <path d="m151 116-3-6m9 3 3-5" />
    </svg>
  )
}
