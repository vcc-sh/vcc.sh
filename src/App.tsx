import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Projects } from './components/Projects.tsx'
import { ThemeProvider } from './hooks/useTheme.tsx'

export function App() {
  return (
    <ThemeProvider>
      <div className="page">
        <Header />
        <main>
          <Hero />
          <Projects />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
