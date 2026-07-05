import Image from 'next/image'
import Link from 'next/link'
import PageShell from '../../components/PageShell'

export default function NakladatelstviPage() {
  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 10px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Vydáváme příběhy s duší</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(40px,5.5vw,68px)', color: '#26302f', margin: 0 }}>Nakladatelství List</h1>
        </section>
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '50px 32px 100px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 60 }}>
          <div style={{ flex: '1 1 380px' }}>
            <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 14 }}>Příběh nakladatelství</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(30px,4vw,46px)', color: '#26302f', margin: '0 0 24px' }}>Jak vznikl List</h2>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: '#5b6166', maxWidth: 520 }}>V dobách mého dětství mi bylo sděleno, že nedokážu psát. Psala jsem — a vlastně stále píšu, když mě nehlídá počítač — zrcadlově. Svět příběhů jsem ale navzdory nezvládnutí češtiny milovala, a tak jsem si ho ve své fantazii zavřela do sebe, aby mi úplně nezmizel.</p>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: '#5b6166', maxWidth: 520, marginTop: 18 }}>Slova se uvnitř mé představivosti neustále drala ven v podobě obrazů, které tvořily příběhy tak silné, že je vůbec nešlo zastavit. A já najednou nemohla jinak a začala tvořit. Tak vzniklo Nakladatelství List — abych mohla své příběhy sdílet s vámi.</p>
            <div style={{ marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/knihy" style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                Naše knihy
              </Link>
              <Link href="/kontakt" style={{ background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '13px 26px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                Kontakt a podpora
              </Link>
            </div>
          </div>
          <div style={{ flex: '1 1 340px' }}>
            <div style={{ borderRadius: 18, overflow: 'hidden', background: '#fff', aspectRatio: '5/4', boxShadow: '0 22px 50px rgba(20,40,45,.1)', border: '1px solid rgba(11,154,165,.08)', position: 'relative' }}>
              <Image src="/logo-list.jpg" alt="Logo Nakladatelství List" fill style={{ objectFit: 'cover' }} />
            </div>
            <p style={{ textAlign: 'center', fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 19, color: '#6b7176', maxWidth: 420, margin: '22px auto 0', lineHeight: 1.5 }}>„Člověk si díky knihám může ověřit, v jakém příběhu se nachází a v jaký příběh věří."</p>
          </div>
        </section>
      </main>
    </PageShell>
  )
}
