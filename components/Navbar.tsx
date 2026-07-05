'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '../app/CartContext'

const LeafSVG = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.3"/>
    <path d="M12 6.5V20" stroke="#0b9aa5" strokeWidth="1.3"/>
  </svg>
)

const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M6 6h15l-1.5 9h-12z"/>
    <circle cx="9" cy="20" r="1.4"/>
    <circle cx="18" cy="20" r="1.4"/>
    <path d="M6 6 5 3H2"/>
  </svg>
)

const navPrimary = [
  { label: 'Úvod', href: '/' },
  { label: 'O mně', href: '/helena' },
  { label: 'Knihy', href: '/knihy' },
  { label: 'Kino a audio', href: '/audio' },
  { label: 'E-shop', href: '/eshop' },
  { label: 'Akce a besedy', href: '/akce' },
]

const navVice = [
  { label: 'Knihooběh', href: '/obeh' },
  { label: 'Blog', href: '/blog' },
  { label: 'Centrum', href: '/centrum' },
  { label: 'Nakladatelství List', href: '/nakladatelstvi' },
  { label: 'Kontakt', href: '/kontakt' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { cartCount } = useCart()
  const [viceOpen, setViceOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 60, background: 'rgba(255,248,237,.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(11,154,165,.12)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '14px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0, textDecoration: 'none' }}>
          <LeafSVG />
          <Image src="/signature.png" alt="Helena Dostálová" height={34} width={120} style={{ height: 34, width: 'auto', display: 'block' }} />
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
          {navPrimary.map(item => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Mulish',sans-serif",
                fontSize: 14.5,
                fontWeight: 600,
                color: isActive(item.href) ? '#077680' : '#5b6166',
                padding: '8px 12px',
                borderRadius: 999,
                textDecoration: 'none',
                transition: 'all .2s',
              }}
            >
              {item.label}
            </Link>
          ))}

          {/* Více dropdown */}
          <div
            onMouseEnter={() => setViceOpen(true)}
            onMouseLeave={() => setViceOpen(false)}
            style={{ position: 'relative' }}
          >
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Mulish',sans-serif", fontSize: 14.5, fontWeight: 600, color: '#5b6166', padding: '8px 12px', borderRadius: 999, transition: 'all .2s', display: 'flex', alignItems: 'center', gap: 5 }}>
              Více <span style={{ fontSize: 10 }}>▾</span>
            </button>
            {viceOpen && (
              <div style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, minWidth: 220, background: '#fff', border: '1px solid rgba(11,154,165,.14)', borderRadius: 14, boxShadow: '0 18px 44px rgba(20,40,45,.16)', padding: 8, zIndex: 70 }}>
                {navVice.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setViceOpen(false)}
                    style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Mulish',sans-serif", fontSize: 14.5, fontWeight: 600, color: '#4f5559', padding: '11px 14px', borderRadius: 9, textDecoration: 'none', transition: 'all .15s' }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Cart button */}
          <Link
            href="/kosik"
            style={{ marginLeft: 8, background: '#0b9aa5', border: 'none', cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 999, fontWeight: 700, fontSize: 14, transition: 'all .2s', textDecoration: 'none', position: 'relative' }}
          >
            <CartIcon />
            <span>Košík</span>
            {cartCount > 0 && (
              <span style={{ background: '#fff', color: '#077680', minWidth: 20, height: 20, borderRadius: 999, fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 5px' }}>
                {cartCount}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer', padding: 6 }}
          className="burger-btn"
        >
          <Link href="/kosik" style={{ position: 'relative', display: 'flex', color: '#077680', textDecoration: 'none' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 6h15l-1.5 9h-12z"/>
              <circle cx="9" cy="20" r="1.4"/>
              <circle cx="18" cy="20" r="1.4"/>
              <path d="M6 6 5 3H2"/>
            </svg>
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -8, background: '#0b9aa5', color: '#fff', minWidth: 17, height: 17, borderRadius: 999, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
                {cartCount}
              </span>
            )}
          </Link>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#26302f" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ borderTop: '1px solid rgba(11,154,165,.12)', background: '#fff8ed', maxHeight: '75vh', overflowY: 'auto' }} className="mobile-menu">
          <div style={{ maxWidth: 1240, margin: '0 auto', padding: '10px 22px 20px', display: 'flex', flexDirection: 'column' }}>
            {[...navPrimary, ...navVice, { label: 'Košík', href: '/kosik' }].map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{ textAlign: 'left', background: 'none', border: 'none', borderBottom: '1px solid rgba(11,154,165,.08)', cursor: 'pointer', fontFamily: "'Mulish',sans-serif", fontSize: 16, fontWeight: 600, color: isActive(item.href) ? '#077680' : '#33393b', padding: '14px 6px', textDecoration: 'none', display: 'block' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:1080px){
          .desktop-nav{display:none!important}
          .burger-btn{display:flex!important}
        }
        @media(min-width:1081px){
          .burger-btn{display:none!important}
          .mobile-menu{display:none!important}
        }
      `}</style>
    </header>
  )
}
