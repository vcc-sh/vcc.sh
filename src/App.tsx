import { useState } from 'react'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { Roadmap } from './components/Roadmap.tsx'
import { useSystemTheme } from './hooks/useSystemTheme.ts'

export function App() {
  const [powered, setPowered] = useState(true)
  useSystemTheme()

  return (
    // data-power drives every lit element on the page (LEDs, the rail, the
    // status chip) from style.css, so they all switch together.
    <div className="page" data-power={powered ? 'on' : 'off'}>
      <Header />
      <main>
        <Hero powered={powered} onToggle={() => setPowered((on) => !on)} />
        <Projects powered={powered} />
        <Roadmap />
      </main>
      <Footer />
    </div>
  )
}
