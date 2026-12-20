import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Photo } from '../components/Photo'
import { Stretch } from '../components/Stretch'
import { PillButton } from '../components/PillButton'
import { images } from '../data/content'

const FillLine = ({ text }: { text: string }) => (
  <span className="block">
    {text.split(' ').map((w, i) => (
      <span key={i} data-fill className="text-[#d6d0ca]">
        {w}{' '}
      </span>
    ))}
  </span>
)

export function Story() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      // "DESIGNED WITH PURPOSE." darkens word by word as it scrolls up the screen
      gsap.to('[data-fill]', {
        color: '#0e0e0e',
        stagger: 0.4,
        ease: 'none',
        scrollTrigger: { trigger: '[data-fill-block]', start: 'top 62%', end: 'top 22%', scrub: true },
      })

      // Giant ghost word rises and glides sideways
      gsap.from('[data-ghost] [data-ghost-char]', {
        yPercent: 100,
        duration: 1.6,
        stagger: 0.05,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-ghost]', start: 'top 92%', once: true },
      })
      gsap.fromTo(
        '[data-ghost-track]',
        { xPercent: 6 },
        {
          xPercent: -3,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} id="story" className="relative overflow-hidden bg-cream px-5 pt-20 pb-10 lg:h-[75rem] lg:p-0">
      <p data-reveal="fade" className="t-xs lg:absolute lg:top-[7.5rem] lg:left-[2.75rem]">
        The Art of Simplicity
      </p>

      <h2
        aria-label="Less noise. More character. Designed with purpose."
        className="mt-6 font-head text-[11.5vw] leading-[1.02] lg:absolute lg:top-[7.4rem] lg:left-0 lg:mt-0 lg:w-[65.3rem] lg:text-[4.7rem] lg:leading-[1.08]"
      >
        <span data-reveal="lines" aria-hidden="true" className="block lg:text-right">
          <span className="line-mask"><span data-line>Less noise.</span></span>
          <span className="line-mask"><span data-line>More character.</span></span>
        </span>
        <span data-fill-block aria-hidden="true" className="block whitespace-nowrap lg:pl-[46.25rem]">
          <FillLine text="Designed" />
          <FillLine text="With purpose." />
        </span>
      </h2>

      <div className="mt-8 lg:absolute lg:top-[28.6rem] lg:left-[46.25rem] lg:mt-0 lg:w-[29.25rem]">
        <p data-reveal="fade" className="t-xs text-ink/85">
          Every piece blends clean lines, refined details, and timeless elegance, celebrating your unique style with confidence,
          comfort, and effortless sophistication every day.
        </p>
        <div data-reveal="fade" data-delay="0.1" className="mt-6 lg:mt-[2.15rem]">
          <PillButton>Explore our story</PillButton>
        </div>
      </div>

      <div
        data-reveal="clip"
        className="relative mt-10 h-[22rem] w-[15.5rem] overflow-hidden rounded-full lg:absolute lg:top-[26.2rem] lg:left-[2.75rem] lg:mt-0 lg:h-[18.9rem] lg:w-[13.45rem]"
      >
        <div data-parallax="6" className="absolute inset-0">
          <Photo src={images.story} alt="Model in a cream knit sweater" className="h-full w-full" imgClassName="scale-[1.12]" />
        </div>
      </div>

      {/* Giant ghost word */}
      <div data-ghost aria-hidden="true" className="relative mt-10 select-none lg:absolute lg:top-[47.7rem] lg:left-[5.1rem] lg:mt-0">
        <div data-ghost-track className="-mt-[0.04em] overflow-hidden pt-[0.04em]">
          <Stretch
            className="w-full lg:w-[82.8rem]"
            textClassName="font-display text-[33vw] leading-[0.86] text-ghost uppercase lg:text-(length:--designed-size)"
          >
            {[...'DESIGNED'].map((c, i) => (
              <span key={i} data-ghost-char className="inline-block">
                {c}
              </span>
            ))}
          </Stretch>
        </div>
      </div>
    </section>
  )
}
