import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, Check } from 'lucide-react'

type Step = 'mood' | 'family' | 'result'

const moods = [
  { id: 'misterius', label: 'Misterius', emoji: '🌙', desc: 'Dalam, gelap, penuh teka-teki' },
  { id: 'romantis', label: 'Romantis', emoji: '🌹', desc: 'Hangat, sensual, penuh perasaan' },
  { id: 'segar', label: 'Segar & Bebas', emoji: '🌿', desc: 'Ringan, natural, penuh energi' },
  { id: 'elegan', label: 'Elegan', emoji: '✨', desc: 'Klasik, berwibawa, timeless' },
  { id: 'berani', label: 'Berani', emoji: '🔥', desc: 'Kuat, percaya diri, berkesan' },
]

const families = [
  { id: 'oriental', label: 'Oriental', desc: 'Oud, Amber, Musk — hangat dan eksotis' },
  { id: 'floral', label: 'Floral', desc: 'Rosa, Jasmin, Iris — feminin dan lembut' },
  { id: 'woody', label: 'Woody', desc: 'Sandalwood, Cedar, Vetiver — elegan dan bersahaja' },
  { id: 'fresh', label: 'Fresh Citrus', desc: 'Bergamot, Lemon, Lime — cerah dan menyegarkan' },
]

const recommendations: Record<string, Record<string, { name: string; tagline: string; img: string; price: string }>> = {
  misterius: {
    oriental: { name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', img: '/bottle-oud.png', price: 'Rp 2.850.000' },
    woody: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
    floral: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
    fresh: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
  },
  romantis: {
    floral: { name: 'Rose Éternelle', tagline: 'Cinta yang Tak Pernah Padam', img: '/bottle-rose.png', price: 'Rp 3.150.000' },
    oriental: { name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', img: '/bottle-oud.png', price: 'Rp 2.850.000' },
    woody: { name: 'Rose Éternelle', tagline: 'Cinta yang Tak Pernah Padam', img: '/bottle-rose.png', price: 'Rp 3.150.000' },
    fresh: { name: 'Rose Éternelle', tagline: 'Cinta yang Tak Pernah Padam', img: '/bottle-rose.png', price: 'Rp 3.150.000' },
  },
  segar: {
    fresh: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
    floral: { name: 'Rose Éternelle', tagline: 'Cinta yang Tak Pernah Padam', img: '/bottle-rose.png', price: 'Rp 3.150.000' },
    oriental: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
    woody: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
  },
  elegan: {
    woody: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
    oriental: { name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', img: '/bottle-oud.png', price: 'Rp 2.850.000' },
    floral: { name: 'Rose Éternelle', tagline: 'Cinta yang Tak Pernah Padam', img: '/bottle-rose.png', price: 'Rp 3.150.000' },
    fresh: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
  },
  berani: {
    oriental: { name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', img: '/bottle-oud.png', price: 'Rp 2.850.000' },
    woody: { name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', img: '/bottle-oud.png', price: 'Rp 2.850.000' },
    floral: { name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', img: '/bottle-oud.png', price: 'Rp 2.850.000' },
    fresh: { name: 'Nocturne Original', tagline: 'Awal dari Segalanya', img: '/bottle-hero.png', price: 'Rp 2.500.000' },
  },
}

export default function FragranceFinder() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [step, setStep] = useState<Step>('mood')
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [selectedFamily, setSelectedFamily] = useState<string | null>(null)

  const handleMoodSelect = (id: string) => setSelectedMood(id)
  const handleFamilySelect = (id: string) => setSelectedFamily(id)

  const recommendation =
    selectedMood && selectedFamily ? recommendations[selectedMood]?.[selectedFamily] : null

  const reset = () => {
    setStep('mood')
    setSelectedMood(null)
    setSelectedFamily(null)
  }

  return (
    <section id="finder" ref={ref} className="relative py-32 px-6 lg:px-10 overflow-hidden">
      {/* Bg glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF6A 0%, transparent 70%)' }} />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold/50" />
            <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">Personalisasi</span>
            <div className="w-8 h-px bg-gold/50" />
          </div>
          <h2 className="font-editorial text-4xl md:text-6xl text-accent leading-tight mb-4">
            Temukan Aroma
            <span className="text-shimmer italic"> Jiwamu</span>
          </h2>
          <p className="font-sans text-sm text-noir-300 max-w-md mx-auto">
            Jawab dua pertanyaan — kami akan merekomendasikan parfum yang paling cocok untukmu.
          </p>
        </motion.div>

        {/* Step indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-12"
        >
          {(['mood', 'family', 'result'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-sans transition-all duration-500 ${
                step === s ? 'bg-gold text-noir-900 font-semibold' :
                (i < (['mood', 'family', 'result'] as Step[]).indexOf(step))
                  ? 'bg-gold/30 text-gold border border-gold/40'
                  : 'glass text-accent/40 border border-white/10'
              }`}>
                {i < (['mood', 'family', 'result'] as Step[]).indexOf(step) ? <Check size={12} /> : i + 1}
              </div>
              {i < 2 && <div className={`w-12 h-px transition-all duration-500 ${
                i < (['mood', 'family', 'result'] as Step[]).indexOf(step) ? 'bg-gold/50' : 'bg-white/10'
              }`} />}
            </div>
          ))}
        </motion.div>

        {/* Card container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="glass-strong p-8 lg:p-12 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at top right, rgba(212,175,106,0.15) 0%, transparent 60%)' }}
          />

          <AnimatePresence mode="wait">
            {/* Step 1 — Mood */}
            {step === 'mood' && (
              <motion.div
                key="mood"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="font-editorial text-2xl text-accent mb-2">Apa suasana hatimu saat ini?</h3>
                <p className="text-xs text-noir-300 font-sans mb-8">Pilih yang paling menggambarkan dirimu.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                  {moods.map((mood) => (
                    <motion.button
                      key={mood.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleMoodSelect(mood.id)}
                      className={`p-4 text-left transition-all duration-300 cursor-pointer border ${
                        selectedMood === mood.id
                          ? 'bg-gold/15 border-gold/50 shadow-gold-sm'
                          : 'glass border-white/8 hover:border-gold/20'
                      }`}
                    >
                      <span className="block text-xl mb-2">{mood.emoji}</span>
                      <span className="block font-editorial text-lg text-accent mb-1">{mood.label}</span>
                      <span className="block text-[11px] text-noir-300 font-sans">{mood.desc}</span>
                    </motion.button>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => selectedMood && setStep('family')}
                    disabled={!selectedMood}
                    className={`flex items-center gap-2 btn-luxury text-xs transition-all ${
                      selectedMood ? 'btn-gold cursor-pointer' : 'glass text-accent/30 cursor-not-allowed'
                    }`}
                  >
                    Lanjut <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2 — Family */}
            {step === 'family' && (
              <motion.div
                key="family"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="font-editorial text-2xl text-accent mb-2">Keluarga aroma favoritmu?</h3>
                <p className="text-xs text-noir-300 font-sans mb-8">Pilih kelompok aroma yang paling kamu suka.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {families.map((fam) => (
                    <motion.button
                      key={fam.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleFamilySelect(fam.id)}
                      className={`p-5 text-left transition-all duration-300 cursor-pointer border ${
                        selectedFamily === fam.id
                          ? 'bg-gold/15 border-gold/50 shadow-gold-sm'
                          : 'glass border-white/8 hover:border-gold/20'
                      }`}
                    >
                      <span className="block font-editorial text-lg text-accent mb-1">{fam.label}</span>
                      <span className="block text-[11px] text-noir-300 font-sans">{fam.desc}</span>
                    </motion.button>
                  ))}
                </div>
                <div className="flex justify-between">
                  <button
                    onClick={() => setStep('mood')}
                    className="flex items-center gap-2 btn-outline text-xs cursor-pointer"
                  >
                    <ChevronLeft size={14} /> Kembali
                  </button>
                  <button
                    onClick={() => selectedFamily && setStep('result')}
                    disabled={!selectedFamily}
                    className={`flex items-center gap-2 btn-luxury text-xs ${
                      selectedFamily ? 'btn-gold cursor-pointer' : 'glass text-accent/30 cursor-not-allowed'
                    }`}
                  >
                    Lihat Rekomendasi <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Result */}
            {step === 'result' && recommendation && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="w-8 h-px bg-gold/50" />
                  <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">Parfum Untukmu</span>
                  <div className="w-8 h-px bg-gold/50" />
                </div>
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-6"
                >
                  <img
                    src={recommendation.img}
                    alt={recommendation.name}
                    className="w-40 h-auto mx-auto"
                    style={{ filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.6)) drop-shadow(0 0 30px rgba(212,175,106,0.3))' }}
                  />
                </motion.div>
                <h3 className="font-editorial text-4xl text-shimmer mb-2">{recommendation.name}</h3>
                <p className="text-sm text-noir-300 italic font-editorial mb-4">{recommendation.tagline}</p>
                <p className="font-editorial text-2xl text-gold mb-8">{recommendation.price}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="#collection" className="btn-gold">Beli Sekarang</a>
                  <button onClick={reset} className="btn-outline cursor-pointer">Coba Lagi</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
