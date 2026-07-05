'use client'
import Image from 'next/image'
import Link from 'next/link'
import PageShell from '../../components/PageShell'
import { useCart } from '../CartContext'
import { books } from '../data'

export default function KnihyPage() {
  const { addToCart } = useCart()

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 20px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Knihovna</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>Knihy</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 520, margin: '18px auto 0', lineHeight: 1.65 }}>Magické a inspirativní příběhy pro malé i velké čtenáře. Vložte do košíku a dopravíme přes Zásilkovnu.</p>
        </section>
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '50px 32px 100px', display: 'flex', flexDirection: 'column', gap: 40 }}>
          {books.map(b => (
            <div key={b.id} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 34, display: 'flex', flexWrap: 'wrap', gap: 36, alignItems: 'center', boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
              <Link href={`/knihy/${b.id}`} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, flex: '0 0 auto', width: 180, maxWidth: '100%', margin: '0 auto', textDecoration: 'none', display: 'block' }}>
                <div style={{ width: '100%', aspectRatio: '3/4', borderRadius: 6, overflow: 'hidden', position: 'relative', boxShadow: '0 16px 36px rgba(20,40,45,.18)', transition: 'transform .3s' }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#fdf6e9,#ece4d6)' }}></div>
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, background: '#0b9aa5', zIndex: 4 }}></div>
                  {b.cover && <Image src={b.cover} alt={b.title} fill style={{ objectFit: 'cover', zIndex: 3 }} />}
                  {!b.cover && (
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20, textAlign: 'center', zIndex: 5 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.2"/></svg>
                      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, fontWeight: 600, color: '#2b2b2b', lineHeight: 1.15 }}>{b.title}</div>
                    </div>
                  )}
                </div>
              </Link>
              <div style={{ flex: '1 1 320px' }}>
                <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 8 }}>{b.genre}</div>
                <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 34, color: '#26302f', margin: '0 0 6px' }}>{b.title}</h2>
                <div style={{ fontSize: 14, color: '#8a8f94', marginBottom: 16 }}>Ilustrace: {b.illustrator} · {b.custody} vazba</div>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: '#5b6166', maxWidth: 560, margin: '0 0 22px' }}>{b.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 600, color: '#077680' }}>{b.price} Kč</div>
                  <button
                    onClick={() => addToCart({ id: b.id, title: b.title, tag: `Kniha · ${b.custody} vazba`, price: b.price })}
                    style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 14.5, padding: '13px 24px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'all .25s' }}
                  >
                    Do košíku
                  </button>
                  <Link href={`/knihy/${b.id}`} style={{ background: 'transparent', color: '#077680', border: '1.5px solid rgba(11,154,165,.3)', cursor: 'pointer', fontWeight: 700, fontSize: 14.5, padding: '12px 22px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                    Detail →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </PageShell>
  )
}
