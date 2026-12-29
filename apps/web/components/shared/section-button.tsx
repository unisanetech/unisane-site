'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, type ComponentProps, type ReactNode } from 'react'

function goToSection(id: string) {
  const section = document.getElementById(id)
  if (!section) return
  if (section.tabIndex < 0) section.tabIndex = -1
  section.focus({ preventScroll: true })
  section.scrollIntoView()
}

export function SectionButton({
  targetId,
  onClick,
  ...props
}: ComponentProps<'button'> & { targetId: string }) {
  return (
    <button
      {...props}
      type="button"
      aria-controls={targetId}
      onClick={(event) => {
        onClick?.(event)
        // A selection can replace the destination panel before it receives focus.
        if (!event.defaultPrevented)
          requestAnimationFrame(() => goToSection(targetId))
      }}
    />
  )
}

// Pass the section only to the next client navigation. The URL stays shareable.
let pending: { href: string; targetId: string } | undefined

export function useSectionNavigation(pathname: string) {
  useEffect(() => {
    const next = pending
    pending = undefined
    if (next?.href === pathname) goToSection(next.targetId)
  }, [pathname])
}

export function SectionLink({
  href,
  targetId,
  prefetch,
  ...props
}: {
  href: string
  targetId?: string
  prefetch?: boolean
  className?: string
  children: ReactNode
}) {
  const pathname = usePathname()
  if (!targetId) return <Link href={href} prefetch={prefetch} {...props} />
  if (pathname === href) return <SectionButton targetId={targetId} {...props} />
  return (
    <Link
      {...props}
      href={href}
      prefetch={prefetch}
      data-section={targetId}
      scroll={false}
      onNavigate={() => {
        pending = { href, targetId }
      }}
    />
  )
}
