import Image from 'next/image'
import Link from 'next/link'
import PageShell from '../../components/PageShell'

export default function HelenaPage() {
  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 30px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Autorka a nakladatelka</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(50px,8vw,92px)', color: '#26302f', margin: 0, lineHeight: 1 }}>O mně</h1>
          <Image src="/signature.png" alt="Helena Dostálová" height={56} width={180} style={{ height: 56, width: 'auto', display: 'inline-block', marginTop: 4 }} />
        </section>
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '30px 32px 100px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'flex-start' }}>
            <div style={{ flex: '0 0 auto', width: 300, maxWidth: '100%', margin: '0 auto' }}>
              <div style={{ background: '#fff', padding: 16, borderRadius: 18, boxShadow: '0 26px 60px rgba(20,40,45,.12)', border: '1px solid rgba(11,154,165,.08)', transform: 'rotate(-2deg)' }}>
                <div style={{ aspectRatio: '4/5', borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
                  <Image src="/helena.jpg" alt="Helena Dostálová" fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            </div>
            <div style={{ flex: '1 1 420px' }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(30px,4vw,44px)', color: '#077680', margin: '0 0 26px', lineHeight: 1.15 }}>Příběh autorky a nakladatelky</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontSize: 17.5, lineHeight: 1.85, color: '#4f5559', maxWidth: 640 }}>
                <p style={{ margin: 0 }}>Vítejte v mém světě — ve světě příběhů, fantazie a lásky ke slovu. Nakladatelství List vzniklo z hluboké vnitřní potřeby přivádět na svět knihy, které potěší duši, inspirují mysl a zavedou čtenáře na místa, o kterých doposud jen snili. Jsem Helena a psaní pro mě nikdy nebylo jen povoláním — je to má životní cesta.</p>
                <p style={{ margin: 0 }}>Každá kniha, kterou připravujeme, prochází mýma rukama. V každém z titulů hledám kousek magie. A ačkoliv bojuji — s gramatikou, technickými zádrhely i běžnými obtížemi — to nadšení z oživení postav mi dodává neuvěřitelnou sílu a chuť do tvorby. Vím totiž, že v psaní nejde primárně o bezchybný pravopis, ale o sílu emocí a krásu příběhu samotného.</p>
                <p style={{ margin: 0 }}>Největší poctou pro mě je, když se mé myšlenky protnou s těmi vašimi. Když v mých řádcích naleznete inspiraci a z knih Nakladatelství List ucítíte teplo osobního přístupu. Tvořím pro vás — pro ty, kteří věříte, že knihy mohou léčit a rozjasňovat všední dny.</p>
              </div>
              <div style={{ marginTop: 34, padding: '28px 32px', background: 'rgba(11,154,165,.06)', borderLeft: '3px solid #0b9aa5', borderRadius: '0 18px 18px 0' }}>
                <p style={{ margin: 0, fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 23, lineHeight: 1.5, color: '#3a4145' }}>„Díky knihám si často uvědomíme, v jakém příběhu se zrovna nacházíme — a v jaký příběh bychom chtěli uvěřit."</p>
              </div>
              <div style={{ marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link href="/centrum" style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                  Centrum Mezi nebem a zemí
                </Link>
                <Link href="/audio" style={{ background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '13px 26px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                  Poslechnout pohádky
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
