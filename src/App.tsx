import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Nav from './components/Nav'

function App() {
  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen">
      <Nav />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </div>
  )
}

export default App