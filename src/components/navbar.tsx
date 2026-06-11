'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, Phone, X } from 'lucide-react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#banquet', label: 'Events' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-amber-900' : 'text-white'}`}>
              <span className="text-amber-500">Hotel</span>{' '}
              <span>Taj Signature</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-amber-500/20 ${
                  scrolled ? 'text-gray-700 hover:text-amber-700' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Button
              size="sm"
              className="ml-3 bg-amber-600 hover:bg-amber-700 text-white rounded-full"
              onClick={() => handleNavClick('#rooms')}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Nav */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:+918433051540"
              className={`p-2 rounded-full transition-colors ${scrolled ? 'text-amber-700' : 'text-white'}`}
            >
              <Phone className="h-5 w-5" />
            </a>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button className={`p-2 rounded-full transition-colors ${scrolled ? 'text-amber-700' : 'text-white'}`}>
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-white p-0">
                <div className="flex items-center justify-between p-4 border-b">
                  <span className="text-lg font-bold text-amber-900">Hotel Taj Signature</span>
                </div>
                <div className="flex flex-col gap-1 p-4">
                  {navLinks.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className="text-left px-4 py-3 rounded-lg text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-colors font-medium"
                    >
                      {link.label}
                    </button>
                  ))}
                  <div className="mt-4 pt-4 border-t">
                    <Button
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-full"
                      onClick={() => handleNavClick('#rooms')}
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
