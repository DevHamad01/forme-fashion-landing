import { useEffect, useRef } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll } from './lib/smooth-scroll'
import { useRevealAnimations } from './components/useRevealAnimations'
import { Hero } from './sections/Hero'
import { Collection } from './sections/Collection'
import { Story } from './sections/Story'
import { Categories } from './sections/Categories'
import { PointOfView } from './sections/PointOfView'
import { FashionPov } from './sections/FashionPov'
import { Lookbook } from './sections/Lookbook'
import { Footer } from './sections/Footer'

export default function App() {
  const page = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stop = initSmoothScroll()
    // Layout shifts once web fonts and images arrive; re-measure triggers then.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      stop()
      window.removeEventListener('load', onLoad)
    }
  }, [])

  useRevealAnimations(page)

  return (
    <div ref={page}>
      <Hero />
      <main>
        <Collection />
        <Story />
        <Categories />
        <PointOfView />
        <FashionPov />
        <Lookbook />
      </main>
      <Footer />
    </div>
  )
}
