import Image from 'next/image'
import PageShell from '../../components/PageShell'
import { blogPosts } from '../data'

export default function BlogPage() {
  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 900, margin: '0 auto', padding: '80px 32px 20px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.26em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 16 }}>Novinky · Setkání · Úryvky</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(44px,6vw,76px)', color: '#26302f', margin: 0 }}>Blog</h1>
        </section>
        <section style={{ maxWidth: 1100, margin: '0 auto', padding: '50px 32px 100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 28 }}>
            {blogPosts.map(post => (
              <div key={post.id} style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'all .25s', boxShadow: '0 10px 30px rgba(20,40,45,.05)' }}>
                <div style={{ aspectRatio: '16/10', position: 'relative', overflow: 'hidden', background: '#ece4d6' }}>
                  <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} sizes="(max-width:600px) 100vw, 400px" />
                  <span style={{ position: 'absolute', top: 14, left: 14, background: '#0b9aa5', color: '#fff', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: 999, zIndex: 2 }}>{post.category}</span>
                </div>
                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#077680', fontWeight: 600 }}>{post.date}</div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 25, fontWeight: 600, color: '#26302f', lineHeight: 1.2, margin: 0 }}>{post.title}</h3>
                  <p style={{ fontSize: 14.5, color: '#6b7176', lineHeight: 1.6, margin: 0, flex: 1 }}>{post.excerpt}</p>
                  <div style={{ marginTop: 6, fontSize: 13, fontWeight: 700, letterSpacing: '.04em', color: '#077680' }}>Číst dále →</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  )
}
