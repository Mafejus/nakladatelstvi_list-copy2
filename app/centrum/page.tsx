import Image from 'next/image'
import Link from 'next/link'
import PageShell from '../../components/PageShell'

export default function CentrumPage() {
  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Moskevská 42, Praha 10</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0, lineHeight: 1.02 }}>Mezi nebem a zemí</h1>
          <p style={{ fontSize: 17, color: '#6b7176', maxWidth: 560, margin: '20px auto 0', lineHeight: 1.7 }}>Kreativní prostor, který jsme s rodinou z ruiny proměnili v místo plné života, umění a setkávání.</p>
        </section>

        <section style={{ maxWidth: 1020, margin: '0 auto', padding: '56px 32px 100px', display: 'flex', flexDirection: 'column', gap: 64 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '5/4', boxShadow: '0 20px 46px rgba(20,40,45,.1)', border: '1px solid rgba(11,154,165,.08)', position: 'relative' }}>
                <Image src="/centrum1.jpg" alt="Centrum Mezi nebem a zemí" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
            <div style={{ flex: '1 1 340px' }}>
              <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 10 }}>01 — Místo</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 32, color: '#26302f', margin: '0 0 16px' }}>Úvod a atmosféra</h2>
              <p style={{ fontSize: 16.5, lineHeight: 1.8, color: '#5b6166', margin: 0 }}>Prostor MEZI NEBEM A ZEMÍ — tak ho nazývali lidé, kteří zde trávili čas. Rozhodla jsem se ho opět otevřít a ráda se připojím třeba k filozofickým debatám, které se zde dějí u zákusků a kávy celé hodiny. Název je poetický — a v tom duchu byla i minulost místa. Ve dvacátých letech minulého století se zde opravovaly housle.</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap-reverse' as any, gap: 48, alignItems: 'center' }}>
            <div style={{ flex: '1 1 340px' }}>
              <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 10 }}>02 — Historie</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 32, color: '#26302f', margin: '0 0 16px' }}>Úpadek prostoru</h2>
              <p style={{ fontSize: 16.5, lineHeight: 1.8, color: '#5b6166', margin: 0 }}>V době, kdy jsme prostor kupovali, byl úplně zdevastovaný. Ruina bez kusů střechy, propálené podlahy. Rok jsem tu sem tam v zimě spala v čepici a bundě. Topení na tuhá paliva bylo jen na chodbě a karma při každém zážehu vydávala zvuk, který k bezpečí a poetice nepatřil.</p>
            </div>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '5/4', boxShadow: '0 20px 46px rgba(20,40,45,.1)', border: '1px solid rgba(11,154,165,.08)', position: 'relative' }}>
                <Image src="/centrum2.jpg" alt="Centrum před rekonstrukcí" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '5/4', boxShadow: '0 20px 46px rgba(20,40,45,.1)', border: '1px solid rgba(11,154,165,.08)', position: 'relative' }}>
                <Image src="/centrum3.jpg" alt="Centrum po rekonstrukci" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
            <div style={{ flex: '1 1 340px' }}>
              <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 10 }}>03 — Rodina</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 32, color: '#26302f', margin: '0 0 16px' }}>Proměna a role rodiny</h2>
              <p style={{ fontSize: 16.5, lineHeight: 1.8, color: '#5b6166', margin: 0 }}>Když nepomyslím na tu dřinu, bylo to vlastně romantické. Squatting v soukromém vlastnictví, kousek od Vršovického náměstí, deset minut na Václavák, mé milované náměstí Míru a Grébovka na dohled. Všechna ta místa nás inspirovala — a tak se za pár let z úplné ruiny, za pomoci celé mé rodiny, opět skvěl prostor MEZI NEBEM A ZEMÍ.</p>
            </div>
          </div>

          <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 24, padding: '48px 40px', textAlign: 'center', boxShadow: '0 16px 44px rgba(20,40,45,.06)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 14 }}>
              <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.2"/>
              <path d="M12 6.5V20" stroke="#0b9aa5" strokeWidth="1.2"/>
            </svg>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(28px,4vw,42px)', color: '#26302f', margin: '0 0 18px' }}>Návrat k poetice života</h2>
            <p style={{ fontSize: 17, lineHeight: 1.85, color: '#5b6166', maxWidth: 720, margin: '0 auto' }}>Najednou se z prostoru věčné špíny a prachu vyloupl prach hvězdný. Ateliér ožil — malovalo se, psalo, fotilo, pořádaly se přednášky a mezi tím se v kamnech na dřevo pekla pečínka a vařila polévka. Z ruiny se stalo dokonalé soukromé místo na krásu. Ten prostor je dnes opět otevřený — pro odvážné nápady a život.</p>
            <div style={{ marginTop: 26 }}>
              <Link href="/akce" style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                Nadcházející akce a besedy
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
