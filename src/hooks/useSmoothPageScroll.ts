import { useEffect, useRef } from 'react'

const SECTION_SELECTOR = '.snap-section'
const EDGE_TOLERANCE = 4 // px slack when deciding if a section edge is reached

function getSections(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR))
}

/**
 * Full-page section scrolling.
 *
 * Scrolling advances one section at a time with a smooth native animation.
 * Sections taller than the viewport stay freely scrollable — the snap to the
 * next/previous section only triggers once the current section's edge is
 * reached. Native `scrollIntoView` is used so framer-motion `whileInView`
 * reveal animations fire correctly as sections enter the viewport.
 */
export function useSmoothPageScroll(enabled = true) {
  const animating = useRef(false)
  const touchStartY = useRef(0)

  useEffect(() => {
    if (!enabled) return
    // Respect users who prefer reduced motion — leave native scrolling alone.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const currentIndex = (): number => {
      const sections = getSections()
      const mid = window.scrollY + window.innerHeight / 2
      let idx = 0
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= mid) idx = i
      }
      return idx
    }

    const goTo = (index: number) => {
      const sections = getSections()
      const target = sections[Math.max(0, Math.min(sections.length - 1, index))]
      if (!target) return
      animating.current = true
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })

      // Release the lock when the smooth scroll settles. `scrollend` is the
      // reliable signal in modern browsers; a timeout is the fallback.
      const release = () => {
        animating.current = false
        window.removeEventListener('scrollend', release)
      }
      window.addEventListener('scrollend', release)
      window.setTimeout(release, 900)
    }

    /** Returns true if the gesture was consumed (should preventDefault). */
    const handleDirection = (dir: 1 | -1): boolean => {
      const sections = getSections()
      const idx = currentIndex()
      const rect = sections[idx].getBoundingClientRect()

      if (dir > 0) {
        // More of this (tall) section below the fold? Let it scroll natively.
        if (rect.bottom > window.innerHeight + EDGE_TOLERANCE) return false
        if (idx < sections.length - 1) {
          goTo(idx + 1)
          return true
        }
        return false
      } else {
        // More of this section above the fold? Let it scroll natively.
        if (rect.top < -EDGE_TOLERANCE) return false
        if (idx > 0) {
          goTo(idx - 1)
          return true
        }
        return false
      }
    }

    const onWheel = (e: WheelEvent) => {
      if (animating.current) {
        e.preventDefault()
        return
      }
      if (Math.abs(e.deltaY) < 4) return
      const consumed = handleDirection(e.deltaY > 0 ? 1 : -1)
      if (consumed) e.preventDefault()
    }

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (animating.current) return
      const delta = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(delta) < 50) return
      handleDirection(delta > 0 ? 1 : -1)
    }

    const onKey = (e: KeyboardEvent) => {
      if (animating.current) return
      if (['ArrowDown', 'PageDown'].includes(e.key)) {
        if (handleDirection(1)) e.preventDefault()
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        if (handleDirection(-1)) e.preventDefault()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('keydown', onKey)
    }
  }, [enabled])
}
