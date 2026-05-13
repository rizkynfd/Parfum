import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Instagram, Mail, ArrowUpRight, Send } from 'lucide-react'

const footerLinks = {
  Koleksi: ['Oud Noir', 'Rose Éternelle', 'Nocturne Original', 'Edisi Terbatas'],
  Layanan: ['Tentang Kami', 'Temukan Aroma', 'Panduan Aroma', 'FAQ'],
  Legal: ['Kebijakan Privasi', 'Syarat & Ketentuan', 'Pengembalian Barang'],
}

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <footer ref={ref} className="relative pt-24 pb-10 px-6 lg:px-10 overflow-hidden border-t border-white/6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-noir-800/30 to-transparent pointer-events-none" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(212,175,106,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top — Brand + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <div className="mb-6">
              <h2 className="font-editorial text-5xl md:text-6xl text-shimmer font-bold leading-none mb-1">
                NOCTURNE
              </h2>
              <p className="text-[10px] tracking-super text-accent/40 uppercase font-sans">
                Maison de Parfum
              </p>
            </div>
            <p className="font-sans text-sm text-noir-300 max-w-xs leading-relaxed mb-8">
              Kami percaya aroma adalah bahasa terindah yang tak perlu kata-kata.
              Setiap botol adalah karya. Setiap tetes adalah cerita.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={16} />, label: 'Instagram', href: '#' },
                { icon: <Mail size={16} />, label: 'Email', href: '#' },
                { icon: <ArrowUpRight size={16} />, label: 'Website', href: '#' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  transition={{ duration: 0.3 }}
                  className="p-3 glass border border-white/8 hover:border-gold/30 text-accent hover:text-gold transition-all duration-300 cursor-pointer"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="glass p-8 relative overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{ background: 'radial-gradient(ellipse at top right, rgba(212,175,106,0.15) 0%, transparent 60%)' }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-px bg-gold/50" />
                <span className="text-[9px] tracking-super text-gold/60 uppercase font-sans">Eksklusif</span>
              </div>
              <h3 className="font-editorial text-2xl text-accent mb-2">
                Masuk ke Dunia NOCTURNE
              </h3>
              <p className="text-xs text-noir-300 font-sans mb-6 leading-relaxed">
                Dapatkan akses pertama ke koleksi terbatas, cerita di balik formula, dan penawaran eksklusif untuk pelanggan setia.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 py-4"
                >
                  <div className="w-5 h-5 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                  </div>
                  <span className="text-sm font-editorial text-accent italic">
                    Terima kasih! Kamu sudah terdaftar.
                  </span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-0">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email kamu..."
                    required
                    className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-xs font-sans text-accent placeholder-accent/30 outline-none focus:border-gold/40 transition-colors duration-300"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="bg-gold hover:bg-gold-light text-noir-900 px-5 py-3 transition-colors duration-300 cursor-pointer flex items-center gap-2"
                    aria-label="Daftar newsletter"
                  >
                    <Send size={14} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Middle — Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16 pb-16 border-b border-white/6">
          {Object.entries(footerLinks).map(([category, links], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.4, duration: 0.8 }}
            >
              <p className="text-[9px] tracking-super uppercase font-sans text-gold/60 mb-5">{category}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs font-sans text-noir-300 hover:text-accent transition-colors duration-300 cursor-pointer"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-[10px] tracking-wide text-noir-400 font-sans">
            © 2025 NOCTURNE Maison de Parfum. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
            <p className="text-[10px] tracking-wide text-noir-400 font-sans italic">
              Dibuat dengan obsesi terhadap kesempurnaan.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
