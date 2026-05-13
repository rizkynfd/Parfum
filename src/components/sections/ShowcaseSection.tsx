import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const specs = [
  { label: 'Konsentrasi', value: 'Extrait de Parfum — 40%' },
  { label: 'Ketahanan', value: '12–18 Jam' },
  { label: 'Proyeksi', value: 'Moderate-Heavy' },
  { label: 'Volume', value: '50ml / 100ml' },
  { label: 'Sumber Bahan', value: 'Perancis · Arabia · India' },
]

export default function ShowcaseSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bottleRotate = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const bottleY = useTransform(scrollYProgress, [0, 1], [40, -40])
  const glowOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1])

  return (
    <section ref={ref} className="relative py-32 px-6 lg:px-10 overflow-hidden bg-noir-800/30">
      {/* Cinematic background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(212,175,106,0.06) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — 3D bottle showcase */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative flex items-center justify-center min-h-[500px]"
          >
            {/* Outer ring */}
            <motion.div
              className="absolute w-96 h-96 rounded-full border border-gold/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute w-72 h-72 rounded-full border border-gold/6"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            {/* Glow ring */}
            <motion.div
              className="absolute w-60 h-60 rounded-full"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: 'radial-gradient(circle, rgba(212,175,106,0.15) 0%, transparent 70%)',
                opacity: glowOpacity as unknown as number,
              }}
            />

            {/* Spotlight cone */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 pointer-events-none"
              style={{
                background: 'conic-gradient(from 180deg at 50% 0%, transparent 340deg, rgba(212,175,106,0.12) 355deg, rgba(212,175,106,0.06) 360deg)',
                borderRadius: '0 0 100% 100%',
              }}
            />

            {/* Bottle */}
            <motion.div
              style={{ y: bottleY, rotateZ: bottleRotate }}
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10"
            >
              <img
                src="/Botol No BG_1.png"
                alt="NOCTURNE Extrait de Parfum"
                className="w-64 md:w-80 lg:w-[450px] h-auto mx-auto"
                style={{
                  filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.8)) drop-shadow(0 0 60px rgba(212,175,106,0.25)) drop-shadow(0 0 20px rgba(212,175,106,0.15))',
                }}
              />
              {/* Reflection */}
              <div
                className="absolute top-full left-0 w-full opacity-10"
                style={{ transform: 'scaleY(-0.4) translateY(-30%)', filter: 'blur(6px)' }}
                aria-hidden="true"
              >
                <img src="/Botol No BG_1.png" alt="" className="w-full h-auto" />
              </div>
            </motion.div>

            {/* Floating specs tags */}
            {[
              { text: '40% Concentration', pos: 'top-12 right-4', delay: 0.3 },
              { text: '18h Lasting', pos: 'bottom-24 right-0', delay: 0.5 },
              { text: 'Niche Formula', pos: 'bottom-12 left-0', delay: 0.7 },
            ].map((tag) => (
              <motion.div
                key={tag.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: tag.delay + 0.6, duration: 0.7 }}
                className={`absolute ${tag.pos} glass px-3 py-1.5 flex items-center gap-2`}
              >
                <Sparkles size={10} className="text-gold" />
                <span className="text-[10px] tracking-wide uppercase font-sans text-accent/80">{tag.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Right — specs and story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-gold/50" />
              <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">Formulasi Premium</span>
            </div>

            <h2 className="font-editorial text-4xl md:text-6xl text-accent leading-tight mb-4">
              Dibuat untuk
              <br />
              <span className="text-shimmer">Jiwa yang Berani.</span>
            </h2>

            <p className="font-sans text-sm text-noir-200 leading-relaxed mb-10 max-w-md">
              Setiap tetes NOCTURNE adalah hasil dari ratusan jam eksperimen bahan langka
              yang dipilih langsung oleh master parfumer kami dari Grasse, Perancis.
            </p>

            {/* Specs list */}
            <div className="space-y-3 mb-10">
              {specs.map((spec, i) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.8, duration: 0.6 }}
                  className="flex items-center justify-between py-3 border-b border-white/6"
                >
                  <span className="text-xs tracking-wider uppercase font-sans text-accent/50">{spec.label}</span>
                  <span className="text-xs font-sans text-accent/90">{spec.value}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-4">
              <a href="#collection" className="btn-gold">
                Lihat Koleksi
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
