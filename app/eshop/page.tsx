'use client'
import Image from 'next/image'
import PageShell from '../../components/PageShell'
import { useCart } from '../CartContext'
import { books, extraProducts } from '../data'

export default function EshopPage() {
  const { addToCart } = useCart()

  const allProducts = [
    ...books.map(b => ({ id: b.id, title: b.title, tag: `Kniha · ${b.custody} vazba`, price: b.price, isBundle: false, cover: b.cover, desc: b.description })),
    ...extraProducts.map(p => ({ id: p.id, title: p.title, tag: p.tag, price: p.price, isBundle: p.isBundle, cover: '', desc: p.desc }))
  ]

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Knihy · balíčky · audio</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>E-shop</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 560, margin: '20px auto 0', lineHeight: 1.7 }}>Doprava přes Zásilkovnu, platba kartou i převodem přes Comgate. Bezpečně a v pohodlí domova.</p>
        </section>

        <section style={{ maxWidth: 1180, margin: '0 auto', padding: '50px 32px 100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 26 }}>
            {allProducts.map(p => (
              <div key={p.id} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 30px rgba(20,40,45,.05)', transition: 'all .25s' }}>
                <div style={{ aspectRatio: '1/1', position: 'relative', background: 'linear-gradient(150deg,#fdf6e9,#ece4d6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24, textAlign: 'center' }}>
                  {p.cover && <Image src={p.cover} alt={p.title} fill style={{ objectFit: 'cover' }} />}
                  {p.isBundle && <span style={{ position: 'absolute', top: 12, left: 12, background: '#0b9aa5', color: '#fff', fontSize: 10.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', padding: '5px 11px', borderRadius: 999 }}>Balíček</span>}
                  {!p.cover && <>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.2"/></svg>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 600, color: '#2b2b2b', lineHeight: 1.15, position: 'relative', zIndex: 1 }}>{p.title}</div>
                  </>}
                </div>
                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#8a8f94' }}>{p.tag}</div>
                  <p style={{ fontSize: 13.5, color: '#6b7176', lineHeight: 1.5, margin: 0, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, gap: 10 }}>
                    <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: '#077680' }}>{p.price} Kč</span>
                    <button
                      onClick={() => addToCart({ id: p.id, title: p.title, tag: p.tag, price: p.price })}
                      style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13, padding: '10px 16px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>
                      Koupit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  )
}
