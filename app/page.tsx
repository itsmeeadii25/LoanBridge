import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import LoanCalculator from '@/components/LoanCalculator'
import Testimonials from '@/components/Testimonials'
import Security from '@/components/Security'
import Blog from '@/components/Blog'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <LoanCalculator />
      <Testimonials />
      <Security />
      <Blog />
      <Footer />
    </main>
  )
} 