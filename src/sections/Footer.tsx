import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Stretch } from '../components/Stretch'
import { Lines } from '../components/Lines'
import { PillButton } from '../components/PillButton'
import { Facebook, Instagram, LinkedIn, XLogo } from '../components/Icons'
import { footerLinks } from '../data/content'
import { scrollTo } from '../lib/smooth-scroll'

const socials = [
  { label: 'Facebook', Icon: Facebook },
  { label: 'LinkedIn', Icon: LinkedIn },
  { label: 'X', Icon: XLogo },
  { label: 'Instagram', Icon: Instagram },
]

export function Footer() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      gsap.fromTo(
        '[data-band]',
        { xPercent: 4 },
        {
          xPercent: -2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
        },
      )

      gsap.from('[data-forme-char]', {
        yPercent: 105,
        duration: 1.6,
        stagger: 0.07,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-forme]', start: 'top 95%', once: true },
      })

      gsap.from('[data-footer-row]', {
        autoAlpha: 0,
        y: 20,
        duration: 1,
        stagger: 0.06,
        scrollTrigger: { trigger: '[data-footer-grid]', start: 'top 85%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="relative overflow-hidden bg-ink text-white lg:h-[70rem]">
      {/* Band */}
      <div className="overflow-hidden border-b border-line lg:h-[13.125rem]">
        <div data-band aria-hidden="true" className="px-2 pt-2 lg:px-[0.3rem] lg:pt-[0.25rem]">
          <Stretch className="w-full" textClassName="font-display text-[15vw] leading-[0.86] text-ink-ghost uppercase lg:text-[15rem]">
            Find your signature style.
          </Stretch>
        </div>
      </div>

      <div data-footer-grid className="relative lg:flex">
        {/* Left block */}
        <div className="relative px-5 pt-12 pb-12 lg:h-[32.75rem] lg:w-[45.06rem] lg:border-r lg:border-line lg:p-0">
          <Lines
            lines={['Your next chapter', 'starts here']}
            className="font-head text-[10.5vw] leading-[1] lg:absolute lg:top-[4.2rem] lg:left-[2.4rem] lg:text-[4.7rem] lg:leading-[1.04]"
          />
          <p data-reveal="fade" className="mt-5 max-w-[17rem] t-micro text-white/60 lg:absolute lg:top-[15.2rem] lg:left-[2.4rem] lg:mt-0 lg:w-[14rem]">
            Discover your style. Find your essentials. Make every detail count.
          </p>
          <div data-reveal="fade" className="mt-6 lg:absolute lg:top-[27.3rem] lg:left-[28.9rem] lg:mt-0">
            <PillButton tone="light" onClick={() => scrollTo('#story')}>
              Explore our story
            </PillButton>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 border-t border-line lg:flex-1 lg:border-t-0">
          {Object.entries(footerLinks).map(([heading, links], col) => (
            <nav key={heading} aria-label={heading} className={col === 0 ? 'border-r border-line' : ''}>
              <p data-footer-row className="flex h-[5rem] items-center border-b border-line px-5 t-sm uppercase lg:h-[8.06rem] lg:px-[3.55rem] lg:text-[1rem]">
                {heading}
              </p>
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  data-footer-row
                  onClick={(e) => e.preventDefault()}
                  className="group flex h-[4.5rem] items-center border-b border-line px-5 t-sm text-white/70 transition-colors duration-500 hover:text-white lg:h-[8.2rem] lg:px-[3.55rem] lg:text-[1rem]"
                >
                  <span className="relative">
                    {link}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
                  </span>
                </a>
              ))}
            </nav>
          ))}
        </div>
      </div>

      {/* Socials + copyright */}
      <div className="flex items-end justify-between gap-6 px-5 py-10 lg:absolute lg:top-[50rem] lg:left-[73.9rem] lg:block lg:p-0">
        <ul className="flex gap-3 lg:gap-[1.6rem]">
          {socials.map(({ label, Icon }) => (
            <li key={label}>
              <a
                href="#"
                aria-label={label}
                onClick={(e) => e.preventDefault()}
                className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-500 hover:bg-white hover:text-ink lg:size-[2rem]"
              >
                <Icon className="size-[45%]" />
              </a>
            </li>
          ))}
        </ul>
        <p className="t-micro text-white/45 lg:mt-[14.1rem] lg:ml-[4.56rem]">
          © 2026 Forme Studio
          <br />
          All Rights Reserved
        </p>
      </div>

      {/* Giant wordmark */}
      <div data-forme aria-hidden="true" className="px-4 lg:absolute lg:top-[45.9rem] lg:left-[2.4rem] lg:p-0">
        <Stretch
          className="w-full overflow-hidden pt-[1%] lg:w-[63.6rem]"
          textClassName="font-display text-[44vw] leading-[0.86] text-cream uppercase lg:text-[28.5rem]"
        >
          {[...'FORME'].map((c, i) => (
            <span key={i} data-forme-char className="inline-block">
              {c}
            </span>
          ))}
        </Stretch>
      </div>
    </footer>
  )
}
