import { useRef, useState } from 'react'
import { Flip } from 'gsap/Flip'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { Photo } from '../components/Photo'
import { Lines } from '../components/Lines'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '../components/Icons'
import { products, type Product } from '../data/content'

gsap.registerPlugin(Flip)

/** Slot 2 is the featured card; slots 0–1 hang from the top, 3–4 sit on the bottom. */
const slotClass = (slot: number) => {
  if (slot === 2) return 'lg:h-[37.5rem] lg:w-[25rem] lg:self-stretch'
  return `lg:h-[18.75rem] lg:w-[13.65rem] ${slot < 2 ? 'lg:self-start' : 'lg:self-end'}`
}

function ProductCard({ product, featured, slot, onSelect }: { product: Product; featured: boolean; slot: number; onSelect: () => void }) {
  return (
    <article
      data-flip-id={product.id}
      data-card
      onClick={featured ? undefined : onSelect}
      className={`group relative h-[26rem] w-[17rem] shrink-0 snap-center overflow-hidden rounded-full bg-studio ${slotClass(slot)} ${featured ? '' : 'cursor-pointer'}`}
    >
      <Photo
        src={product.image}
        alt={product.title.join(' ')}
        className="absolute inset-0"
        imgClassName="transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />

      {featured && (
        <a
          href="#"
          aria-label={`View ${product.title.join(' ')}`}
          onClick={(e) => e.preventDefault()}
          className="absolute top-[58%] left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 text-white backdrop-blur-[2px] transition-colors duration-500 hover:bg-white hover:text-ink lg:size-[4rem]"
        >
          <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45 lg:size-[1.25rem]" />
        </a>
      )}

      <div className={`absolute inset-x-0 text-center text-white ${featured ? 'bottom-[9%]' : 'bottom-[11%]'}`}>
        <h3 className={`font-medium tracking-[-0.02em] ${featured ? 'text-[1.125rem] leading-tight lg:text-[1.25rem]' : 'text-[0.95rem] leading-[1.15] lg:text-[0.875rem]'}`}>
          {product.title.map((t) => (
            <span key={t} className="block">
              {t}
            </span>
          ))}
        </h3>
        {featured && (
          <>
            <p className="mx-auto mt-1.5 max-w-[11rem] t-micro text-white/85 lg:text-[0.625rem]">{product.note}</p>
            <p className="mt-3 text-[1.5rem] leading-none font-semibold tracking-[-0.03em] lg:text-[1.75rem]">{product.price}</p>
          </>
        )}
      </div>
    </article>
  )
}

export function Collection() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)
  const [order, setOrder] = useState(products)

  const rotate = (dir: 1 | -1) => {
    if (stage.current) flipState.current = Flip.getState(stage.current.querySelectorAll('[data-card]'))
    setOrder((o) => (dir === 1 ? [...o.slice(1), o[0]] : [o[o.length - 1], ...o.slice(0, -1)]))
  }

  const select = (slot: number) => {
    const steps = slot - 2
    if (stage.current) flipState.current = Flip.getState(stage.current.querySelectorAll('[data-card]'))
    setOrder((o) => {
      const n = ((steps % o.length) + o.length) % o.length
      return [...o.slice(n), ...o.slice(0, n)]
    })
  }

  // Animate every re-order from the previous layout (FLIP).
  useGSAP(
    () => {
      if (!flipState.current) return
      Flip.from(flipState.current, {
        duration: prefersReducedMotion() ? 0 : 1.1,
        ease: 'expo.inOut',
        absolute: false,
        nested: true,
        stagger: 0.03,
      })
      flipState.current = null
    },
    { dependencies: [order], scope: root },
  )

  // Entrance: cards rise in a wave, staggered by column.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('[data-card]', {
        yPercent: 18,
        autoAlpha: 0,
        duration: 1.6,
        stagger: 0.09,
        scrollTrigger: { trigger: stage.current, start: 'top 85%', once: true },
      })
      gsap.from('[data-card] [data-photo]', {
        scale: 1.3,
        duration: 2,
        stagger: 0.09,
        scrollTrigger: { trigger: stage.current, start: 'top 85%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="collection" className="relative bg-cream px-5 pt-16 pb-20 lg:px-[2.75rem] lg:pt-[6rem] lg:pb-[7.5rem]">
      <div className="flex items-center justify-between t-xs" data-reveal="fade">
        <span>The New Collection</span>
        <span>(5 forms / 26)</span>
      </div>

      <Lines
        lines={['Designed with purpose', 'defined by style.']}
        className="mt-10 font-head text-[9.4vw] leading-[0.93] lg:mt-[5.5rem] lg:text-[4.55rem]"
      />

      <div
        ref={stage}
        className="relative -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:mt-[6.6rem] lg:h-[37.5rem] lg:snap-none lg:justify-between lg:gap-0 lg:overflow-visible lg:p-0"
      >
        {order.map((p, slot) => (
          <ProductCard key={p.id} product={p} slot={slot} featured={slot === 2} onSelect={() => select(slot)} />
        ))}

        <p
          data-reveal="fade"
          className="hidden t-xs lg:absolute lg:top-[4.2rem] lg:left-[61.75rem] lg:block lg:w-[18rem]"
        >
          Discover everyday essentials and statement pieces designed for a modern wardrobe.
        </p>

        <div className="hidden items-center gap-[0.9rem] lg:absolute lg:bottom-0 lg:left-[2.4rem] lg:flex">
          <button
            type="button"
            aria-label="Previous product"
            onClick={() => rotate(-1)}
            className="flex size-[2.5rem] items-center justify-center transition-transform duration-500 ease-out-expo hover:-translate-x-1"
          >
            <ArrowLeft className="size-[1.1rem]" />
          </button>
          <button
            type="button"
            aria-label="Next product"
            onClick={() => rotate(1)}
            className="flex h-[4.1rem] w-[5.8rem] items-center justify-center rounded-full bg-ink text-cream transition-transform duration-500 ease-out-expo hover:scale-105"
          >
            <ArrowRight className="size-[1.1rem]" />
          </button>
        </div>
      </div>

      <p className="mt-8 t-xs text-ink/80 lg:hidden">
        Discover everyday essentials and statement pieces designed for a modern wardrobe.
      </p>
    </section>
  )
}
