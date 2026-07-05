'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '../app/CartContext'
import { books, blogPosts } from '../app/data'

const LeafSVG = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.2"/>
    <path d="M12 6.5V20" stroke="#0b9aa5" strokeWidth="1.2"/>
  </svg>
)

const cards = [
  { title: 'Knihy', desc: 'Magické příběhy pro děti i dospělé', href: '/knihy', icon: '📚' },
  { title: 'E-shop', desc: 'Knihy, balíčky a audio do košíku', href: '/eshop', icon: '🛒' },
  { title: 'Kino a audio', desc: 'Pohádky na výdech a Večerníček', href: '/audio', icon: '▶' },
  { title: 'Akce a besedy', desc: 'Setkání s autorkou naživo', href: '/akce', icon: '📅' },
  { title: 'Knihooběh', desc: 'Kniha za knihu, obálka zdarma', href: '/obeh', icon: '🔄' },
  { title: 'O Heleně', desc: 'Příběh autorky a nakladatelky', href: '/helena', icon: '🌿' },
]

function getCountdown(now: number, end: number) {
  const diff = Math.max(0, end - now)
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function HomeContent() {
  const { addToCart } = useCart()
  const [subscribed, setSubscribed] = useState(false)
  const [email, setEmail] = useState('')
  const [now, setNow] = useState(Date.now())

  const d = new Date()
  let windowEnd = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 20, 0, 0).getTime()
  if (d.getTime() >= windowEnd) windowEnd = d.getTime() + 2 * 3600000 + 47 * 60000

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const countdown = getCountdown(now, windowEnd)

  return (
    <main>
      {/* Hero */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '72px 32px 40px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 56 }}>
          <div style={{ flex: '1 1 420px' }}>
            <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 18 }}>
              Autorka · vypravěčka · nakladatelka
            </div>
            <Image src="/signature.png" alt="Helena" height={96} width={280} style={{ height: 96, width: 'auto', display: 'block', margin: '0 0 4px -4px' }} />
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontWeight: 500, fontSize: 34, color: '#26302f', lineHeight: 1, margin: '4px 0 0 4px', letterSpacing: '.01em' }}>
              Dostálová
            </div>
            <p style={{ fontFamily: "'Mulish',sans-serif", fontSize: 19, lineHeight: 1.7, color: '#5b6166', maxWidth: 460, margin: '26px 0 34px' }}>
              Magické a inspirativní příběhy, které prosvětlí vaše dny. Vítejte ve světě fantazie, slov a lásky ke knize.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <Link href="/knihy" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, letterSpacing: '.02em', padding: '15px 30px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
                Prozkoumat knihy
              </Link>
              <Link href="/audio" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
                Poslechnout pohádky
              </Link>
            </div>
          </div>
          <div style={{ flex: '1 1 360px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: 'min(100%,420px)', animation: 'floaty 7s ease-in-out infinite' }}>
              <div style={{ position: 'absolute', top: -22, right: -10, zIndex: 2 }}>
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1" opacity=".5"/>
                  <path d="M12 6.5V20" stroke="#0b9aa5" strokeWidth="1" opacity=".5"/>
                </svg>
              </div>
              <div style={{ background: '#fff', padding: 18, borderRadius: 18, boxShadow: '0 30px 70px rgba(20,40,45,.14)', border: '1px solid rgba(11,154,165,.08)' }}>
                <div style={{ borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10 }}>
                  <Image src="/hero-book.png" alt="Otevřená kniha s fotkou Heleny" width={380} height={380} style={{ display: 'block', width: '100%', height: 'auto' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rozcestník */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '34px 32px 30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 18 }}>
          {cards.map(c => (
            <Link key={c.href} href={c.href} style={{ textAlign: 'left', background: '#fff', border: '1px solid rgba(11,154,165,.1)', cursor: 'pointer', borderRadius: 18, padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 8, transition: 'all .25s', boxShadow: '0 10px 30px rgba(20,40,45,.05)', textDecoration: 'none' }}>
              <span style={{ color: '#0b9aa5', fontSize: 24 }}>{c.icon}</span>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 25, fontWeight: 600, color: '#26302f' }}>{c.title}</div>
              <div style={{ fontSize: 14, color: '#6b7176', lineHeight: 1.5 }}>{c.desc}</div>
              <div style={{ marginTop: 2, fontSize: 13, fontWeight: 700, letterSpacing: '.05em', color: '#077680' }}>Otevřít →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Večerníček highlight */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '30px 32px 20px' }}>
        <div style={{ background: 'linear-gradient(135deg,#0b9aa5,#077680)', borderRadius: 26, padding: 44, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 36, boxShadow: '0 22px 50px rgba(11,154,165,.22)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -30, bottom: -40, opacity: .16 }}>
            <svg width="220" height="220" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#fff" strokeWidth="1"/>
              <path d="M12 6.5V20" stroke="#fff" strokeWidth="1"/>
            </svg>
          </div>
          <div style={{ flex: '1 1 360px', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.18)', color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', padding: '6px 14px', borderRadius: 999, marginBottom: 16 }}>● Právě teď zdarma</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(30px,4vw,46px)', color: '#fff', margin: '0 0 10px' }}>Večerníček měsíce</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: 'rgba(255,255,255,.92)', maxWidth: 460, margin: '0 0 22px' }}>Každý měsíc jedna nová pohádka — dnes ji můžete poslouchat zdarma. Po skončení okna se uzamkne a zůstane k zakoupení.</p>
            <Link href="/audio" style={{ background: '#fff', color: '#077680', border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: 15, padding: '14px 28px', borderRadius: 999, transition: 'all .2s', textDecoration: 'none', display: 'inline-block' }}>
              Poslouchat teď →
            </Link>
          </div>
          <div style={{ flex: '0 0 auto', position: 'relative', zIndex: 1, background: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.25)', borderRadius: 18, padding: '24px 30px', textAlign: 'center', minWidth: 230 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,.85)', marginBottom: 10 }}>Zdarma končí za</div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 46, color: '#fff', lineHeight: 1 }}>{countdown}</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,.8)', marginTop: 10 }}>do 20:00 hod.</div>
          </div>
        </div>
      </section>

      {/* Knihy ukázka */}
      <section style={{ background: '#fff', borderTop: '1px solid rgba(11,154,165,.08)', borderBottom: '1px solid rgba(11,154,165,.08)', marginTop: 40 }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '80px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 54 }}>
            <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 14 }}>Tvorba</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(38px,5vw,60px)', color: '#26302f', margin: 0 }}>Moje knihy</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 18 }}>
              <span style={{ height: 1, width: 48, background: 'rgba(11,154,165,.4)' }}></span>
              <LeafSVG size={15} />
              <span style={{ height: 1, width: 48, background: 'rgba(11,154,165,.4)' }}></span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 40, maxWidth: 900, margin: '0 auto' }}>
            {books.map(b => (
              <div key={b.id} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
                <Link href={`/knihy/${b.id}`} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: '100%', maxWidth: 230, textDecoration: 'none', display: 'block' }}>
                  <div style={{ width: '100%', aspectRatio: '3/4', borderRadius: 6, overflow: 'hidden', position: 'relative', boxShadow: '0 18px 40px rgba(20,40,45,.18)', transition: 'transform .3s' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#fdf6e9,#ece4d6)' }}></div>
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 11, background: '#0b9aa5', zIndex: 4 }}></div>
                    {b.cover && <Image src={b.cover} alt={b.title} fill style={{ objectFit: 'cover', zIndex: 3 }} />}
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 26, textAlign: 'center', zIndex: 5 }}>
                      {!b.cover && <>
                        <LeafSVG size={22} />
                        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 25, fontWeight: 600, color: '#2b2b2b', lineHeight: 1.15 }}>{b.title}</div>
                        <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: '#a99e88' }}>Nakladatelství List</div>
                      </>}
                    </div>
                  </div>
                </Link>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#26302f' }}>{b.title}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 17, fontWeight: 700, color: '#077680' }}>{b.price} Kč</span>
                  <button
                    onClick={() => addToCart({ id: b.id, title: b.title, tag: `Kniha · ${b.custody} vazba`, price: b.price })}
                    style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 13, padding: '9px 16px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'all .2s' }}
                  >
                    + Do košíku
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 54 }}>
            <Link href="/knjhy" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 30px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
              Všechny knihy a e-shop
            </Link>
          </div>
        </div>
      </section>

      {/* O Heleně */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '90px 32px', display: 'flex', flexWrap: 'wrap-reverse' as any, alignItems: 'center', gap: 60 }}>
        <div style={{ flex: '1 1 320px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ background: '#fff', padding: 16, borderRadius: 18, boxShadow: '0 26px 60px rgba(20,40,45,.12)', border: '1px solid rgba(11,154,165,.08)', maxWidth: 330, transform: 'rotate(-2deg)' }}>
            <div style={{ aspectRatio: '4/5', borderRadius: 12, background: 'linear-gradient(150deg,#fdf6e9,#ece4d6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', padding: 20, overflow: 'hidden' }}>
              <Image src="/helena.jpg" alt="Helena Dostálová" fill style={{ objectFit: 'cover' }} sizes="300px" />
            </div>
          </div>
        </div>
        <div style={{ flex: '1 1 380px' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 14 }}>O mně</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(34px,4.4vw,52px)', color: '#26302f', margin: '0 0 24px' }}>Příběh za příběhy</h2>
          <p style={{ fontSize: 17, lineHeight: 1.8, color: '#5b6166', maxWidth: 520 }}>Psaní a tvorba knih jsou mým celoživotním posláním. Ačkoliv bojuji s gramatikou, vím, že nejde o bezchybný pravopis, ale o sílu emocí a krásu příběhu. Tvořím pro vás — pro ty, kteří věříte, že knihy mohou léčit a rozjasňovat všední dny.</p>
          <div style={{ marginTop: 30 }}>
            <Link href="/helena" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
              Více o mně
            </Link>
          </div>
        </div>
      </section>

      {/* Centrum blok */}
      <section style={{ background: '#fff', borderTop: '1px solid rgba(11,154,165,.08)', borderBottom: '1px solid rgba(11,154,165,.08)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '90px 32px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 60 }}>
          <div style={{ flex: '1 1 380px' }}>
            <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 14 }}>Prostor</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(34px,4.4vw,52px)', color: '#26302f', margin: '0 0 8px' }}>Centrum</h2>
            <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 14, fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: '#9a8f7a', marginBottom: 22 }}>Mezi nebem a zemí</div>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: '#5b6166', maxWidth: 520 }}>Prostor na Moskevské 42. Z ruiny jsme s rodinou vytvořili místo plné života — dnes slouží umění, setkáním, besedám a tvořivosti.</p>
            <div style={{ marginTop: 30, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/centrum" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
                O prostoru
              </Link>
              <Link href="/akce" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '13px 26px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
                Akce a besedy
              </Link>
            </div>
          </div>
          <div style={{ flex: '1 1 340px' }}>
            <div style={{ borderRadius: 18, overflow: 'hidden', aspectRatio: '5/4', boxShadow: '0 22px 50px rgba(20,40,45,.1)', border: '1px solid rgba(11,154,165,.08)', position: 'relative' }}>
              <Image src="/centrum4.jpg" alt="Centrum Mezi nebem a zemí" fill style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Blog náhled */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '90px 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 14 }}>Aktuálně</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(38px,5vw,60px)', color: '#26302f', margin: 0 }}>Blog</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 28 }}>
          {blogPosts.slice(0, 3).map(post => (
            <div key={post.id} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'all .25s', boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
              <div style={{ aspectRatio: '16/10', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ece4d6' }}>
                <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} sizes="(max-width:600px) 100vw, 400px" />
                <span style={{ position: 'absolute', top: 14, left: 14, background: '#0b9aa5', color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: 999, zIndex: 2 }}>{post.category}</span>
              </div>
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 13, color: '#077680', fontWeight: 600 }}>{post.date}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 25, fontWeight: 600, color: '#26302f', lineHeight: 1.2, margin: 0 }}>{post.title}</h3>
                <p style={{ fontSize: 14.5, color: '#6b7176', lineHeight: 1.6, margin: 0 }}>{post.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 50 }}>
          <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 30px', borderRadius: 999, transition: 'all .25s', textDecoration: 'none' }}>
            Zobrazit více
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '10px 32px 90px' }}>
        <div style={{ background: 'linear-gradient(135deg,rgba(11,154,165,.09),rgba(11,154,165,.04))', border: '1px solid rgba(11,154,165,.18)', borderRadius: 26, padding: '54px 40px', textAlign: 'center' }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 14 }}>
            <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.2"/>
            <path d="M12 6.5V20" stroke="#0b9aa5" strokeWidth="1.2"/>
          </svg>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(30px,4vw,46px)', color: '#26302f', margin: '0 0 12px' }}>Zůstaňme ve spojení</h2>
          <p style={{ fontSize: 16, color: '#5b6166', maxWidth: 520, margin: '0 auto 28px', lineHeight: 1.65 }}>
            I přesto chcete dostat info o akcích či novinkách? Vyplňte nám svůj e-mail — upozorníme vás na novou měsíční pohádku, knihy i besedy.
          </p>
          {subscribed ? (
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 22, color: '#077680' }}>Děkuji — brzy se ozvu. ♥</div>
          ) : (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', maxWidth: 520, margin: '0 auto' }}>
                <input
                  type="email"
                  placeholder="Váš e-mail"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{ flex: '1 1 260px', background: '#fff', border: '1px solid rgba(11,154,165,.25)', borderRadius: 999, padding: '15px 24px', fontSize: 15, color: '#33393b', outline: 'none' }}
                />
                <button
                  onClick={() => { if (email) setSubscribed(true) }}
                  style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '15px 32px', borderRadius: 999, transition: 'all .25s' }}
                >
                  Přihlásit se
                </button>
              </div>
              <div style={{ fontSize: 12.5, color: '#9aa0a4', marginTop: 14 }}>Odhlásit se můžete kdykoliv jedním kliknutím. Vaše údaje zpracováváme v souladu s GDPR.</div>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
