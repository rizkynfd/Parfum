import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { PlayCircle, X } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'

interface Product {
  id: number
  name: string
  tagline: string
  price: string
  notes: string[]
  img: string
  category: string
  stock: string
  description: string
  video: string
}

const products: Product[] = [
  { id: 1, name: 'Oud Noir', tagline: 'Kegelapan yang Menghangatkan', price: 'Rp 2.850.000', notes: ['Oud', 'Amber', 'Musk'], img: '/Botol No BG_2.png', category: 'Oriental', stock: 'Limited', description: 'Oud Noir menggabungkan kehangatan misterius dari Timur Tengah. Setiap tetesnya adalah perjalanan ke padang pasir di malam hari.', video: '/vid1.mp4' },
  { id: 2, name: 'Rose Éternelle', tagline: 'Cinta yang Tak Pernah Padam', price: 'Rp 3.150.000', notes: ['Rosa', 'Bergamot', 'Sandalwood'], img: '/Botol No BG_1.png', category: 'Floral', stock: 'Available', description: 'Terinspirasi dari kebun mawar abadi di Grasse. Aroma floral yang mekar lembut sepanjang hari, meninggalkan jejak romantis yang tak terlupakan.', video: '/vid2.mp4' },
  { id: 3, name: 'Nocturne Original', tagline: 'Awal dari Segalanya', price: 'Rp 2.500.000', notes: ['Vetiver', 'Iris', 'Cedar'], img: '/bottle-hero.png', category: 'Woody', stock: 'Bestseller', description: 'Simbol sejati dari kemewahan Nocturne. Aroma woody yang tegas namun elegan, diciptakan untuk jiwa yang berani.', video: '/vid3.mp4' },
  { id: 4, name: 'Vanilla Velvet', tagline: 'Kelembutan yang Memikat', price: 'Rp 2.200.000', notes: ['Vanilla', 'Tonka Bean', 'Patchouli'], img: '/Botol No BG_2.png', category: 'Gourmand', stock: 'New Arrival', description: 'Manis, lembut, dan memabukkan. Vanilla Velvet membungkus Anda dalam kenyamanan sutra dengan sentuhan misteri dari Patchouli.', video: '/vid4.mp4' },
  { id: 5, name: 'Aqua Mirage', tagline: 'Kesegaran di Tengah Oasis', price: 'Rp 2.450.000', notes: ['Sea Salt', 'Bergamot', 'Ambroxan'], img: '/Botol No BG_1.png', category: 'Aquatic', stock: 'Available', description: 'Seperti angin laut yang segar di pagi hari. Aqua Mirage adalah manifestasi dari kebebasan tanpa batas.', video: '/vid5.mp4' },
]

function EditorialProduct({ product, index, onClick }: { product: Product, index: number, onClick: () => void }) {
  const isEven = index % 2 === 0;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex flex-col md:flex-row items-center justify-center w-full min-h-[70vh] py-16"
    >
       {/* Background Huge Text */}
       <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.02] select-none" aria-hidden="true">
          <h2 className="font-editorial text-[20vw] md:text-[15vw] leading-none whitespace-nowrap text-white">
             {product.name}
          </h2>
       </div>

       <div className={`relative z-10 flex flex-col items-center gap-12 md:gap-20 w-full max-w-6xl mx-auto px-6 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
          {/* Text Content */}
          <div className={`flex-1 flex flex-col items-center md:items-start text-center ${isEven ? 'md:text-left' : 'md:text-right md:items-end'}`}>
             <span className="text-[10px] tracking-super uppercase font-sans text-gold/70 mb-4">{product.category}</span>
             <h3 className="font-editorial text-5xl md:text-7xl text-shimmer mb-4">{product.name}</h3>
             <p className="text-sm text-noir-300 font-sans italic mb-8 max-w-sm">{product.tagline}</p>
             
             <div className={`flex flex-wrap justify-center ${isEven ? 'md:justify-start' : 'md:justify-end'} gap-2 mb-8`}>
               {product.notes.map(note => (
                 <span key={note} className="text-[10px] tracking-wide uppercase px-3 py-1 border border-white/10 rounded-full text-accent/60 backdrop-blur-sm">
                   {note}
                 </span>
               ))}
             </div>

             <div className="text-xl font-editorial text-gold mb-8">{product.price}</div>
             
             <button onClick={onClick} className="btn-outline flex items-center gap-2 group px-6 py-3">
               <span>Lihat Detail & Video</span>
               <PlayCircle size={16} className="group-hover:text-gold transition-colors" />
             </button>
          </div>

          {/* Image */}
          <div className="flex-1 flex justify-center relative cursor-pointer group" onClick={onClick}>
             {/* Dynamic Glow */}
             <div className="absolute inset-0 bg-gold/10 blur-[80px] rounded-full scale-50 group-hover:scale-100 transition-transform duration-700 opacity-0 group-hover:opacity-100" />
             
             <motion.img 
               whileHover={{ scale: 1.05, rotate: isEven ? 3 : -3 }}
               transition={{ duration: 0.6, ease: "easeOut" }}
               src={product.img} 
               alt={product.name} 
               className="w-64 md:w-80 lg:w-[450px] h-auto drop-shadow-2xl relative z-10"
               style={{ filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.8)) drop-shadow(0 0 60px rgba(212,175,106,0.15))' }}
             />
          </div>
       </div>
    </motion.div>
  )
}

export default function EditorialCollection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const { addItem, openCart } = useCartStore()

  const handleBuyNow = () => {
    if (selectedProduct) {
      addItem(selectedProduct)
      setSelectedProduct(null)
      openCart()
    }
  }

  return (
    <>
      <section id="collection" ref={ref} className="relative py-32 overflow-hidden bg-noir-950">
        
        {/* Section header */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gold/50" />
              <span className="text-[10px] tracking-super text-gold/70 uppercase font-sans">Katalog Editorial</span>
              <div className="w-12 h-px bg-gold/50" />
            </div>
            <h2 className="font-editorial text-5xl md:text-7xl text-noir-50 max-w-3xl leading-tight">
              Tanda Tangan <span className="text-shimmer italic">Sang Pemberani.</span>
            </h2>
          </motion.div>
        </div>

        {/* Editorial Product List */}
        <div className="flex flex-col gap-16 md:gap-32">
          {products.map((product, index) => (
            <EditorialProduct 
              key={product.id} 
              product={product} 
              index={index} 
              onClick={() => setSelectedProduct(product)} 
            />
          ))}
        </div>
      </section>

      {/* Video Modal Popup */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-noir-950/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-noir-900 border border-white/5 rounded-2xl w-full max-w-6xl overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-4 right-4 z-20 p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/50 rounded-full transition-colors backdrop-blur-sm"
              >
                  <X size={24} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Video Area */}
                  <div className="relative aspect-video lg:aspect-auto lg:h-[80vh] bg-black flex flex-col items-center justify-center overflow-hidden">
                    <video src={selectedProduct.video} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-90" />
                    
                    {/* Subtle overlay to blend with the dark theme */}
                    <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Content Area */}
                  <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-gradient-to-b from-noir-900 to-noir-950">
                    <span className="text-[10px] tracking-super uppercase font-sans text-gold/70 mb-3">{selectedProduct.category}</span>
                    <h2 className="font-editorial text-4xl lg:text-6xl text-shimmer mb-4">{selectedProduct.name}</h2>
                    <p className="text-base text-gold italic mb-8">{selectedProduct.tagline}</p>
                    
                    <p className="text-sm md:text-base text-noir-200 font-sans leading-relaxed mb-10">
                        {selectedProduct.description}
                    </p>

                    <div className="space-y-4 mb-12">
                        <div className="flex justify-between items-center py-4 border-b border-white/5">
                          <span className="text-xs uppercase tracking-wider text-accent/50 font-sans">Notes</span>
                          <span className="text-xs text-accent/90 font-sans">{selectedProduct.notes.join(' · ')}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-white/5">
                          <span className="text-xs uppercase tracking-wider text-accent/50 font-sans">Ketersediaan</span>
                          <span className="text-xs text-accent/90 font-sans">{selectedProduct.stock}</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto">
                        <span className="font-editorial text-3xl text-white">{selectedProduct.price}</span>
                        <button onClick={handleBuyNow} className="btn-gold px-10 py-4 w-full sm:w-auto text-center">Beli Sekarang</button>
                    </div>
                  </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
