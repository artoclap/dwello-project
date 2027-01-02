import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Residences from './components/Residences.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-dark">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WhyChooseUs />
        <Residences />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

