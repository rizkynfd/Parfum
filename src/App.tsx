import Navbar from './components/layout/Navbar'
import CartDrawer from './components/ui/CartDrawer'
import HeroSection from './components/sections/HeroSection'
import EditorialCollection from './components/sections/EditorialCollection'
import ShowcaseSection from './components/sections/ShowcaseSection'
import FragranceFinder from './components/sections/FragranceFinder'
import EditorialStory from './components/sections/EditorialStory'
import Testimonials from './components/sections/Testimonials'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div className="grain relative min-h-screen bg-noir-900 text-noir-50 overflow-x-hidden">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-accent/4 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-gold/3 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <CartDrawer />
        <HeroSection />
        <EditorialCollection />
        <ShowcaseSection />
        <FragranceFinder />
        <EditorialStory />
        <Testimonials />
        <Footer />
      </div>
    </div>
  )
}

export default App
