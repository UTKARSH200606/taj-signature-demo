'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Lightbulb, Zap, Car, Heart, Music, Utensils,
  Phone, Users, PartyPopper, Building2, Sparkles,
  Crown, UtensilsCrossed, DoorOpen, Sparkle
} from 'lucide-react'

const services = [
  { icon: Lightbulb, label: 'Essential Lighting' },
  { icon: Zap, label: 'Power Backup' },
  { icon: Car, label: 'Valet Parking' },
  { icon: Heart, label: 'Bridal Dressing Room' },
  { icon: Music, label: 'Sound/Music License' },
  { icon: Utensils, label: 'In-house Catering' },
]

const cateringOptions = [
  'North Indian',
  'Mughlai',
  'Chinese',
  'South Indian',
]

const eventTypes = [
  { value: 'wedding', label: 'Wedding (Shaadi)', icon: Heart },
  { value: 'birthday', label: 'Birthday Party', icon: PartyPopper },
  { value: 'corporate', label: 'Corporate Seminar', icon: Building2 },
  { value: 'other', label: 'Other Event', icon: Sparkles },
]

const banquetGallery = [
  {
    src: '/images/banquet-hall.png',
    alt: 'Grand Banquet Hall overview',
    label: 'Main Hall',
    icon: Sparkle,
  },
  {
    src: '/images/banquet-stage.png',
    alt: 'Wedding stage with floral decorations',
    label: 'Stage & Decor',
    icon: Crown,
  },
  {
    src: '/images/banquet-dining.png',
    alt: 'Elegant dining setup with fine china',
    label: 'Dining Setup',
    icon: UtensilsCrossed,
  },
  {
    src: '/images/banquet-bridal.png',
    alt: 'Bridal dressing room',
    label: 'Bridal Room',
    icon: Heart,
  },
  {
    src: '/images/banquet-entrance.png',
    alt: 'Grand banquet entrance with welcome arch',
    label: 'Entrance',
    icon: DoorOpen,
  },
]

export function BanquetSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="banquet" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge variant="secondary" className="mb-3 bg-amber-100 text-amber-800 hover:bg-amber-100">
            Grand Banquet Hall
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Celebrate Your <span className="text-amber-600">Special Moments</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From fairy-tale weddings to corporate galas, our spacious banquet hall sets the stage for unforgettable events.
          </p>
        </motion.div>

        {/* Image Gallery — Top Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          {/* Main featured image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group mb-4"
            onClick={() => setSelectedImage(banquetGallery[0].src)}
          >
            <img
              src={banquetGallery[0].src}
              alt={banquetGallery[0].alt}
              className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-3">
                <div className="bg-amber-600 text-white rounded-xl px-4 py-2">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">200 - 250 Guests</p>
                  <p className="text-white/80 text-sm">Spacious Banquet Capacity</p>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {banquetGallery.slice(1).map((img, idx) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(img.src)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-28 sm:h-36 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-1 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center gap-1.5 text-white">
                      <img.icon className="h-3.5 w-3.5 text-amber-400" />
                      <span className="text-xs font-semibold">{img.label}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-1.5 text-xs font-medium text-gray-600 text-center group-hover:text-amber-700 transition-colors">
                  {img.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white text-lg font-medium transition-colors"
                aria-label="Close lightbox"
              >
                ✕ Close
              </button>
              <img
                src={selectedImage}
                alt="Banquet gallery image enlarged"
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        )}

        {/* Banquet Details Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Services */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-6 h-full border-0 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Included Services</h3>
              <div className="grid grid-cols-1 gap-3">
                {services.map((service) => (
                  <div
                    key={service.label}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors"
                  >
                    <service.icon className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{service.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Catering & Event Types */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-6 h-full border-0 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Catering Options</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {cateringOptions.map((option) => (
                  <Badge
                    key={option}
                    variant="outline"
                    className="px-3 py-1.5 text-sm border-amber-300 text-amber-700 bg-amber-50"
                  >
                    <Utensils className="h-3 w-3 mr-1" />
                    {option}
                  </Badge>
                ))}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Perfect For</h3>
              <div className="grid grid-cols-1 gap-3">
                {eventTypes.map((type) => (
                  <div key={type.value} className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 hover:border-amber-300 transition-colors">
                    <type.icon className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{type.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Call to Book */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden h-full border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-b from-amber-700 to-amber-800 p-6 sm:p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="bg-white/20 rounded-full p-4 mb-5">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Book Your Event</h3>
                <p className="text-amber-100 mb-6">Call us to discuss your event requirements and book the banquet hall</p>
                <a
                  href="tel:+918433051540"
                  className="inline-flex items-center gap-3 bg-white text-amber-700 font-bold text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-amber-50 transition-all duration-300"
                >
                  <Phone className="h-6 w-6" />
                  +91 8433051540
                </a>
                <p className="text-amber-200 text-sm mt-4">Available 24/7 &bull; Call or WhatsApp</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
