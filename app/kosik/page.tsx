'use client'
import Link from 'next/link'
import PageShell from '../../components/PageShell'
import { useCart } from '../CartContext'

export default function KosikPage() {
  const { cart, cartCount, cartSubtotal, cartTotal, changeQty, removeItem } = useCart()

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '70px 32px 20px' }}>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(40px,5vw,64px)', color: '#26302f', margin: '0 0 8px' }}>Košík</h1>
          <p style={{ fontSize: 15.5, color: '#6b7176', margin: 0 }}>{cartCount} položek · doprava přes Zásilkovnu</p>
        </section>

        {cart.length === 0 ? (
          <section style={{ maxWidth: 1080, margin: '0 auto', padding: '50px 32px 120px', textAlign: 'center' }}>
            <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: '60px 32px', boxShadow: '0 12px 36px rgba(20,40,45,.05)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0b9aa5" strokeWidth="1.4" style={{ marginBottom: 16 }}>
                <path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M6 6 5 3H2"/>
              </svg>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, color: '#26302f', marginBottom: 8 }}>Košík je zatím prázdný</div>
              <p style={{ fontSize: 15, color: '#6b7176', margin: '0 0 24px' }}>Vyberte si knihu, balíček nebo audio nahrávku.</p>
              <Link href="/eshop" style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 30px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                Přejít do e-shopu
              </Link>
            </div>
          </section>
        ) : (
          <section style={{ maxWidth: 1080, margin: '0 auto', padding: '40px 32px 110px', display: 'flex', flexWrap: 'wrap', gap: 36, alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {cart.map(it => (
                <div key={it.id} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 18, boxShadow: '0 8px 26px rgba(20,40,45,.05)' }}>
                  <div style={{ width: 54, height: 66, borderRadius: 5, background: 'linear-gradient(160deg,#fdf6e9,#ece4d6)', position: 'relative', flexShrink: 0, overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, background: '#0b9aa5' }}></div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 600, color: '#26302f' }}>{it.title}</div>
                    <div style={{ fontSize: 13, color: '#8a8f94' }}>{it.tag}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fdfaf3', border: '1px solid rgba(11,154,165,.16)', borderRadius: 999, padding: '5px 10px' }}>
                      <button onClick={() => changeQty(it.id, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#077680', width: 18, lineHeight: 1 }}>−</button>
                      <span style={{ fontWeight: 700, fontSize: 14, minWidth: 14, textAlign: 'center' }}>{it.qty}</span>
                      <button onClick={() => changeQty(it.id, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#077680', width: 18, lineHeight: 1 }}>+</button>
                    </div>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 600, color: '#26302f', minWidth: 80, textAlign: 'right' }}>{it.price * it.qty} Kč</div>
                    <button onClick={() => removeItem(it.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#b3a991', display: 'flex' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ flex: '1 1 280px', position: 'sticky', top: 90 }}>
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 28, boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, fontWeight: 600, color: '#26302f', margin: '0 0 20px' }}>Souhrn</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, color: '#5b6166', marginBottom: 12 }}><span>Zboží</span><span>{cartSubtotal} Kč</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, color: '#5b6166', marginBottom: 12 }}><span>Doprava (Zásilkovna)</span><span>69 Kč</span></div>
                <div style={{ height: 1, background: 'rgba(11,154,165,.12)', margin: '16px 0' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 22 }}>
                  <span style={{ fontWeight: 700, color: '#26302f' }}>Celkem</span>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 700, color: '#077680' }}>{cartTotal} Kč</span>
                </div>
                <Link href="/pokladna" style={{ width: '100%', background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: 15, borderRadius: 999, textDecoration: 'none', display: 'block', textAlign: 'center' }}>
                  Pokračovat k pokladně →
                </Link>
                <Link href="/eshop" style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: '#8a8f94', fontWeight: 600, fontSize: 14, padding: '14px 0 0', textDecoration: 'none', display: 'block', textAlign: 'center' }}>
                  Pokračovat v nákupu
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>
    </PageShell>
  )
}
