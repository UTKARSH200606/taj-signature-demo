'use client'

import { Phone, Mail, MapPin, Heart, MessageCircle } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Events & Banquets', href: '#banquet' },
  { label: 'Contact', href: '#contact' },
]

const eventLinks = [
  { label: 'Weddings', href: '#banquet' },
  { label: 'Birthdays', href: '#banquet' },
  { label: 'Corporate Events', href: '#banquet' },
  { label: 'Catering Services', href: '#banquet' },
]

export function FooterSection() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Experience Luxury?
          </h3>
          <p className="text-amber-100 text-lg mb-6 max-w-2xl mx-auto">
            Book your stay or plan your dream event at Hotel Taj Signature today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:+918433052540"
              className="inline-flex items-center gap-2 bg-white text-amber-700 px-6 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors shadow-lg"
            >
              <Phone className="h-5 w-5" />
              +91 8433052540
            </a>
            <a
              href="https://wa.me/918433052540"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="text-2xl font-bold mb-4">
              <span className="text-amber-400">Hotel</span>{' '}
              <span>Taj Signature</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              A modern, elegant, cozy yet luxurious boutique experience in the heart of Agra. Built in 2016, renovated in 2023.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="tel:+918433052540"
                className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center hover:bg-amber-600 transition-colors group"
                aria-label="Call us"
              >
                <Phone className="h-4 w-4 text-amber-400 group-hover:text-white" />
              </a>
              <a
                href="mailto:info@hoteltajsignature.com"
                className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center hover:bg-amber-600 transition-colors group"
                aria-label="Email us"
              >
                <Mail className="h-4 w-4 text-amber-400 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Events */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Events</h4>
            <ul className="space-y-2.5">
              {eventLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                <p className="text-gray-400 text-sm">
                  E4/C154, in front of Bhoomi Farmhouse, Taj Nagri Phase 2, Tajganj, Agra, Uttar Pradesh 282004, India
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <a href="tel:+918433052540" className="text-amber-400 font-semibold hover:text-amber-300 text-sm">
                  +91 8433052540
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <a href="mailto:info@hoteltajsignature.com" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                  info@hoteltajsignature.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Hotel Taj Signature. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Seamlessly built with <span className="font-medium text-gray-400">Next.js</span>
              <Heart className="h-3 w-3 text-amber-500 fill-amber-500" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
