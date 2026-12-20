import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Photo } from '../components/Photo'
import { Lines } from '../components/Lines'
import { PillButton } from '../components/PillButton'
import { looks } from '../data/content'

export function Lookbook() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.from('[data-look]', {
        yPercent: 22,
        autoAlpha: 0,
        duration: 1.6,
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-looks]', start: 'top 85%', once: true },
      })
      gsap.from('[data-look] [data-photo]', {
        scale: 1.3,
        duration: 2.2,
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-looks]', start: 'top 85%', once: true },
      })

      // The middle card's top opens into an arch as the row scrolls into place
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          '[data-arch]',
          { borderTopLeftRadius: '1.75rem', borderTopRightRadius: '1.75rem' },
          {
            borderTopLeftRadius: '13.7rem',
            borderTopRightRadius: '13.7rem',
            ease: 'none',
            scrollTrigger: { trigger: '[data-looks]', start: 'top 90%', end: 'top 30%', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="lookbook" className="relative bg-cream px-5 pt-20 pb-20 lg:h-[78.6rem] lg:px-[2.4rem] lg:pt-[15.75rem] lg:pb-0">
      <div className="relative lg:h-[16rem]">
        <p data-reveal="fade" className="t-xs lg:absolute lg:top-0 lg:left-0">
          The Lookbook 2026
        </p>
        <Lines
          lines={['Wear your own', 'perspective.']}
          className="mt-4 font-head text-[12vw] leading-[1] lg:absolute lg:top-[0.95rem] lg:right-[26.95rem] lg:mt-0 lg:text-right lg:text-[4.9rem] lg:leading-[1.1]"
        />
        <div data-reveal="fade" className="mt-6 lg:absolute lg:top-[3rem] lg:right-0 lg:mt-0">
          <PillButton>View the lookbook</PillButton>
        </div>
      </div>

      <div data-looks className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-4 lg:mt-0 lg:gap-[1.5rem]">
        {looks.map((l) => (
          <figure key={l.index} data-look className="group">
            <div
              data-arch={l.shape === 'arch' ? '' : undefined}
              className={`relative aspect-[439/572] overflow-hidden ${l.shape === 'arch' ? 'rounded-t-[50vw] rounded-b-[1.75rem] lg:rounded-t-[13.7rem]' : 'rounded-[1.75rem]'}`}
            >
              <Photo
                src={l.image}
                alt={`Look ${l.index}: ${l.title}`}
                className="h-full w-full"
                imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
              />
            </div>
            <figcaption className="mt-3 t-xs font-medium lg:mt-[2.3rem] lg:text-[0.75rem]">
              Look {l.index}/ {l.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
