import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Photo } from '../components/Photo'
import { Lines } from '../components/Lines'
import { PillButton } from '../components/PillButton'
import { images } from '../data/content'

export function FashionPov() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const st = { trigger: root.current, start: 'top 80%', once: true }

      gsap.fromTo(
        '[data-circle]',
        { clipPath: 'circle(0% at 50% 50%)' },
        { clipPath: 'circle(50% at 50% 50%)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: st },
      )
      gsap.from('[data-circle] [data-photo]', { scale: 1.4, rotate: -6, duration: 2.2, ease: 'expo.out', scrollTrigger: st })
      gsap.from('[data-pov-panel]', { xPercent: 18, autoAlpha: 0, duration: 1.6, ease: 'expo.out', delay: 0.15, scrollTrigger: st })

      gsap.fromTo(
        '[data-forme-word]',
        { yPercent: 60 },
        {
          yPercent: -60,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative bg-cream px-5 pb-20 lg:flex lg:gap-[1.15rem] lg:px-[2.4rem] lg:pb-0">
      <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:mx-0 lg:w-[42rem] lg:max-w-none lg:shrink-0">
        <div data-circle className="absolute inset-0 overflow-hidden rounded-full">
          <Photo src={images.povModel} alt="Blond model with round glasses in a beige jacket" className="h-full w-full" />
        </div>
        <span
          data-forme-word
          aria-hidden="true"
          className="pointer-events-none absolute top-[42%] left-1/2 -translate-x-1/2 font-display text-[22vw] leading-none text-tan/70 uppercase mix-blend-multiply select-none lg:text-[8.6rem]"
        >
          Forme
        </span>
      </div>

      <div
        data-pov-panel
        className="relative mt-4 flex aspect-square w-full flex-col rounded-[1.75rem] bg-ink p-6 text-white lg:mt-0 lg:h-[41.7rem] lg:w-[41.75rem] lg:p-[2.4rem] lg:pt-[3.2rem]"
      >
        <Lines lines={['Fashion with', 'a point of view.']} className="font-head text-[10.5vw] leading-[1] lg:text-[4.55rem] lg:leading-[1.05]" />
        <p data-reveal="fade" className="mt-6 max-w-[24rem] t-xs text-white/70 lg:mt-[2.4rem] lg:w-[23.8rem]">
          FORME brings together modern silhouettes, refined details, and effortless versatility to create a wardrobe that feels
          distinctly yours.
        </p>
        <div className="mt-auto self-end">
          <PillButton tone="light">Discover Forme</PillButton>
        </div>
      </div>
    </section>
  )
}
