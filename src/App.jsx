import { FinalCta } from './components/FinalCta/FinalCta.jsx'
import { FloatingWhatsApp } from './components/FloatingWhatsApp/FloatingWhatsApp.jsx'
import { Footer } from './components/Footer/Footer.jsx'
import { Gallery } from './components/Gallery/Gallery.jsx'
import { Header } from './components/Header/Header.jsx'
import { Hero } from './components/Hero/Hero.jsx'
import { Moments } from './components/Moments/Moments.jsx'
import { Services } from './components/Services/Services.jsx'
import { Testimonials } from './components/Testimonials/Testimonials.jsx'
import { Trajectory } from './components/Trajectory/Trajectory.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'

function App() {
  return (
    <LanguageProvider>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Trajectory />
        <Moments />
        <Services />
        <Gallery />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LanguageProvider>
  )
}

export default App
