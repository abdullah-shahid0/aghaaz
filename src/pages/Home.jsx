import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero'
import Calculator from '../sections/Calculator'
import { Marquee, Problem, Steps, Categories, Packages, Story, Premium, Why, Faq, Cta } from '../sections/Sections'

export default function Home() {
  const loc = useLocation()
  // when coming from another page with a section to open, scroll to it after the page appears
  useEffect(() => {
    const id = loc.state?.scrollTo
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 450)
  }, [loc])
  return (
    <>
      <Hero /><Marquee /><Problem /><Steps /><Categories /><Packages /><Calculator /><Story /><Premium /><Why /><Faq /><Cta />
    </>
  )
}
