'use client'
import { useState } from 'react'
import Link from 'next/link'
import PageShell from '../../components/PageShell'
import { useCart } from '../CartContext'

export default function PokladnaPage() {
  const { cart, cartTotal, clearCart } = useCart()
  const [orderDone, setOrderDone] = useState(false)
  const [payMethod, setPayMethod] = useState<'card' | 'transfer'>('card')

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 1020, margin: '0 auto', padding: '70px 32px 20px' }}>
          <Link href="/kosik" style={{ background: '#fff', border: '1px solid rgba(11,154,165,.2)', cursor: 'pointer', color: '#077680', fontWeight: 700, fontSize: 14, padding: '9px 18px', borderRadius: 999, marginBottom: 22, textDecoration: 'none', display: 'inline-block' }}>
            ← Zpět do košíku
          </Link>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(38px,5vw,58px)', color: '#26302f', margin: 0 }}>Pokladna</h1>
        </section>

        {orderDone ? (
          <section style={{ maxWidth: 680, margin: '0 auto', padding: '40px 32px 120px', textAlign: 'center' }}>
            <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: '56px 32px', boxShadow: '0 14px 40px rgba(20,40,45,.07)' }}>
              <div style={{ width: 66, height: 66, borderRadius: '50%', background: 'rgba(91,157,107,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4f8a60" strokeWidth="2.2"><path d="M5 13l4 4L19 7"/></svg>
              </div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 34, fontWeight: 600, color: '#26302f', margin: '0 0 12px' }}>Děkuji za objednávku!</h2>
              <p style={{ fontSize: 16, color: '#5b6166', lineHeight: 1.65, margin: '0 0 8px' }}>Přesměrovávám vás do platební brány Comgate pro dokončení platby. Potvrzení a sledovací kód Zásilkovny dorazí na e-mail.</p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#8a8f94', fontSize: 13, marginTop: 16 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#1e63c3', display: 'inline-block' }}></span>
                Zabezpečeno přes Comgate
              </div>
              <div style={{ marginTop: 28 }}>
                <Link href="/" style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 30px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                  Zpět na úvod
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <section style={{ maxWidth: 1020, margin: '0 auto', padding: '36px 32px 110px', display: 'flex', flexWrap: 'wrap', gap: 36, alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 420px', display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Doručovací údaje */}
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 28, boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#26302f', margin: '0 0 18px' }}>1 · Doručovací údaje</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                  <div style={{ display: 'flex', gap: 13, flexWrap: 'wrap' }}>
                    <input type="text" placeholder="Jméno" style={{ flex: '1 1 130px', background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '13px 16px', fontSize: 15, outline: 'none' }} />
                    <input type="text" placeholder="Příjmení" style={{ flex: '1 1 130px', background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '13px 16px', fontSize: 15, outline: 'none' }} />
                  </div>
                  <input type="email" placeholder="E-mail" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '13px 16px', fontSize: 15, outline: 'none' }} />
                  <input type="tel" placeholder="Telefon" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '13px 16px', fontSize: 15, outline: 'none' }} />
                </div>
              </div>

              {/* Doprava */}
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 28, boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#26302f', margin: '0 0 18px' }}>2 · Doprava — Zásilkovna</h3>
                <button style={{ width: '100%', background: '#fdfaf3', border: '1.5px dashed rgba(11,154,165,.35)', cursor: 'pointer', borderRadius: 14, padding: 18, display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left' }}>
                  <span style={{ width: 38, height: 38, borderRadius: 10, background: '#c0392b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 13, flexShrink: 0 }}>Z</span>
                  <span style={{ flex: 1 }}>
                    <span style={{ display: 'block', fontWeight: 700, color: '#26302f', fontSize: 15 }}>Vybrat výdejní místo</span>
                    <span style={{ display: 'block', fontSize: 13, color: '#8a8f94' }}>Zásilkovna — přes 4 000 míst · 69 Kč</span>
                  </span>
                  <span style={{ color: '#077680', fontSize: 13, fontWeight: 700 }}>Vybrat →</span>
                </button>
              </div>

              {/* Platba */}
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 28, boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#26302f', margin: '0 0 6px' }}>3 · Platba — Comgate</h3>
                <p style={{ fontSize: 13, color: '#8a8f94', margin: '0 0 18px' }}>Bezpečná platební brána. Vyberte způsob platby.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { id: 'card', label: 'Platba kartou', sub: 'Visa, Mastercard, Apple Pay' },
                    { id: 'transfer', label: 'Bankovní převod', sub: 'Ihned potvrzeno přes Online Banking' }
                  ].map(po => (
                    <button
                      key={po.id}
                      onClick={() => setPayMethod(po.id as any)}
                      style={{ display: 'flex', alignItems: 'center', gap: 14, background: payMethod === po.id ? 'rgba(11,154,165,.06)' : 'transparent', border: `1.5px solid ${payMethod === po.id ? '#0b9aa5' : 'rgba(11,154,165,.2)'}`, cursor: 'pointer', borderRadius: 14, padding: '16px 18px', textAlign: 'left', transition: 'all .2s' }}
                    >
                      <span style={{ width: 22, height: 22, borderRadius: '50%', border: `2px solid ${payMethod === po.id ? '#0b9aa5' : '#ccc'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {payMethod === po.id && <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#0b9aa5' }}></span>}
                      </span>
                      <span style={{ flex: 1 }}>
                        <span style={{ display: 'block', fontWeight: 700, color: '#26302f', fontSize: 15 }}>{po.label}</span>
                        <span style={{ display: 'block', fontSize: 13, color: '#8a8f94' }}>{po.sub}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5, color: '#8a8f94' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
                  Platba probíhá v zabezpečeném prostředí Comgate.
                </div>
              </div>
            </div>

            {/* Summary sidebar */}
            <div style={{ flex: '1 1 280px', position: 'sticky', top: 90 }}>
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 28, boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#26302f', margin: '0 0 18px' }}>Vaše objednávka</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                  {cart.map(it => (
                    <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#5b6166', gap: 10 }}>
                      <span>{it.qty}× {it.title}</span>
                      <span style={{ whiteSpace: 'nowrap' }}>{it.price * it.qty} Kč</span>
                    </div>
                  ))}
                </div>
                <div style={{ height: 1, background: 'rgba(11,154,165,.12)', margin: '8px 0 16px' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#5b6166', marginBottom: 10 }}><span>Doprava</span><span>69 Kč</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 22 }}>
                  <span style={{ fontWeight: 700, color: '#26302f' }}>Celkem</span>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 700, color: '#077680' }}>{cartTotal} Kč</span>
                </div>
                <button
                  onClick={() => { setOrderDone(true); clearCart() }}
                  style={{ width: '100%', background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: 15, borderRadius: 999 }}
                >
                  Zaplatit {cartTotal} Kč
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </PageShell>
  )
}
