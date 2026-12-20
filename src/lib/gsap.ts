import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({ ease: 'expo.out', duration: 1.2 })

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Desktop layout breakpoint, kept in sync with the `lg` breakpoint in Tailwind. */
export const DESKTOP = '(min-width: 1024px)'

export { gsap, ScrollTrigger, useGSAP }
