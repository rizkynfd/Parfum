import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const floatingNotes = [
  { label: 'Oud Arabik', top: '18%', left: '8%', delay: 0.2 },
  { label: 'Rosa Damascena', top: '30%', right: '7%', delay: 0.4 },
  { label: 'Vetiver', top: '62%', left: '5%', delay: 0.6 },
  { label: 'Ambergris', top: '72%', right: '10%', delay: 0.3 },
  { label: 'Sandalwood', top: '45%', left: '3%', delay: 0.7 },
  { label: 'Bergamot', top: '50%', right: '5%', delay: 0.5 },
]

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })

  const bottleY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic spotlight */}
      <div className="absolute inset-0 spotlight pointer-events-none" />

      {/* Vignette */}
      <div className="absolute inset-0 vignette-overlay pointer-events-none z-10" />

      {/* Animated smoke blobs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${180 + i * 60}px`,
            height: `${180 + i * 60}px`,
            left: `${15 + i * 16}%`,
            bottom: `${10 + i * 8}%`,
            background: `radial-gradient(circle, rgba(212,175,106,0.07) 0%, transparent 70%)`,
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, -40 - i * 10, 0],
            scaleX: [1, 1.3, 1],
            opacity: [0.4, 0.15, 0.4],
          }}
          transition={{
            duration: 6 + i * 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Floating scent note tags */}
      {floatingNotes.map((note) => (
        <motion.div
          key={note.label}
          className="absolute hidden lg:flex items-center gap-1.5 glass px-3 py-1.5 z-20 cursor-default"
          style={{
            top: note.top,
            left: (note as { left?: string }).left,
            right: (note as { right?: string }).right,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: note.delay + 1.5, duration: 0.8 }}
          whileHover={{ scale: 1.05, borderColor: 'rgba(212,175,106,0.4)' }}
        >
          <span className="w-1 h-1 rounded-full bg-gold block flex-shrink-0" />
          <span className="text-[10px] font-sans tracking-luxury text-accent/80 uppercase">
            {note.label}
          </span>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-24">
        <div className="flex flex-col items-center text-center">

          {/* Pre-label */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-px bg-gold/50" />
            <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">
              Edisi Terbatas 2025
            </span>
            <div className="w-12 h-px bg-gold/50" />
          </motion.div>

          {/* Giant editorial headline */}
          <motion.div style={{ y: textY, opacity }} className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-editorial font-bold leading-none text-center text-balance"
            >
              <span
                className="block text-[clamp(3rem,10vw,9rem)] text-noir-50 leading-tight"
                style={{ textShadow: '0 0 80px rgba(212,175,106,0.15)' }}
              >
                Bukan Sekadar
              </span>
              <span className="block text-[clamp(3rem,10vw,9rem)] text-shimmer leading-tight">
                Aroma.
              </span>
              <span
                className="block text-[clamp(2rem,6vw,5.5rem)] text-accent/80 font-light italic leading-tight"
              >
                Sebuah Tanda Tangan.
              </span>
            </motion.h1>
          </motion.div>

          {/* Perfume bottle floating */}
          <motion.div
            style={{ y: bottleY }}
            className="relative my-8 lg:my-4 z-30"
          >
            {/* Glow beneath bottle */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-16 bg-gold/20 blur-3xl rounded-full" />

            <motion.div
              animate={{
                y: [0, -16, 0],
                rotate: [0, 1, -1, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <img
                src="/Botol No BG_2.png"
                alt="Botol parfum NOCTURNE"
                className="w-72 md:w-96 lg:w-[550px] h-auto mx-auto drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.7)) drop-shadow(0 0 40px rgba(212,175,106,0.2))',
                }}
              />
              {/* Reflection */}
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 w-72 md:w-96 lg:w-[400px] opacity-15"
                style={{ transform: 'translateX(-50%) scaleY(-1) translateY(-8px)', filter: 'blur(4px)' }}
              >
                <img
                  src="/Botol No BG_2.png"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="font-sans text-sm md:text-base text-noir-200 max-w-lg text-center leading-relaxed mb-10"
          >
            Koleksi parfum niche eksklusif kami menggabungkan bahan-bahan langka dari seluruh penjuru dunia.
            Setiap botol menceritakan sebuah kisah yang hanya bisa dirasakan.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <a href="#collection" className="btn-gold min-w-[200px] text-center">
              Jelajahi Koleksi
            </a>
            <a href="#finder" className="btn-outline min-w-[200px] text-center">
              Temukan Aromamu
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-[9px] tracking-super text-accent/40 uppercase">Gulir</span>
            <motion.div
              className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent"
              animate={{ scaleY: [0, 1, 0], originY: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
