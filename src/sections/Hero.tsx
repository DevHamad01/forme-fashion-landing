import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { scrollTo } from '../lib/smooth-scroll'
import { Photo } from '../components/Photo'
import { PillButton } from '../components/PillButton'
import { Stretch } from '../components/Stretch'
import { images } from '../data/content'

const nav = [
  { label: 'Shop', target: '#collection' },
  { label: 'Collections', target: '#categories' },
  { label: 'Lookbook', target: '#lookbook' },
  { label: 'About', target: '#story' },
]

const NavPill = ({ label, onClick }: { label: string; onClick?: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    data-hero-nav
    className="group relative isolate inline-flex h-[1.625rem] min-h-6 items-center overflow-hidden rounded-full border border-white/85 px-[0.7rem] t-micro text-white transition-colors duration-500 ease-out-expo before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:rounded-full before:bg-white before:transition-transform before:duration-500 before:ease-out-expo hover:text-ink hover:before:translate-y-0 lg:text-[0.625rem]"
  >
    {label}
  </button>
)

/** One title line: letters rise one by one, the word is stretched to its width in the design. */
const TitleLine = ({ text, className }: { text: string; className: string }) => (
  <Stretch className={`-mt-[0.04em] overflow-hidden pt-[0.04em] ${className}`} textClassName="font-display uppercase leading-[0.86]">
    {[...text].map((c, i) => (
      <span key={i} data-hero-char className="inline-block will-change-transform">
        {c}
      </span>
    ))}
  </Stretch>
)

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)

      // Intro
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(q('[data-hero-media]'), { scale: 1.28, duration: 2.6, ease: 'expo.inOut' })
        .from(q('[data-hero-media]'), { clipPath: 'inset(8% 8% 8% 8% round 1.5rem)', duration: 2.2, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
        .from(q('[data-hero-char]'), { yPercent: 115, duration: 1.5, stagger: 0.045 }, 1.1)
        .from(q('[data-hero-nav], [data-hero-logo]'), { y: -24, autoAlpha: 0, duration: 1.1, stagger: 0.05 }, 1.35)
        .from(q('[data-hero-fade]'), { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 1.5)

      // Scroll: photo drifts slower than the page, title lifts away
      gsap.to(q('[data-hero-img]'), {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(q('[data-hero-title]'), {
        yPercent: -35,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <header ref={root} id="top" className="relative h-svh max-h-[60rem] min-h-[40rem] overflow-hidden bg-ink text-white lg:max-h-[67.5rem] lg:min-h-[48rem]">
      {/* Background photo */}
      <div data-hero-media className="absolute inset-0 overflow-hidden">
        <div data-hero-img className="absolute inset-x-0 -top-[8%] h-[116%]">
          <Photo src={images.hero} alt="Two models walking through a misty field in layered wool coats" className="h-full w-full" tone="dark" priority />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
      </div>

      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-5 lg:px-[2.75rem] lg:pt-[2.75rem]">
        <a
          href="#top"
          data-hero-logo
          onClick={(e) => {
            e.preventDefault()
            scrollTo(0)
          }}
          className="font-head text-[1.375rem] leading-none italic [font-stretch:62%] [font-weight:800] tracking-[-0.04em]"
        >
          FORME<sup className="ml-px align-super text-[0.45em] not-italic">®</sup>
        </a>

        <nav className="hidden items-center gap-[0.3rem] lg:absolute lg:top-[2.75rem] lg:left-[35rem] lg:flex">
          {nav.map((n) => (
            <NavPill key={n.label} label={n.label} onClick={() => scrollTo(n.target)} />
          ))}
        </nav>

        <div className="flex items-center gap-[0.3rem]">
          <NavPill label="Search" />
          <NavPill label="Bag — 0" />
        </div>
      </div>

      {/* Title block */}
      <div data-hero-title className="absolute top-[22%] left-5 lg:top-[9.3rem] lg:left-[2.75rem]">
        <h1 aria-label="Studio Forme" className="text-[30vw] sm:text-[8rem] lg:text-[13.8rem]">
          <span className="relative block w-max" aria-hidden="true">
            <TitleLine text="STUDIO" className="w-[1.95em] lg:w-[32.2rem]" />
            <span data-hero-fade className="absolute top-0 -right-3 translate-x-full t-xs lg:top-[0.55rem] lg:-right-[0.6rem] lg:text-[0.75rem]">
              (2026)
            </span>
          </span>
          <span className="mt-[0.035em] block" aria-hidden="true">
            <TitleLine text="FORME" className="w-[1.84em] lg:w-[30.4rem]" />
          </span>
        </h1>
        <div data-hero-fade className="mt-6 lg:mt-[2.9rem] lg:ml-[18.6rem]">
          <PillButton tone="light" uppercase={false} onClick={() => scrollTo('#collection')}>
            Explore Collection
          </PillButton>
        </div>
      </div>

      {/* EST block */}
      <div data-hero-fade className="absolute top-[4.5rem] right-5 hidden text-right sm:block lg:top-[9.3rem] lg:right-[2.75rem]">
        <p className="font-body text-[2rem] leading-none font-medium tracking-[-0.03em] lg:text-[3.5rem]">°EST.24</p>
        <p className="mt-2 t-micro tracking-wide text-white/85 lg:mt-[0.9rem] lg:text-[0.625rem]">340522°N182437°W</p>
      </div>

      {/* Bottom row */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col-reverse gap-6 px-5 pb-6 lg:block lg:p-0">
        <p data-hero-fade className="flex items-center gap-3 t-xs text-white/90 lg:absolute lg:bottom-[2.75rem] lg:left-[2.75rem]">
          <span>[ Live in my head</span>
          <span className="h-px w-16 bg-white/80 lg:w-[6.5rem]" />
          <span>You live there too ]</span>
        </p>
        <div data-hero-fade className="max-w-[30rem] lg:absolute lg:right-[2.75rem] lg:bottom-[2.75rem] lg:w-[29.8rem]">
          <p className="font-head text-[1.25rem] leading-[1.02] lg:text-[1.5rem]">
            Forme is an art &amp; clothing brand
            <br />
            based in New York City
          </p>
          <p className="mt-3 t-xs text-white/85 lg:mt-[1rem] lg:w-[20rem]">
            Forme is nontraditional. forme is a unification of artwork, fashion, music &amp; video.
          </p>
        </div>
      </div>
    </header>
  )
}
