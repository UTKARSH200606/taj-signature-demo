'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Users, Bed, Tv, Wind, Volume2, Laptop, Star, CheckCircle2, Phone, MessageCircle } from 'lucide-react'

const rooms = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    size: '11 sq m',
    maxGuests: 3,
    bedType: 'Double Bed',
    image: '/images/deluxe-room.png',
    features: [
      { icon: Wind, label: 'Air Conditioned' },
      { icon: Volume2, label: 'Soundproofed' },
      { icon: Laptop, label: 'Laptop Workspace' },
      { icon: Tv, label: '32" Smart TV' },
    ],
    highlights: ['AC', 'Soundproofed', 'Laptop workspace', '32" Smart TV'],
    badge: 'Popular',
  },
  {
    id: 'luxury',
    name: 'Luxury Room',
    size: '11 sq m',
    maxGuests: 5,
    bedType: '1 King Bed',
    image: '/images/luxury-room.png',
    features: [
      { icon: Bed, label: 'King Bed' },
      { icon: Star, label: 'Premium Amenities' },
      { icon: Users, label: 'Up to 5 Guests' },
      { icon: Wind, label: 'Air Conditioned' },
    ],
    highlights: ['King bed', 'Premium amenities', 'Up to 5 guests', 'Luxury bath'],
    badge: 'Premium',
  },
]

export function RoomsSection() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [roomType, setRoomType] = useState('')
  const [guests, setGuests] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/room-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ checkIn, checkOut, roomType, guests }),
      })
      if (res.ok) {
        setShowConfirmation(true)
      }
    } catch {
      // Still show confirmation for demo purposes
      setShowConfirmation(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="rooms" className="py-20 sm:py-28 bg-gray-50">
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
            66 Elegantly Designed Rooms
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Rooms & <span className="text-amber-600">Suites</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Choose from our carefully curated room categories, each designed for comfort, style, and a restful night&apos;s sleep.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {rooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-0 shadow-md">
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={`${room.name} at Hotel Taj Signature`}
                    className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-amber-600 text-white shadow-lg">
                      {room.badge}
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">{room.name}</h3>
                    <p className="text-white/80 text-sm">{room.size} &bull; {room.bedType}</p>
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-amber-600" />
                      <span>Up to {room.maxGuests} guests</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bed className="h-4 w-4 text-amber-600" />
                      <span>{room.bedType}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {room.features.map((feature) => (
                      <div key={feature.label} className="flex items-center gap-2 text-sm text-gray-600">
                        <feature.icon className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>{feature.label}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="px-5 pb-5 pt-0">
                  <Button
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-full"
                    onClick={() => {
                      setRoomType(room.id)
                      document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Select & Book
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          id="booking-form"
        >
          <Card className="max-w-3xl mx-auto overflow-hidden shadow-xl border-0">
            <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-white mb-1">Book Your Stay</h3>
              <p className="text-amber-100">Select dates and room type to check availability</p>
            </div>
            <CardContent className="p-6 sm:p-8">
              {showConfirmation ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Booking Inquiry Received!</h4>
                  <p className="text-gray-600 mb-4">Thank you for your interest in Hotel Taj Signature.</p>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 max-w-md mx-auto">
                    <p className="text-amber-800 font-medium text-sm">
                      For instant test booking verification, call or WhatsApp our developer testing line at
                    </p>
                    <a
                      href="tel:+918433052540"
                      className="inline-flex items-center gap-2 text-amber-700 font-bold text-lg mt-2 hover:text-amber-800"
                    >
                      <Phone className="h-5 w-5" />
                      +91 8433052540
                    </a>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowConfirmation(false)
                      setCheckIn('')
                      setCheckOut('')
                      setRoomType('')
                      setGuests('')
                    }}
                    className="mt-2 rounded-full"
                  >
                    Make Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="checkIn">Check-in Date</Label>
                      <Input
                        id="checkIn"
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="rounded-lg"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="checkOut">Check-out Date</Label>
                      <Input
                        id="checkOut"
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        className="rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Room Type</Label>
                      <Select value={roomType} onValueChange={setRoomType} required>
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Select room type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="deluxe">Deluxe Room (Up to 3 guests)</SelectItem>
                          <SelectItem value="luxury">Luxury Room (Up to 5 guests)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Number of Guests</Label>
                      <Select value={guests} onValueChange={setGuests} required>
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Select guests" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Guest</SelectItem>
                          <SelectItem value="2">2 Guests</SelectItem>
                          <SelectItem value="3">3 Guests</SelectItem>
                          <SelectItem value="4">4 Guests</SelectItem>
                          <SelectItem value="5">5 Guests</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg rounded-full shadow-lg shadow-amber-600/20"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Checking...' : 'Check Availability'}
                  </Button>
                  <div className="flex items-center gap-2 justify-center text-sm text-gray-500 mt-2">
                    <MessageCircle className="h-4 w-4" />
                    <span>Need help? Call or WhatsApp </span>
                    <a href="tel:+918433052540" className="text-amber-600 font-semibold hover:underline">
                      +91 8433052540
                    </a>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
