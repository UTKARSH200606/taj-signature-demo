'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Wifi, Car, Coffee, Shirt, PhoneCall, ShieldCheck } from 'lucide-react'

const amenities = [
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: Car, label: 'Free Parking' },
  { icon: PhoneCall, label: '24/7 Front Desk' },
  { icon: Coffee, label: 'Room Service' },
  { icon: Shirt, label: 'Laundry' },
  { icon: ShieldCheck, label: 'In-house Catering' },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/taj-mahal.png"
                alt="Taj Mahal near Hotel Taj Signature"
                className="w-full h-[350px] sm:h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-amber-600 text-white rounded-2xl p-4 sm:p-5 shadow-xl">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <div>
                  <p className="text-2xl font-bold">10 min</p>
                  <p className="text-amber-100 text-xs">to Taj Mahal</p>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-amber-300 rounded-2xl -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-sm font-medium mb-4">
              <MapPin className="h-3.5 w-3.5" />
              Agra, Uttar Pradesh
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              A Boutique Experience
              <br />
              <span className="text-amber-600">Steps from Wonder</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Built in 2016 and elegantly renovated in 2023, Hotel Taj Signature offers a cozy yet luxurious boutique experience in the heart of Agra. Situated just a 10-minute drive from the iconic Taj Mahal, our hotel is your perfect gateway to explore the city of love and heritage.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you&apos;re here for a romantic getaway, a family vacation, or a grand celebration, our dedicated team ensures every moment of your stay is crafted with warmth, care, and signature Indian hospitality.
            </p>

            {/* Amenities Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {amenities.map((amenity) => (
                <div
                  key={amenity.label}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 hover:bg-amber-50 transition-colors group"
                >
                  <amenity.icon className="h-4 w-4 text-amber-600 group-hover:text-amber-700 shrink-0" />
                  <span className="text-sm text-gray-700 group-hover:text-amber-800 font-medium">
                    {amenity.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
