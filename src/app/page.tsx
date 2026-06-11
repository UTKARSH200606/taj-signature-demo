'use client'

import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { RoomsSection } from '@/components/rooms-section'
import { BanquetSection } from '@/components/banquet-section'
import { FooterSection } from '@/components/footer-section'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <RoomsSection />
        <BanquetSection />
      </main>
      <FooterSection />
    </div>
  )
}
