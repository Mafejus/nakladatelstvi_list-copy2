import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from './CartContext'

export const metadata: Metadata = {
  title: 'Helena Dostálová – Nakladatelství List',
  description: 'Magické a inspirativní příběhy od autorky Heleny Dostálové. Nakladatelství List.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Mulish:wght@300;400;500;600;700;800&family=Allura&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Mulish',sans-serif", color: '#33393b', background: '#fff8ed', minHeight: '100vh', WebkitFontSmoothing: 'antialiased' } as React.CSSProperties}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
