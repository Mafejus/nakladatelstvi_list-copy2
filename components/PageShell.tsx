import Navbar from './Navbar'
import Footer from './Footer'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "'Mulish',sans-serif", color: '#33393b', background: '#fff8ed', minHeight: '100vh' }}>
      <Navbar />
      {children}
      <Footer />
    </div>
  )
}
