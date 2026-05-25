import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import Stack        from './components/Stack'
import Projects     from './components/Projects'
import Contact      from './components/Contact'
import FloatingDock from './components/FloatingDock'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <div className="relative bg-void min-h-screen noise-overlay">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <FloatingDock />
    </div>
  )
}
