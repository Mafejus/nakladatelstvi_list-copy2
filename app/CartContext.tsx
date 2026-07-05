'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'

export interface CartItem {
  id: string
  title: string
  tag: string
  price: number
  qty: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'qty'>) => void
  changeQty: (id: string, d: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
  cartCount: number
  cartSubtotal: number
  cartTotal: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('helena-cart')
      if (saved) setCart(JSON.parse(saved))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('helena-cart', JSON.stringify(cart))
    } catch {}
  }, [cart])

  function addToCart(item: Omit<CartItem, 'qty'>) {
    setCart(prev => {
      const existing = prev.find(x => x.id === item.id)
      if (existing) return prev.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x)
      return [...prev, { ...item, qty: 1 }]
    })
  }

  function changeQty(id: string, d: number) {
    setCart(prev => prev.map(x => x.id === id ? { ...x, qty: x.qty + d } : x).filter(x => x.qty > 0))
  }

  function removeItem(id: string) {
    setCart(prev => prev.filter(x => x.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  const cartCount = cart.reduce((sum, x) => sum + x.qty, 0)
  const cartSubtotal = cart.reduce((sum, x) => sum + x.price * x.qty, 0)
  const cartTotal = cartSubtotal + 69

  return (
    <CartContext.Provider value={{ cart, addToCart, changeQty, removeItem, clearCart, cartCount, cartSubtotal, cartTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
