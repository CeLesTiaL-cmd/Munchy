"use client"

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FoodItem, CartItem, Restaurant } from './data'

interface CartStore {
  items: CartItem[]
  restaurant: Restaurant | null
  discount: number
  promoCode: string | null
  
  // Actions
  addItem: (item: FoodItem, restaurant: Restaurant) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  applyPromo: (code: string) => boolean
  removePromo: () => void
  
  // Computed
  getSubtotal: () => number
  getDeliveryFee: () => number
  getTotal: () => number
  getItemCount: () => number
}

const PROMO_CODES: Record<string, number> = {
  'MUNCHY20': 20,
  'NIGHT15': 15,
  'FIRST10': 10,
  'CTGFOOD': 25,
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      restaurant: null,
      discount: 0,
      promoCode: null,

      addItem: (item: FoodItem, restaurant: Restaurant) => {
        const { items, restaurant: currentRestaurant } = get()
        
        // If adding from a different restaurant, clear the cart first
        if (currentRestaurant && currentRestaurant.id !== restaurant.id) {
          set({ items: [], restaurant: null })
        }
        
        const existingItem = items.find(i => i.id === item.id)
        
        if (existingItem) {
          set({
            items: items.map(i => 
              i.id === item.id 
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
            restaurant
          })
        } else {
          set({
            items: [...items, { ...item, quantity: 1 }],
            restaurant
          })
        }
      },

      removeItem: (itemId: string) => {
        const { items } = get()
        const newItems = items.filter(i => i.id !== itemId)
        set({ 
          items: newItems,
          restaurant: newItems.length === 0 ? null : get().restaurant
        })
      },

      updateQuantity: (itemId: string, quantity: number) => {
        const { items } = get()
        if (quantity <= 0) {
          get().removeItem(itemId)
          return
        }
        set({
          items: items.map(i => 
            i.id === itemId ? { ...i, quantity } : i
          )
        })
      },

      clearCart: () => {
        set({ items: [], restaurant: null, discount: 0, promoCode: null })
      },

      applyPromo: (code: string) => {
        const upperCode = code.toUpperCase()
        if (PROMO_CODES[upperCode]) {
          set({ discount: PROMO_CODES[upperCode], promoCode: upperCode })
          return true
        }
        return false
      },

      removePromo: () => {
        set({ discount: 0, promoCode: null })
      },

      getSubtotal: () => {
        const { items } = get()
        return items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      },

      getDeliveryFee: () => {
        const { restaurant, getSubtotal } = get()
        if (!restaurant) return 0
        // Free delivery over 800 taka
        if (getSubtotal() >= 800) return 0
        return restaurant.deliveryFee
      },

      getTotal: () => {
        const { getSubtotal, getDeliveryFee, discount } = get()
        const subtotal = getSubtotal()
        const deliveryFee = getDeliveryFee()
        const discountAmount = (subtotal * discount) / 100
        return subtotal - discountAmount + deliveryFee
      },

      getItemCount: () => {
        const { items } = get()
        return items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: 'munchy-cart',
    }
  )
)
