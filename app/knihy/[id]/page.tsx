'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageShell from '../../../components/PageShell'
import { useCart } from '../../CartContext'
import { books } from '../../data'

const tabs = ['Popis', 'Úryvek', 'O autorce', 'Recenze']

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const { addToCart } = useCart()
  const book = books.find(b => b.id === params.id)
  const [activeTab, setActiveTab] = useState(0)

  if (!book) return notFound()

  return (
    <PageShell>
      <main>
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '46px 32px 30px' }}>
          <Link href="/knihy" style={{ background: '#fff', border: '1px solid rgba(11,154,165,.2)', cursor: 'pointer', color: '#077680', fontWeight: 700, fontSize: 14, padding: '9px 18px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            ← Zpět na knihy
          </Link>
        </section>

        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '0 32px 50px', display: 'flex', flexWrap: 'wrap', gap: 54 }}>
          <div style={{ flex: '0 0 auto', width: 300, maxWidth: '100%', margin: '0 auto' }}>
            <div style={{ width: '100%', aspectRatio: '3/4', borderRadius: 6, overflow: 'hidden', position: 'relative', boxShadow: '0 26px 56px rgba(20,40,45,.2)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#fdf6e9,#ece4d6)' }}></div>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 13, background: '#0b9aa5', zIndex: 4 }}></div>
              {book.cover && <Image src={book.cover} alt={book.title} fill style={{ objectFit: 'cover', zIndex: 3 }} />}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 30, textAlign: 'center', zIndex: 5 }}>
                {!book.cover && <>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.5 6.5 6.5 13.5 12 22C17.5 13.5 16.5 6.5 12 2Z" stroke="#0b9aa5" strokeWidth="1.2"/></svg>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 600, color: '#2b2b2b', lineHeight: 1.15 }}>{book.title}</div>
                  <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: '#a99e88' }}>Nakladatelství List</div>
                </>}
              </div>
            </div>
          </div>

          <div style={{ flex: '1 1 360px' }}>
            <div style={{ fontFamily: "'Mulish',sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#0b9aa5', marginBottom: 10 }}>{book.genre}</div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 'clamp(38px,5vw,58px)', color: '#26302f', margin: '0 0 8px', lineHeight: 1.05 }}>{book.title}</h1>
            <div style={{ fontSize: 15, color: '#8a8f94', marginBottom: 24 }}>{book.author} · ilustrace {book.illustrator} · {book.custody} vazba</div>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: '#5b6166', maxWidth: 560, margin: '0 0 28px' }}>{book.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 26 }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, fontWeight: 600, color: '#077680' }}>{book.price} Kč</div>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#5b9d6b', background: 'rgba(91,157,107,.12)', padding: '6px 14px', borderRadius: 999 }}>Skladem · doprava Zásilkovna</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <button
                onClick={() => addToCart({ id: book.id, title: book.title, tag: `Kniha · ${book.custody} vazba`, price: book.price })}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '15px 32px', borderRadius: 999, transition: 'all .25s' }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>
                Do košíku
              </button>
              <a href={book.buyLink} target="_blank" rel="noopener" style={{ background: 'transparent', color: '#077680', border: '1.5px solid #0b9aa5', cursor: 'pointer', fontWeight: 700, fontSize: 15, padding: '14px 28px', borderRadius: 999, textDecoration: 'none', display: 'inline-block' }}>
                Koupit ihned
              </a>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '20px 32px 90px' }}>
          <div style={{ height: 1, background: 'rgba(11,154,165,.14)', marginBottom: 40 }}></div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 34, color: '#077680', margin: '0 0 26px' }}>Více o knize</h2>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 34 }}>
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                style={{ cursor: 'pointer', border: '1px solid rgba(11,154,165,.25)', fontFamily: "'Mulish',sans-serif", fontWeight: 700, fontSize: 14.5, padding: '11px 24px', borderRadius: 999, transition: 'all .25s', background: activeTab === i ? '#0b9aa5' : 'transparent', color: activeTab === i ? '#fff' : '#077680' }}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 0 && (
            <div style={{ maxWidth: 760 }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: '#26302f', margin: '0 0 16px' }}>Popis knihy</h3>
              <p style={{ fontSize: 17, lineHeight: 1.85, color: '#4f5559', margin: 0 }}>{book.longDescription}</p>
            </div>
          )}

          {activeTab === 1 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
              <div style={{ flex: '1 1 380px' }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: '#26302f', margin: '0 0 16px' }}>Úryvek</h3>
                <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 19, lineHeight: 1.7, color: '#4f5559', fontStyle: 'italic', margin: 0, maxWidth: 560 }}>{book.excerpt}</p>
              </div>
              <div style={{ flex: '1 1 320px' }}>
                <h4 style={{ fontFamily: "'Mulish',sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#0b9aa5', margin: '0 0 14px' }}>Video úryvek</h4>
                <div style={{ aspectRatio: '16/10', borderRadius: 18, background: 'linear-gradient(150deg,#fdf6e9,#e6ddcd)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, border: '1px solid rgba(11,154,165,.1)' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#0b9aa5', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(11,154,165,.32)' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 17, color: '#8a8170' }}>Video úryvek knihy</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div style={{ maxWidth: 760 }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: '#26302f', margin: '0 0 6px' }}>O autorce</h3>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#077680', marginBottom: 16 }}>{book.author}</div>
              <p style={{ fontSize: 17, lineHeight: 1.85, color: '#4f5559', margin: 0 }}>{book.authorBio}</p>
            </div>
          )}

          {activeTab === 3 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 44, alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 380px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontSize: 14, color: '#8a8f94', margin: '0 0 4px' }}>Recenzi může napsat jen ověřený čtenář — díky ověření e-mailem zůstávají hodnocení důvěryhodná.</p>
                {book.reviews.map((r, i) => (
                  <div key={i} style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 24, boxShadow: '0 8px 24px rgba(20,40,45,.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(11,154,165,.12)', color: '#077680', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 17 }}>{r.initial}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontWeight: 700, color: '#26302f', fontSize: 15 }}>{r.name}</span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(91,157,107,.12)', color: '#4f8a60', fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 999 }}>✓ Ověřeno</span>
                        </div>
                        <div style={{ color: '#e8a33d', fontSize: 14, letterSpacing: 2, marginTop: 2 }}>{r.stars}</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 15, lineHeight: 1.7, color: '#5b6166', margin: 0 }}>{r.text}</p>
                  </div>
                ))}
              </div>
              <div style={{ flex: '1 1 300px' }}>
                <div style={{ background: '#fff', border: '1px solid rgba(11,154,165,.1)', borderRadius: 18, padding: 28, boxShadow: '0 12px 36px rgba(20,40,45,.06)' }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 600, color: '#26302f', margin: '0 0 16px' }}>Napsat recenzi</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                    <input type="text" placeholder="Jméno" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '12px 16px', fontSize: 15, outline: 'none' }} />
                    <input type="email" placeholder="E-mail (pro ověření)" style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '12px 16px', fontSize: 15, outline: 'none' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 14, color: '#6b7176' }}>Hodnocení:</span>
                      <span style={{ color: '#e8a33d', fontSize: 20, letterSpacing: 3, cursor: 'pointer' }}>★★★★★</span>
                    </div>
                    <textarea placeholder="Vaše recenze…" rows={3} style={{ background: '#fdfaf3', border: '1px solid rgba(11,154,165,.2)', borderRadius: 12, padding: '12px 16px', fontSize: 15, outline: 'none', resize: 'vertical', fontFamily: "'Mulish',sans-serif" }} />
                    <button style={{ background: '#0b9aa5', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 14.5, padding: 13, borderRadius: 999 }}>
                      Pokračovat k ověření
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </PageShell>
  )
}
