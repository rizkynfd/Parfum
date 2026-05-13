import { AnimatePresence, motion } from 'framer-motion'
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'

export default function CartDrawer() {
  const { isOpen, closeCart, items, updateQuantity, removeItem, getCartTotal } = useCartStore()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[100] bg-noir-950/80 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[110] w-full max-w-md bg-noir-900 border-l border-white/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-gold" size={20} />
                <h2 className="font-editorial text-2xl text-shimmer">Tas Belanja</h2>
              </div>
              <button 
                onClick={closeCart}
                className="p-2 text-white/50 hover:text-white bg-black/20 hover:bg-black/50 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                  <ShoppingBag size={48} className="mb-4 text-gold/50" />
                  <p className="font-sans text-sm tracking-wider uppercase">Keranjang Anda Kosong</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-black/20 p-3 rounded-xl border border-white/5">
                    {/* Image */}
                    <div className="w-20 h-24 bg-noir-950 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
                       <div className="absolute inset-0 bg-gold/10 opacity-50" />
                       <img src={item.img} alt={item.name} className="w-full h-full object-contain relative z-10 drop-shadow-xl" />
                    </div>
                    
                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between h-full">
                      <div>
                        <span className="text-[9px] uppercase tracking-super text-gold/70">{item.category}</span>
                        <h3 className="font-editorial text-lg text-white leading-tight">{item.name}</h3>
                        <p className="text-sm font-editorial text-gold/90 mt-1">{item.price}</p>
                      </div>
                      
                      {/* Controls */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3 bg-black/40 rounded-full px-2 py-1 border border-white/10">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-white/50 hover:text-white transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-xs font-sans w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-white/50 hover:text-white transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-red-400/50 hover:text-red-400 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-noir-950/50">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-sans text-sm uppercase tracking-wider text-white/70">Total</span>
                  <span className="font-editorial text-2xl text-white">{getCartTotal()}</span>
                </div>
                
                <button className="w-full btn-gold py-4 text-sm tracking-widest flex items-center justify-center gap-2 group">
                  Lanjutkan ke Pembayaran
                  <motion.span 
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    →
                  </motion.span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
