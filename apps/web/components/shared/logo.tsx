import Link from 'next/link'

export function Logo({ slot }: { slot?: string }) {
  return (
    <Link
      slot={slot}
      prefetch={false}
      className="logo"
      href="/"
      aria-label="Unisane home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- The logo is a fixed-size local SVG. */}
      <img
        alt=""
        width={876}
        height={200}
        src="/images/brand/unisane-header.28891c64873d.svg"
        loading="lazy"
        decoding="async"
      />
    </Link>
  )
}
