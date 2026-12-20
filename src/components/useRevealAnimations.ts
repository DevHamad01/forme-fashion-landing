import type { RefObject } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap'

/**
 * Wires up the shared scroll reveals declared in markup with `data-reveal`:
 *
 * - `lines`   masked lines slide up one after another
 * - `fade`    element rises and fades in
 * - `clip`    shape opens from the bottom while its image settles from a zoom
 * - `stagger` direct `[data-reveal-item]` children fade up in sequence
 *
 * `data-delay` (seconds) offsets any of them.
 */
export function useRevealAnimations(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const els = gsap.utils.toArray<HTMLElement>('[data-reveal]')

      els.forEach((el) => {
        const type = el.dataset.reveal
        const delay = Number(el.dataset.delay ?? 0)
        const scrollTrigger = { trigger: el, start: 'top 88%', once: true }

        if (type === 'lines') {
          gsap.from(el.querySelectorAll('[data-line]'), {
            yPercent: 110,
            rotate: 2,
            duration: 1.3,
            stagger: 0.09,
            delay,
            scrollTrigger,
          })
        } else if (type === 'fade') {
          gsap.from(el, { y: 40, autoAlpha: 0, duration: 1.2, delay, scrollTrigger })
        } else if (type === 'clip') {
          const tl = gsap.timeline({ delay, scrollTrigger })
          tl.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' },
          )
          const img = el.querySelector('[data-photo]')
          if (img) tl.from(img, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.25)
        } else if (type === 'stagger') {
          gsap.from(el.querySelectorAll(':scope > [data-reveal-item]'), {
            y: 50,
            autoAlpha: 0,
            duration: 1.2,
            stagger: 0.1,
            delay,
            scrollTrigger,
          })
        }
      })

      // Images inside a section move a little slower than the page.
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 10)
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      ScrollTrigger.refresh()
    },
    { scope },
  )
}
