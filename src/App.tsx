import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contributions from './components/Contributions'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useReveal } from './utils/useReveal'
import './App.css'

function App() {
  useReveal()

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Skills />
        <Experience />
        <Contributions />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
