import { create } from 'zustand'

export interface CartItem {
  id: number
  name: string
  price: string
  img: string
  category: string
  quantity: number
}

interface CartState {
  isOpen: boolean
  items: CartItem[]
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  getCartTotal: () => string
}

// Helper to convert formatted price back to number (e.g. "Rp 2.850.000" -> 2850000)
const parsePrice = (priceStr: string) => {
  return parseInt(priceStr.replace(/[^0-9]/g, ''))
}

// Helper to format number back to price string
const formatPrice = (priceNum: number) => {
  return `Rp ${priceNum.toLocaleString('id-ID')}`
}

export const useCartStore = create<CartState>((set, get) => ({
  isOpen: false,
  items: [],
  
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  
  addItem: (newItem) => set((state) => {
    const existingItem = state.items.find(item => item.id === newItem.id)
    if (existingItem) {
      return {
        items: state.items.map(item => 
          item.id === newItem.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
    }
    return { items: [...state.items, { ...newItem, quantity: 1 }] }
  }),
  
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  
  updateQuantity: (id, quantity) => set((state) => {
    if (quantity <= 0) {
      return { items: state.items.filter(item => item.id !== id) }
    }
    return {
      items: state.items.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    }
  }),
  
  getCartTotal: () => {
    const { items } = get()
    const totalNum = items.reduce((total, item) => {
      const priceNum = parsePrice(item.price)
      return total + (priceNum * item.quantity)
    }, 0)
    return formatPrice(totalNum)
  }
}))
