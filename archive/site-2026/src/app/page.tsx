import Nav from '@/components/Nav'
import Intro from '@/components/Intro'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Manifesto from '@/components/Manifesto'
import Clients from '@/components/Clients'
import Experiences from '@/components/Experiences'
import Formation from '@/components/Formation'
import Skills from '@/components/Skills'
import Passions from '@/components/Passions'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Intro />
        <Hero />
        <Marquee />
        <Manifesto />
        <Clients />
        <Experiences />
        <Formation />
        <Skills />
        <Passions />
        <Contact />
      </main>
    </>
  )
}
