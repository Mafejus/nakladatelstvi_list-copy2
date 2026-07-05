import Link from 'next/link'
import Image from 'next/image'

const footerShop = [
  { label: 'E-shop', href: '/eshop' },
  { label: 'Košík', href: '/kosik' },
  { label: 'Knihooběh', href: '/obeh' },
  { label: 'Kino a audio', href: '/audio' },
]
const footerDiscover = [
  { label: 'Knihy', href: '/knihy' },
  { label: 'Blog', href: '/blog' },
  { label: 'Akce a besedy', href: '/akce' },
  { label: 'Centrum', href: '/centrum' },
]
const footerMore = [
  { label: 'O mně', href: '/helena' },
  { label: 'Nakladatelství List', href: '/nakladatelstvi' },
  { label: 'Kontakt', href: '/kontakt' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#fff', borderTop: '1px solid rgba(11,154,165,.12)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '54px 32px 30px', display: 'flex', flexWrap: 'wrap', gap: 40, justifyContent: 'space-between' }}>
        <div style={{ maxWidth: 300 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.3"/>
              <path d="M12 6.5V20" stroke="#0b9aa5" strokeWidth="1.3"/>
            </svg>
            <Image src="/signature.png" alt="Helena" height={22} width={80} style={{ height: 22, width: 'auto', display: 'block' }} />
          </div>
          <p style={{ fontSize: 14, color: '#7c8388', lineHeight: 1.6, margin: '0 0 16px' }}>
            Magické a inspirativní příběhy od autorky Heleny Dostálové. Nakladatelství List.
          </p>
          <div style={{ display: 'flex', gap: 12, color: '#9aa0a4' }}>
            <a href="https://www.facebook.com/profile.php?id=61566394591206" target="_blank" rel="noopener" style={{ color: 'inherit', display: 'flex' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 9h2.5V6H14c-2 0-3.5 1.5-3.5 3.5V11H8v3h2.5v6h3v-6H16l.5-3h-3V9.6c0-.4.3-.6.5-.6Z"/>
              </svg>
            </a>
            <a href="https://www.youtube.com/@elvinavypravipohadkupribeh3946" target="_blank" rel="noopener" style={{ color: 'inherit', display: 'flex' }}>
              <svg width="22" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 7.5s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C16.9 4 12 4 12 4s-4.9 0-7.9.2c-.4.1-1.4.1-2.2 1C1.2 5.9 1 7.5 1 7.5S.8 9.4.8 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.1 7.7.2 7.7.2s4.9 0 7.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8ZM9.7 14.7V8.8l5.2 3-5.2 2.9Z"/>
              </svg>
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px 50px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#a99e88', marginBottom: 2 }}>Obchod</div>
            {footerShop.map(item => (
              <Link key={item.href} href={item.href} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Mulish',sans-serif", fontSize: 14.5, color: '#6b7176', padding: 0, textAlign: 'left', textDecoration: 'none' }}>
                {item.label}
              </Link>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#a99e88', marginBottom: 2 }}>Objevujte</div>
            {footerDiscover.map(item => (
              <Link key={item.href} href={item.href} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Mulish',sans-serif", fontSize: 14.5, color: '#6b7176', padding: 0, textAlign: 'left', textDecoration: 'none' }}>
                {item.label}
              </Link>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#a99e88', marginBottom: 2 }}>Více</div>
            {footerMore.map(item => (
              <Link key={item.href} href={item.href} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Mulish',sans-serif", fontSize: 14.5, color: '#6b7176', padding: 0, textAlign: 'left', textDecoration: 'none' }}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px 36px' }}>
        <div style={{ height: 1, background: 'rgba(11,154,165,.1)', marginBottom: 20 }}></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: '#9aa0a4' }}>
          <span>© 2026 Nakladatelství List · Helena Dostálová. Ilustrátorka loga Jana Fuková.</span>
          <span>Platby Comgate · doprava Zásilkovna · Vyrobeno <a href="https://nextsocials.cz/" target="_blank" rel="noopener" style={{ color: '#077680', textDecoration: 'none' }}>Next Socials.cz</a></span>
        </div>
      </div>
    </footer>
  )
}
