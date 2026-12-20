import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Photo } from '../components/Photo'
import { Stretch } from '../components/Stretch'
import { values, images } from '../data/content'

export function PointOfView() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(1)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '[data-pov-track]',
        { xPercent: -8 },
        {
          xPercent: 2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.from('[data-pov-card]', {
        y: 90,
        autoAlpha: 0,
        duration: 1.4,
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-pov-cards]', start: 'top 85%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative overflow-hidden bg-cream pb-16 lg:h-[56.25rem] lg:pb-0">
      <div aria-hidden="true" className="pointer-events-none select-none px-3 lg:absolute lg:top-[0.4rem] lg:left-[0.9rem] lg:px-0">
        <div data-pov-track>
          <Stretch
            className="w-full lg:w-[88.2rem]"
            textClassName="font-display text-[22vw] leading-[0.86] text-ghost uppercase lg:text-(length:--pov-size)"
          >
            Point of view
          </Stretch>
        </div>
      </div>

      <h2 className="sr-only">Point of view</h2>

      <div
        data-pov-cards
        className="mt-10 flex flex-col items-center gap-4 px-5 lg:absolute lg:top-[21rem] lg:left-1/2 lg:mt-0 lg:h-[29rem] lg:-translate-x-1/2 lg:flex-row lg:gap-[1.25rem] lg:px-0"
      >
        {values.map((v, i) => {
          const isOpen = i === open
          return (
            <article
              key={v.index}
              data-pov-card
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              tabIndex={0}
              className={`relative flex w-full max-w-[20rem] cursor-default flex-col items-center justify-center overflow-hidden rounded-full text-center outline-none transition-[height,width,background-color] duration-[900ms] ease-out-expo lg:w-[16.1rem] ${
                isOpen ? 'h-[26rem] bg-chip-deep lg:h-[29rem] lg:w-[17.3rem]' : 'h-[15rem] bg-chip lg:h-[20.9rem]'
              }`}
            >
              <div
                className={`overflow-hidden rounded-full transition-[width,height,opacity,margin] duration-[900ms] ease-out-expo ${
                  isOpen ? 'mb-[1.6rem] size-[11rem] opacity-100 lg:size-[14.4rem]' : 'mb-0 size-0 opacity-0'
                }`}
              >
                <Photo src={v.image} fallbackSrc={images.povQuality} alt={`${v.title}`} className="h-full w-full" tone="warm" />
              </div>
              <span className="t-micro text-muted">[{v.index}]</span>
              <h3 className="mt-1.5 text-[1.25rem] leading-none font-medium tracking-[-0.02em] lg:mt-[0.5rem] lg:text-[1.3rem]">{v.title}</h3>
              <p className="mt-2.5 t-micro text-ink/70 lg:mt-[0.75rem]">
                {v.text[0]}
                <br />
                {v.text[1]}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
