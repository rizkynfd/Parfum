import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Arinda Maharani',
    location: 'Jakarta',
    rating: 5,
    text: 'Belum pernah saya menemukan parfum yang bisa bertahan seharian penuh dan masih bisa tercium saat malam. Oud Noir benar-benar luar biasa — gelap, hangat, dan sangat membekas.',
    product: 'Oud Noir',
    verified: true,
  },
  {
    id: 2,
    name: 'Reza Pratama',
    location: 'Surabaya',
    rating: 5,
    text: 'NOCTURNE Original adalah parfum pertama saya yang membuat orang bertanya "kamu pakai apa?" setiap kali masuk ruangan. Aromanya beda dari semua yang pernah saya coba.',
    product: 'Nocturne Original',
    verified: true,
  },
  {
    id: 3,
    name: 'Dita Savana',
    location: 'Bandung',
    rating: 5,
    text: 'Rose Éternelle terasa seperti pelukan — lembut di awal, kemudian berubah menjadi sesuatu yang sangat sensual dan tak terlupakan. Ini bukan sekedar parfum, ini seni.',
    product: 'Rose Éternelle',
    verified: true,
  },
  {
    id: 4,
    name: 'Fabian Wijaya',
    location: 'Bali',
    rating: 5,
    text: 'Packaging-nya mewah sekali, dan isi di dalamnya bahkan lebih mengesankan. Oud Noir adalah pernyataan diri yang tidak perlu kata-kata. Sudah beli 3 botol!',
    product: 'Oud Noir',
    verified: true,
  },
  {
    id: 5,
    name: 'Layla Kharisma',
    location: 'Yogyakarta',
    rating: 5,
    text: 'Saya mencoba Fragrance Finder dan hasilnya sangat akurat. Rose Éternelle persis seperti yang saya bayangkan — feminin, elegan, dan tahan lama sepanjang hari.',
    product: 'Rose Éternelle',
    verified: true,
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + reviews.length) % reviews.length)
  const next = () => setActive((a) => (a + 1) % reviews.length)

  const getIndex = (offset: number) => (active + offset + reviews.length) % reviews.length

  return (
    <section id="testimonials" ref={ref} className="relative py-32 px-6 lg:px-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF6A 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold/50" />
              <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">Cerita Mereka</span>
            </div>
            <h2 className="font-editorial text-4xl md:text-6xl text-accent leading-tight">
              Lebih dari{' '}
              <span className="text-shimmer italic">2.400+</span>
              <br />
              Pelanggan Setia.
            </h2>
          </div>

          {/* Stats row */}
          <div className="flex gap-8">
            {[
              { value: '4.9', label: 'Rating rata-rata' },
              { value: '97%', label: 'Akan rekomendasikan' },
            ].map((stat) => (
              <div key={stat.label} className="text-right">
                <div className="font-editorial text-3xl text-gold">{stat.value}</div>
                <div className="text-[10px] tracking-wide text-noir-300 uppercase font-sans mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative"
        >
          {/* Cards track */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
            {/* Side cards (prev/next) — desktop only */}
            {[-1, 0, 1].map((offset) => {
              const review = reviews[getIndex(offset)]
              const isCenter = offset === 0

              return (
                <motion.div
                  key={`${active}-${offset}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isCenter ? 1 : 0.45, y: 0, scale: isCenter ? 1 : 0.97 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`relative ${!isCenter ? 'hidden md:block' : ''}`}
                >
                  <div
                    className={`glass p-7 h-full relative overflow-hidden transition-all duration-500 ${
                      isCenter ? 'border-gold/20 shadow-gold' : 'border-white/6'
                    }`}
                    style={isCenter ? { borderColor: 'rgba(212,175,106,0.2)' } : {}}
                  >
                    {/* Gold quote icon */}
                    <div className="absolute top-5 right-6 opacity-10">
                      <Quote size={48} className="text-gold" />
                    </div>

                    {/* Glow for active */}
                    {isCenter && (
                      <div
                        className="absolute inset-0 pointer-events-none opacity-30"
                        style={{ background: 'radial-gradient(ellipse at top left, rgba(212,175,106,0.12) 0%, transparent 60%)' }}
                      />
                    )}

                    {/* Stars */}
                    <div className="flex gap-1 mb-5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={13} fill="#D4AF6A" className="text-gold" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="font-sans text-sm text-noir-200 leading-relaxed mb-6 relative z-10">
                      "{review.text}"
                    </p>

                    {/* Bottom info */}
                    <div className="border-t border-white/6 pt-5 flex items-end justify-between">
                      <div>
                        <p className="font-editorial text-base text-accent">{review.name}</p>
                        <p className="text-[10px] tracking-wide text-noir-300 font-sans mt-0.5">{review.location}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] tracking-super uppercase font-sans text-gold/60">{review.product}</span>
                        {review.verified && (
                          <div className="flex items-center gap-1 justify-end mt-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            <span className="text-[9px] text-green-400/70 font-sans">Terverifikasi</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="p-3 glass border border-white/10 hover:border-gold/30 text-accent hover:text-gold transition-all duration-300 cursor-pointer"
              aria-label="Ulasan sebelumnya"
            >
              <ChevronLeft size={18} />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="cursor-pointer transition-all duration-400"
                  aria-label={`Ulasan ${i + 1}`}
                >
                  <div className={`h-px transition-all duration-400 ${
                    i === active ? 'w-8 bg-gold' : 'w-4 bg-white/20'
                  }`} />
                </button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="p-3 glass border border-white/10 hover:border-gold/30 text-accent hover:text-gold transition-all duration-300 cursor-pointer"
              aria-label="Ulasan berikutnya"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
