import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Photo } from '../components/Photo'
import { Lines } from '../components/Lines'
import { PillButton } from '../components/PillButton'
import { categories, images } from '../data/content'

/** Inactive rows fade the further they are from the active one. */
const rowOpacity = (distance: number) => [1, 0.5, 0.3, 0.18, 0.12][Math.min(distance, 4)]

export function Categories() {
  const root = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(1)
  const locked = useRef(false)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      // Card grows out of the page as it scrolls in
      gsap.fromTo(
        card.current,
        { scale: 0.9, borderRadius: '4rem' },
        {
          scale: 1,
          borderRadius: '1.75rem',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true },
        },
      )

      // Floating images drift at different speeds
      gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: () => Number(el.dataset.float) * 16 },
          {
            y: () => Number(el.dataset.float) * -16,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
          },
        )
      })

      // Scroll steps through the categories while the card crosses the screen
      ScrollTrigger.create({
        trigger: card.current,
        start: 'top 55%',
        end: 'bottom 45%',
        onUpdate: (self) => {
          if (locked.current) return
          const i = Math.min(categories.length - 1, Math.floor(self.progress * categories.length))
          setActive(i)
        },
      })
    },
    { scope: root },
  )

  const choose = (i: number) => {
    setActive(i)
    // Let the user's choice stick until they scroll on
    locked.current = true
    window.setTimeout(() => (locked.current = false), 1200)
  }

  return (
    <section ref={root} id="categories" className="relative bg-cream px-2 lg:px-[0.75rem]">
      <div
        ref={card}
        className="relative overflow-hidden rounded-[1.75rem] bg-ink px-5 pt-14 pb-16 text-white will-change-transform lg:h-[75.4rem] lg:p-0"
      >
        <p data-reveal="fade" className="t-xs text-white/90 lg:absolute lg:top-[9.4rem] lg:left-[1.7rem]">
          Selected Pieces
        </p>

        <Lines
          lines={['Your style.', 'Your rules.']}
          className="mt-4 font-head text-[12vw] leading-[0.98] lg:absolute lg:top-[6.6rem] lg:right-[29.1rem] lg:mt-0 lg:text-right lg:text-[4.7rem] lg:leading-[1.02]"
        />

        <p data-reveal="fade" className="mt-5 max-w-[17rem] t-xs text-white/75 lg:absolute lg:top-[9.4rem] lg:left-[69.4rem] lg:mt-0 lg:w-[16.7rem]">
          Explore considered essentials designed
          <br className="hidden lg:block" /> for everyday expression.
        </p>

        {/* Category list */}
        <ul className="mt-12 divide-y divide-white/15 lg:absolute lg:top-[20rem] lg:left-[27.05rem] lg:mt-0 lg:w-[34.6rem]">
          {categories.map((c, i) => {
            const isActive = i === active
            return (
              <li
                key={c.index}
                onMouseEnter={() => window.matchMedia('(hover: hover)').matches && choose(i)}
                onClick={() => choose(i)}
                style={{ opacity: rowOpacity(Math.abs(i - active)) }}
                className={`cursor-pointer transition-[opacity,padding] duration-700 ease-out-expo lg:flex lg:flex-col lg:justify-center lg:pl-[7.8rem] ${
                  isActive ? 'py-6 lg:h-[14.9rem] lg:py-0' : 'py-4 lg:h-[7.75rem] lg:py-0'
                }`}
              >
                <div className="flex items-end gap-2 lg:gap-[0.6rem]">
                  <span className="mb-[0.35em] t-micro text-white/70">[{c.index}]</span>
                  <span className="font-head text-[9.5vw] leading-none lg:text-[3.5rem]">
                    {c.name} ({c.count})
                  </span>
                </div>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${
                    isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-4 t-micro text-white/80 lg:pt-[1.1rem] lg:pl-[2.2rem]">
                      Four expressions of the SPACE point of view
                      <br /> from the everyday to the unexpected.
                    </p>
                    <div className="pt-3 lg:pt-[0.9rem] lg:pl-[2.2rem]">
                      <PillButton tone="light" size="sm" icon="right" uppercase={false}>
                        See Product
                      </PillButton>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Image A: swaps with the active category */}
        <div
          data-float="3"
          className="mt-12 ml-auto h-[20rem] w-[14rem] lg:absolute lg:top-[22rem] lg:left-[71.2rem] lg:mt-0 lg:h-[21.2rem] lg:w-[15.5rem]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-full" data-reveal="clip">
            {categories.map((c, i) => (
              <div
                key={c.index}
                className="absolute inset-0 transition-[clip-path] duration-[1.1s] ease-out-expo"
                style={{ clipPath: i === active ? 'inset(0% 0% 0% 0%)' : i < active ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)', zIndex: i === active ? 2 : 1 }}
              >
                <Photo src={c.image} fallbackSrc={images.categoryJacket} alt={`${c.name} collection`} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Image B */}
        <div data-float="-2" className="hidden lg:absolute lg:top-[23.95rem] lg:left-[1.7rem] lg:block lg:h-[22.7rem] lg:w-[15.6rem]">
          <div data-reveal="clip" className="h-full w-full overflow-hidden rounded-full">
            <Photo src={images.categoryCoat} alt="Model in a camel double-breasted coat" className="h-full w-full" />
          </div>
        </div>

        {/* Image C */}
        <div data-float="5" className="hidden lg:absolute lg:top-[56rem] lg:left-[17.3rem] lg:block lg:size-[11.7rem]">
          <div data-reveal="clip" className="h-full w-full overflow-hidden rounded-full">
            <Photo src={images.categorySunglasses} alt="Model in sunglasses and a beige coat" className="h-full w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
