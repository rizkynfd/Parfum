import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

export default function EditorialStory() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const textX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <section id="story" ref={ref} className="relative py-32 overflow-hidden bg-noir-800/20">
      {/* Giant background letter */}
      <div
        className="absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-editorial font-bold text-[40vw] text-white/[0.012] leading-none -ml-8">
          N
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Section 1 — Split asymmetric */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-end mb-24">
          {/* Left — giant text overlapping */}
          <motion.div
            style={{ x: textX }}
            className="lg:col-span-7 relative z-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-6 h-px bg-gold/50" />
                <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">Kisah Kami</span>
              </div>

              {/* Giant overlapping headline */}
              <div className="relative mb-0">
                <h2 className="font-editorial text-[clamp(3rem,8vw,7rem)] text-accent/90 leading-[0.9] mb-0">
                  Lahir dari
                </h2>
                <h2 className="font-editorial text-[clamp(3rem,8vw,7rem)] text-shimmer leading-[0.9] mb-0">
                  Malam
                </h2>
                <h2 className="font-editorial text-[clamp(3rem,8vw,7rem)] italic text-accent/40 leading-[0.9]">
                  yang Dalam.
                </h2>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — floating image card */}
          <motion.div
            className="lg:col-span-5 lg:-ml-16 relative z-10 mt-8 lg:mt-0"
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
          >
            <motion.div style={{ y: imgY }} className="relative">
              <div className="glass overflow-hidden relative h-72 lg:h-96">
                <img
                  src="/bottle-oud.png"
                  alt="Oud Noir editorial"
                  className="w-full h-full object-contain"
                  style={{
                    filter: 'brightness(0.7) saturate(1.1)',
                    transform: 'scale(1.1)',
                  }}
                />
                {/* Overlay text */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-noir-900/90 to-transparent">
                  <span className="font-editorial text-sm italic text-accent/80">
                    "Keindahan sejati tak pernah bisa dijelaskan. Ia hanya bisa dirasakan."
                  </span>
                </div>
              </div>
              {/* Decorative border offset */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-gold/15 pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

        {/* Section 2 — Narrative columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {[
            {
              year: '2018',
              title: 'Awal Mula',
              text: 'Didirikan di sudut kecil Bandung oleh seorang parfumer yang terobsesi dengan malam hari dan segala misterinya. Satu formula. Satu visi.',
              delay: 0,
            },
            {
              year: '2021',
              title: 'Ekspansi ke Grasse',
              text: 'Kami membawa formulasi kami ke pusat dunia parfum — Grasse, Perancis — untuk menyempurnakan setiap notes dengan standar tertinggi.',
              delay: 0.15,
            },
            {
              year: '2025',
              title: 'Kini',
              text: 'NOCTURNE hadir untuk kamu yang percaya bahwa aroma adalah bahasa paling jujur dari siapa dirimu sesungguhnya.',
              delay: 0.3,
            },
          ].map((item) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: item.delay + 0.6, duration: 0.9 }}
              className="relative group"
            >
              <div className="glass p-7 h-full relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(ellipse at top left, rgba(212,175,106,0.07) 0%, transparent 60%)' }}
                />
                <span className="block font-editorial text-5xl text-gold/20 font-bold mb-4 leading-none">{item.year}</span>
                <div className="w-8 h-px bg-gold/40 mb-4" />
                <h3 className="font-editorial text-xl text-accent mb-3">{item.title}</h3>
                <p className="text-sm text-noir-300 font-sans leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section 3 — Full-width editorial image + overlapping text */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 1.1 }}
          className="relative"
        >
          <div className="glass overflow-hidden relative h-72 md:h-96">
            <img
              src="/bottle-rose.png"
              alt="Rose Éternelle editorial"
              className="w-full h-full object-contain"
              style={{ filter: 'brightness(0.5) saturate(0.9)', transform: 'scale(1.05)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-noir-900/80 via-transparent to-noir-900/60" />

            {/* Overlapping editorial text */}
            <div className="absolute inset-0 flex items-center px-8 md:px-16">
              <div className="max-w-lg">
                <p className="font-editorial text-2xl md:text-4xl text-accent/90 italic leading-relaxed mb-6">
                  "Satu tetes mengubah segalanya — cara kamu masuk ruangan, cara orang mengingat kamu."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-gold/50" />
                  <a href="#collection" className="text-[10px] tracking-super text-gold uppercase font-sans cursor-pointer hover:text-gold-light transition-colors">
                    Temukan Koleksimu
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative offset frame */}
          <div className="absolute -top-3 -left-3 w-full h-full border border-gold/10 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  )
}
