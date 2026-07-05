'use client'
import { useState } from 'react'
import PageShell from '../../components/PageShell'

export default function KontaktPage() {
  const [sent, setSent] = useState(false)

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Zákaznická podpora · sociální sítě</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>Kontakt</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 520, margin: '18px auto 0', lineHeight: 1.65 }}>S objednávkou, knihooběhem i čímkoliv dalším — ozvěte se, ráda pomohu.</p>
        </section>

        <section style={{ maxWidth: 1040, margin: '0 auto', padding: '50px 32px 30px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40 }}>
            <div style={{ flex: '1 1 280px' }}>
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 34, boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
                <div style={{ marginBottom: 22 }}>
                  <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 5 }}>E-mail</div>
                  <div style={{ fontSize: 16, color: '#3a4145' }}>dostalova72@seznam.cz</div>
                </div>
                <div style={{ marginBottom: 22 }}>
                  <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 5 }}>Telefon</div>
                  <div style={{ fontSize: 16, color: '#3a4145' }}>+420 777 666 091</div>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 5 }}>Adresa centra</div>
                  <div style={{ fontSize: 16, color: '#3a4145', lineHeight: 1.5 }}>Moskevská 42, Praha 10<br />Vršovické náměstí</div>
                </div>
                <div style={{ display: 'flex', gap: 14, color: '#7c8388', borderTop: '1px solid rgba(11,154,165,.12)', paddingTop: 22 }}>
                  <a href="https://www.facebook.com/profile.php?id=61566394591206" target="_blank" rel="noopener" style={{ color: '#077680', display: 'flex' }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h2.5V6H14c-2 0-3.5 1.5-3.5 3.5V11H8v3h2.5v6h3v-6H16l.5-3h-3V9.6c0-.4.3-.6.5-.6Z"/></svg>
                  </a>
                  <a href="https://www.youtube.com/@elvinavypravipohadkupribeh3946" target="_blank" rel="noopener" style={{ color: '#ff0000', display: 'flex' }}>
                    <svg width="34" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C16.9 4 12 4 12 4s-4.9 0-7.9.2c-.4.1-1.4.1-2.2 1C1.2 5.9 1 7.5 1 7.5S.8 9.4.8 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.1 7.7.2 7.7.2s4.9 0 7.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8ZM9.7 14.7V8.8l5.2 3-5.2 2.9Z"/></svg>
                  </a>
                  <a href="https://herohero.co/hopefulppznjuogwdfnc" target="_blank" rel="noopener" style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,#0b9aa5,#077680)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, textDecoration: 'none', fontSize: 17 }}>h</a>
                </div>
              </div>
            </div>

            <div style={{ flex: '1 1 360px' }}>
              <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 34, boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
                <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 28, color: '#26302f', margin: '0 0 22px' }}>Napište mi</h2>
                {sent ? (
                  <div style={{ padding: '30px 0', textAlign: 'center' }}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 12 }}>
                      <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.3"/>
                    </svg>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 22, color: '#077680' }}>Děkuji za zprávu — brzy se ozvu.</div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <input type="text" placeholder="Jméno" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }} />
                    <input type="email" placeholder="E-mail" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none' }} />
                    <textarea placeholder="Vaše zpráva" rows={4} style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '14px 18px', fontSize: 15, outline: 'none', resize: 'vertical', fontFamily: "'Mulish',sans-serif" }} />
                    <button onClick={() => setSent(true)} style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '15px 28px', borderRadius: 999, alignSelf: 'flex-start' }}>
                      Odeslat zprávu
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1040, margin: '0 auto', padding: '20px 32px 100px' }}>
          <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '21/8', background: 'linear-gradient(135deg,#eef3f2,#e3ece9)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, border: '1px solid rgba(11,154,165,.1)' }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0b9aa5" strokeWidth="1.4">
              <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z"/>
              <circle cx="12" cy="10" r="2.5"/>
            </svg>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 18, color: '#7c8388' }}>Mapa — Moskevská 42, Praha 10</span>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
