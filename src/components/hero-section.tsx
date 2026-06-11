'use client'

import { Button } from '@/components/ui/button'
import { ChevronDown, Star } from 'lucide-react'

export function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.png"
          alt="Hotel Taj Signature elegant lobby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A853' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 mb-6 sm:mb-8">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="text-amber-200 text-sm font-medium ml-1">Premium Boutique Hotel</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
          Experience <span className="text-amber-400">Luxury</span>
          <br />
          Near the Taj Mahal
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white/80 mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed">
          Where modern elegance meets timeless heritage. Your unforgettable stay in the city of love begins here.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-amber-600/25 transition-all hover:shadow-xl hover:shadow-amber-600/30 hover:scale-105"
            onClick={() => handleScroll('#rooms')}
          >
            Book a Room
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white/70 bg-white/10 text-white hover:bg-white/20 hover:border-white px-8 py-6 text-lg rounded-full backdrop-blur-sm transition-all hover:scale-105"
            onClick={() => handleScroll('#banquet')}
          >
            Plan Your Event
          </Button>
        </div>

        {/* Quick Info */}
        <div className="mt-10 sm:mt-14 flex flex-wrap justify-center gap-6 sm:gap-10 text-white/70 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span>10 min to Taj Mahal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span>66 Elegant Rooms</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Banquet for 250 Guests</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => handleScroll('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  )
}
