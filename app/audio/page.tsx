'use client'
import { useState, useEffect } from 'react'
import PageShell from '../../components/PageShell'
import { useCart } from '../CartContext'
import { audioItems } from '../data'

function getCountdown(now: number, end: number) {
  const diff = Math.max(0, end - now)
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
}

export default function AudioPage() {
  const { addToCart } = useCart()
  const [playing, setPlaying] = useState(false)
  const [now, setNow] = useState(Date.now())

  const d = new Date()
  let windowEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 20, 0, 0).getTime()
  if (d.getTime() >= windowEnd) windowEnd = d.getTime() + 2 * 3600000 + 47 * 60000

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const bars = [40, 70, 55, 85, 45, 90, 60, 75, 50, 65, 80, 40, 70, 55]

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 980, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Pohádky na výdech · Večerníček</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>Kino a audio</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 560, margin: '20px auto 0', lineHeight: 1.7 }}>Vyprávění, večerníčky a audio nahrávky k poslechu. Obsah je chráněný proti stažení — posloucháte přímo zde.</p>
        </section>

        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '48px 32px 20px' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 32, color: '#26302f', margin: '0 0 8px' }}>Večerníček měsíce</h2>
          <p style={{ fontSize: 15.5, color: '#6b7176', margin: '0 0 26px', maxWidth: 620 }}>Jednou měsíčně se zpřístupní nová pohádka — zdarma jen v přesně vymezeném čase (17:00–20:00). Po skončení okna se uzamkne a zůstane k zakoupení.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 24 }}>
            {/* Free card */}
            <div style={{ background: 'linear-gradient(135deg,#0b9aa5,#077680)', borderRadius: 18, padding: 30, color: '#fff', boxShadow: '0 22px 50px rgba(11,154,165,.22)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.18)', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', padding: '6px 13px', borderRadius: 999, marginBottom: 18 }}>● Právě teď zdarma</div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,.8)' }}>Červen 2026</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 28, margin: '6px 0 18px' }}>Hvězdná zahrada</h3>
              <div style={{ background: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.22)', borderRadius: 14, padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <button onClick={() => setPlaying(!playing)} style={{ width: 52, height: 52, borderRadius: '50%', background: '#fff', border: 'none', cursor: 'pointer', color: '#077680', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {playing
                      ? <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
                      : <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    }
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 6, background: 'rgba(255,255,255,.3)', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: '34%', height: '100%', background: '#fff', borderRadius: 999 }}></div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,.85)', marginTop: 7 }}><span>06:12</span><span>18:30</span></div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,.8)' }}>Zdarma končí za</div>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 30, lineHeight: 1 }}>{getCountdown(now, windowEnd)}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,.85)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
                  Chráněno proti stažení
                </div>
              </div>
            </div>

            {/* Locked card */}
            <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.12)', borderRadius: 18, padding: 30, boxShadow: '0 12px 36px rgba(20,40,45,.06)', position: 'relative' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: '#f2eee6', color: '#8a8170', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', padding: '6px 13px', borderRadius: 999, marginBottom: 18 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
                Uzamčeno
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#a99e88' }}>Květen 2026</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 28, color: '#26302f', margin: '6px 0 18px' }}>Kapka, která se nebála</h3>
              <div style={{ background: '#faf6ee', border: '1px solid rgba(11,154,165,.1)', borderRadius: 14, padding: 18, filter: 'saturate(.6)', opacity: .85 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#e6ddcd', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#a99e88' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 6, background: '#e6ddcd', borderRadius: 999 }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#b3a991', marginTop: 7 }}><span>00:00</span><span>16:45</span></div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, flexWrap: 'wrap', gap: 10 }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: '#077680' }}>49 Kč</div>
                <button
                  onClick={() => addToCart({ id: 'vecernicek-kvetne', title: 'Kapka, která se nebála', tag: 'Večerníček · audio', price: 49 })}
                  style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 14, padding: '12px 22px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 7 }}
                >
                  Koupit a odemknout
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Audio katalog */}
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '50px 32px 100px' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 32, color: '#26302f', margin: '0 0 8px' }}>Pohádky na výdech — katalog</h2>
          <p style={{ fontSize: 15.5, color: '#6b7176', margin: '0 0 28px' }}>Jednotlivé nahrávky si můžete poslechnout a koupit. Přehrávání běží přímo na webu.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {audioItems.map(a => (
              <div key={a.id} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: '18px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18, boxShadow: '0 8px 26px rgba(20,40,45,.05)' }}>
                <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(11,154,165,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#077680' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div style={{ flex: '1 1 200px' }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, fontWeight: 600, color: '#26302f' }}>{a.title}</div>
                  <div style={{ fontSize: 13, color: '#8a8f94', display: 'flex', alignItems: 'center', gap: 10, marginTop: 2 }}>
                    <span>{a.len}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
                      chráněno
                    </span>
                  </div>
                </div>
                <div style={{ flex: '1 1 120px', maxWidth: 240, display: 'flex', alignItems: 'center', gap: 3, height: 28 }}>
                  {bars.map((h, i) => (
                    <span key={i} style={{ flex: 1, background: 'rgba(11,154,165,.35)', borderRadius: 2, height: `${h}%`, display: 'block' }}></span>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#077680' }}>{a.price} Kč</span>
                  <button
                    onClick={() => addToCart({ id: a.id, title: a.title, tag: 'Audio nahrávka', price: a.price })}
                    style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13.5, padding: '11px 20px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 7 }}
                  >
                    + Do košíku
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            <a href="https://www.youtube.com/@elvinavypravipohadkupribeh3946" target="_blank" rel="noopener" style={{ textDecoration: 'none', background: '#fff', border: '1px solid rgba(11,154,165,.12)', borderRadius: 18, padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 18, transition: 'all .25s' }}>
              <span style={{ color: '#ff0000', flexShrink: 0 }}>
                <svg width="40" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C16.9 4 12 4 12 4s-4.9 0-7.9.2c-.4.1-1.4.1-2.2 1C1.2 5.9 1 7.5 1 7.5S.8 9.4.8 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.1 7.7.2 7.7.2s4.9 0 7.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8ZM9.7 14.7V8.8l5.2 3-5.2 2.9Z"/></svg>
              </span>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, fontWeight: 600, color: '#26302f' }}>YouTube</div>
                <div style={{ fontSize: 13.5, color: '#6b7176' }}>Elvína vypráví pohádku, příběh</div>
              </div>
            </a>
            <a href="https://herohero.co/hopefulppznjuogwdfnc" target="_blank" rel="noopener" style={{ textDecoration: 'none', background: '#fff', border: '1px solid rgba(11,154,165,.12)', borderRadius: 18, padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 18, transition: 'all .25s' }}>
              <span style={{ flexShrink: 0, width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#0b9aa5,#077680)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 22 }}>h</span>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, fontWeight: 600, color: '#26302f' }}>HeroHero</div>
                <div style={{ fontSize: 13.5, color: '#6b7176' }}>Podpořte tvorbu a poslouchejte víc</div>
              </div>
            </a>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
