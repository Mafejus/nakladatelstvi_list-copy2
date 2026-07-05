'use client'
import { useState } from 'react'
import PageShell from '../../components/PageShell'

const steps = [
  { n: '1', title: 'Vyplníte přihlášku', desc: 'Zadáte údaje o knize, kterou už nečtete a chcete poslat do oběhu.' },
  { n: '2', title: 'Pošlete knihu zpět', desc: 'Knihu nám doručíte. Po přijetí ji zkontrolujeme, jestli je v pořádku a může dál sloužit.' },
  { n: '3', title: 'Získáte kupón', desc: 'Dostanete slevový kupón na nákup jiné knihy z e-shopu — a obálku k ní zdarma.' }
]

export default function ObehPage() {
  const [done, setDone] = useState(false)

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Šuplíkovy pohádky · kniha za knihu</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>Knihooběh</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 600, margin: '20px auto 0', lineHeight: 1.7 }}>Knihy mají žít, ne ležet v šuplíku. Pošlete nám knihu, kterou už nečtete — a získáte slevový kupón na nákup jiné, s obálkou zdarma.</p>
        </section>

        <section style={{ maxWidth: 1020, margin: '0 auto', padding: '50px 32px 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
            {steps.map(s => (
              <div key={s.n} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: '28px 24px', boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#0b9aa5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 22, marginBottom: 16 }}>{s.n}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 23, fontWeight: 600, color: '#26302f', margin: '0 0 8px' }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, color: '#6b7176', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ maxWidth: 1020, margin: '0 auto', padding: '30px 32px 100px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 360px' }}>
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 32, boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 28, color: '#26302f', margin: '0 0 6px' }}>Přihláška knihy do oběhu</h2>
                <p style={{ fontSize: 14, color: '#8a8f94', margin: '0 0 22px' }}>Vyplňte údaje o knize, kterou chcete poslat zpět.</p>
                {done ? (
                  <div style={{ textAlign: 'center', padding: '10px 0' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(91,157,107,.12)', color: '#4f8a60', fontSize: 13, fontWeight: 700, padding: '8px 16px', borderRadius: 999, marginBottom: 20 }}>✓ Přihláška odeslána</div>
                    <p style={{ fontSize: 15, color: '#5b6166', lineHeight: 1.6, margin: '0 0 22px' }}>Jakmile knihu doručíte a my ji zkontrolujeme, pošleme vám kupón na e-mail.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <input type="text" placeholder="Název knihy" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }} />
                    <input type="text" placeholder="Autor" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }} />
                    <select style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }}>
                      <option>Stav: jako nová</option>
                      <option>Stav: dobrý</option>
                      <option>Stav: čtená</option>
                    </select>
                    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                      <input type="text" placeholder="Vaše jméno" style={{ flex: '1 1 140px', background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }} />
                      <input type="email" placeholder="E-mail" style={{ flex: '1 1 140px', background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }} />
                    </div>
                    <button onClick={() => setDone(true)} style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '15px 28px', borderRadius: 999, alignSelf: 'flex-start' }}>
                      Odeslat přihlášku
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 14 }}>Váš kupón po doručení</div>
              <div style={{ background: 'linear-gradient(135deg,#fff,#f7f1e6)', border: '2px dashed #0b9aa5', borderRadius: 18, padding: 30, position: 'relative', boxShadow: '0 14px 40px rgba(20,40,45,.08)' }}>
                <div style={{ position: 'absolute', top: '50%', left: -11, width: 20, height: 20, borderRadius: '50%', background: '#fff8ed', transform: 'translateY(-50%)' }}></div>
                <div style={{ position: 'absolute', top: '50%', right: -11, width: 20, height: 20, borderRadius: '50%', background: '#fff8ed', transform: 'translateY(-50%)' }}></div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 18, color: '#8a8170' }}>Knihooběh</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 42, color: '#077680', lineHeight: 1.05, margin: '8px 0' }}>
                  −40 Kč<span style={{ fontSize: 20, color: '#8a8170' }}> + obálka zdarma</span>
                </div>
                <div style={{ fontSize: 14, color: '#6b7176', marginBottom: 16 }}>na nákup jiné knihy z e-shopu</div>
                <div style={{ display: 'inline-block', background: '#26302f', color: '#fff', fontFamily: "'Mulish',sans-serif", fontWeight: 800, letterSpacing: '.18em', fontSize: 15, padding: '10px 18px', borderRadius: 8 }}>OBEH-2WX9</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
