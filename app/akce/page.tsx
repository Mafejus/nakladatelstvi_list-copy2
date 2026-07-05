import PageShell from '../../components/PageShell'
import { events } from '../data'

export default function AkcePage() {
  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Setkání s autorkou</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>Akce a besedy</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 560, margin: '20px auto 0', lineHeight: 1.7 }}>Kalendář nadcházejících setkání, čtení a besed — většinou v Centru Mezi nebem a zemí na Moskevské 42.</p>
        </section>
        <section style={{ maxWidth: 920, margin: '0 auto', padding: '50px 32px 100px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {events.map((e, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: '24px 28px', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
              <div style={{ flex: '0 0 auto', width: 84, textAlign: 'center', background: 'rgba(11,154,165,.07)', borderRadius: 14, padding: '14px 6px' }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 34, fontWeight: 700, color: '#077680', lineHeight: 1 }}>{e.day}</div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#8a8f94', marginTop: 3 }}>{e.mon}</div>
              </div>
              <div style={{ flex: '1 1 260px' }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 5 }}>{e.tag}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, fontWeight: 600, color: '#26302f', margin: '0 0 6px' }}>{e.title}</h3>
                <div style={{ fontSize: 14, color: '#8a8f94', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>
                  {e.place} · {e.time}
                </div>
                <p style={{ fontSize: 14.5, color: '#6b7176', lineHeight: 1.6, margin: 0, maxWidth: 520 }}>{e.desc}</p>
              </div>
              <button style={{ background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 14, padding: '11px 22px', borderRadius: 999, flexShrink: 0 }}>
                Mám zájem
              </button>
            </div>
          ))}
        </section>
      </main>
    </PageShell>
  )
}
