// Small editorial illustrations. The surrounding control supplies the accessible name.
const artwork = {
  bank: (
    <>
      <path fill="#83bdff" d="M4 17 25 5l21 12v3H4z" />
      <path d="M10 20v18m5-18v18m8-18v18m5-18v18m8-18v18m5-18v18M6 38h38v5H6z" />
      <circle cx="25" cy="14" r="2" fill="white" />
    </>
  ),
  cash: (
    <>
      <path d="M5 18V8h35v24H5z" />
      <path fill="#63d5b3" d="M10 16h35v23H10z" />
      <circle cx="27.5" cy="27.5" r="7" fill="white" />
      <path d="M14 27h2m23 0h2M5 34H2V12" />
    </>
  ),
  ledger: (
    <>
      <path fill="#ffda42" d="M11 5h28v38H11z" />
      <path fill="white" d="M19 12h15v9H19z" />
      <path d="M6 12h8m-8 9h8m-8 9h8m-8 8h8m6-10h13m-13 6h10" />
    </>
  ),
  truck: (
    <>
      <path fill="#83bdff" d="M7 11h23v24H7z" />
      <path fill="#fff" d="M30 18h9l7 9v8H30z" />
      <path d="M35 18v9h11M3 19h12M1 25h10" />
      <circle fill="white" cx="15" cy="36" r="5" />
      <circle fill="white" cx="37" cy="36" r="5" />
    </>
  ),
  outlets: (
    <>
      <path d="M8 23v20h34V23M4 43h42" />
      <path
        fill="#63d5b3"
        d="M4 18 10 7h30l6 11a7 7 0 0 1-14 0 7 7 0 0 1-14 0 7 7 0 0 1-14 0Z"
      />
      <path d="m18 18 2-11m12 11L30 7M14 43V30h9v13m5-13h9v7h-9Z" />
    </>
  ),
  stock: (
    <>
      <path fill="var(--box-color, #ffda42)" d="m5 14 20 10v21L5 35Z" />
      <path d="M5 14 25 5l20 9v21L25 45M25 24l20-10" />
      <path fill="white" d="m13 18 20-9 5 2-20 10v8l-5-2Z" />
      <path d="m31 35 7-3" />
    </>
  ),
}

export type IllustrationName = keyof typeof artwork

export function IndustryIcon({
  name,
  size,
}: {
  name: IllustrationName
  size: number
}) {
  return (
    <svg
      viewBox="0 0 50 50"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={size < 40 ? 1.9 : 1.55}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {artwork[name]}
    </svg>
  )
}
