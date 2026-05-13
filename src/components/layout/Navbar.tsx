import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'

const navLinks = [
  { label: 'Koleksi', href: '#collection' },
  { label: 'Cerita', href: '#story' },
  { label: 'Temukan Aroma', href: '#finder' },
  { label: 'Ulasan', href: '#testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openCart, items } = useCartStore()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'glass border-b border-white/8 py-4'
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col cursor-pointer group">
            <span className="font-editorial text-xl font-600 tracking-luxury text-shimmer">
              NOCTURNE
            </span>
            <span className="text-[9px] tracking-super text-accent/60 font-light -mt-0.5">
              MAISON DE PARFUM
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-sans text-xs tracking-luxury text-noir-200 hover:text-gold transition-colors duration-300 cursor-pointer uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + menu */}
          <div className="flex items-center gap-4">
            <button 
              onClick={openCart} 
              className="relative p-2 text-accent hover:text-gold transition-colors cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {items.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full" />
              )}
            </button>
            <a
              href="#collection"
              className="hidden md:block btn-gold text-xs py-2.5 px-6"
            >
              Katalog
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-accent hover:text-gold transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 glass-strong flex flex-col items-center justify-center gap-10"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-accent cursor-pointer"
            >
              <X size={24} />
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="font-editorial text-3xl text-accent hover:text-gold transition-colors cursor-pointer"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#collection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="btn-gold mt-4"
              onClick={() => setMenuOpen(false)}
            >
              Beli Sekarang
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
