import Navbar from './Navbar'
import ScrollToTop from './ScrollToTop'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-16">
        {children}
      </main>
      <ScrollToTop />
      <Footer />
    </div>
  )
}

