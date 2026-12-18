import { AppProvider } from './context/AppContext'
import { Curtain } from './components/Curtain'
import { UtilityBar } from './components/UtilityBar'
import { Navbar } from './components/Navbar'
import { MobileMenu } from './components/MobileMenu'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { SelectedWork } from './components/SelectedWork'
import { Capabilities } from './components/Capabilities'
import { Process } from './components/Process'
import { About } from './components/About'
import { ResumeSection } from './components/ResumeSection'
import { Faq } from './components/Faq'
import { PreFooter } from './components/PreFooter'
import { Footer } from './components/Footer'
import { ContactDrawer } from './components/ContactDrawer'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import { ResumeModal } from './components/ResumeModal'
import { Toaster } from './components/Toaster'

export default function App() {
  return (
    <AppProvider>
      <Curtain />

      <UtilityBar />
      <Navbar />

      <main>
        <Hero />
        <Manifesto />
        <SelectedWork />
        <Capabilities />
        <Process />
        <About />
        <ResumeSection />
        <Faq />
        <PreFooter />
      </main>

      <Footer />

      {/* Overlays */}
      <MobileMenu />
      <ContactDrawer />
      <CaseStudyDrawer />
      <ResumeModal />
      <Toaster />
    </AppProvider>
  )
}
