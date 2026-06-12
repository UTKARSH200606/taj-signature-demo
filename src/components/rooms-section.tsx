'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Users, Bed, Tv, Wind, Snowflake, Fan, Wifi, CheckCircle2, Phone, MessageCircle, AlertTriangle, Bath, DoorOpen, Coffee, Image } from 'lucide-react'

const rooms = [
  {
    id: 'single',
    name: 'Single Room',
    bedType: 'Single Bed',
    maxGuests: 2,
    image: '/images/single-room.png',
    features: [
      { icon: Bed, label: 'Single Bed' },
      { icon: Wifi, label: 'Free Wi-Fi' },
      { icon: Tv, label: 'Smart TV' },
      { icon: Users, label: 'Up to 2 Guests' },
    ],
    variants: [
      {
        id: 'single-ac',
        name: 'Single Room — AC',
        badge: 'AC',
        badgeColor: 'bg-sky-600 text-white',
        regularPrice: 2000,
        seasonPrice: 3000,
        variantFeatures: [
          { icon: Snowflake, label: 'Air Conditioned' },
          { icon: Wind, label: 'Soundproofed' },
        ],
      },
      {
        id: 'single-non-ac',
        name: 'Single Room — Non-AC',
        badge: 'Non-AC',
        badgeColor: 'bg-gray-600 text-white',
        regularPrice: 1500,
        seasonPrice: 2500,
        variantFeatures: [
          { icon: Fan, label: 'Ceiling Fan' },
          { icon: Wind, label: 'Natural Ventilation' },
        ],
      },
    ],
  },
  {
    id: 'double',
    name: 'Double Room',
    bedType: 'Double Bed',
    maxGuests: 3,
    image: '/images/double-room.png',
    features: [
      { icon: Bed, label: 'Double Bed' },
      { icon: Wifi, label: 'Free Wi-Fi' },
      { icon: Tv, label: 'Smart TV' },
      { icon: Users, label: 'Up to 3 Guests' },
    ],
    variants: [
      {
        id: 'double-ac',
        name: 'Double Room — AC',
        badge: 'AC',
        badgeColor: 'bg-sky-600 text-white',
        regularPrice: 2000,
        seasonPrice: 3000,
        variantFeatures: [
          { icon: Snowflake, label: 'Air Conditioned' },
          { icon: Wind, label: 'Soundproofed' },
        ],
      },
      {
        id: 'double-non-ac',
        name: 'Double Room — Non-AC',
        badge: 'Non-AC',
        badgeColor: 'bg-gray-600 text-white',
        regularPrice: 1500,
        seasonPrice: 2500,
        variantFeatures: [
          { icon: Fan, label: 'Ceiling Fan' },
          { icon: Wind, label: 'Natural Ventilation' },
        ],
      },
    ],
  },
]

const galleryImages = [
  {
    src: '/images/room-bathroom.png',
    alt: 'Attached bathroom with modern fixtures',
    label: 'Bathroom',
    icon: Bath,
  },
  {
    src: '/images/room-hall.png',
    alt: 'Elegant hotel corridor',
    label: 'Hallway',
    icon: DoorOpen,
  },
  {
    src: '/images/room-lobby.png',
    alt: 'Hotel lobby and reception',
    label: 'Lobby',
    icon: Coffee,
  },
  {
    src: '/images/room-workspace.png',
    alt: 'In-room workspace and amenities',
    label: 'Workspace',
    icon: Image,
  },
]

export function RoomsSection() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [roomType, setRoomType] = useState('')
  const [guests, setGuests] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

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
            30 Elegantly Designed Rooms
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Rooms & <span className="text-amber-600">Accommodation</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Choose from our comfortable room categories, available in both AC and Non-AC variants to suit every preference and budget.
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
                  {/* AC / Non-AC badges */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {room.variants.map((v) => (
                      <Badge key={v.id} className={`${v.badgeColor} shadow-lg`}>
                        {v.badge}
                      </Badge>
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">{room.name}</h3>
                    <p className="text-white/80 text-sm">{room.bedType} &bull; Up to {room.maxGuests} guests</p>
                  </div>
                </div>
                <CardContent className="p-5">
                  {/* Common features */}
                  <div className="grid grid-cols-2 gap-2.5 mb-4">
                    {room.features.map((feature) => (
                      <div key={feature.label} className="flex items-center gap-2 text-sm text-gray-600">
                        <feature.icon className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>{feature.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* AC / Non-AC variant details with pricing */}
                  <div className="border-t border-gray-100 pt-4 space-y-3">
                    {room.variants.map((v) => (
                      <div key={v.id} className="flex items-start justify-between gap-3 rounded-lg bg-gray-50 p-3">
                        <div className="flex items-start gap-3">
                          <Badge variant="outline" className={`${v.id.includes('-ac') && !v.id.includes('non') ? 'border-sky-300 text-sky-700 bg-sky-50' : 'border-gray-300 text-gray-600 bg-gray-100'} text-xs shrink-0`}>
                            {v.badge}
                          </Badge>
                          <div className="flex flex-wrap gap-x-4 gap-y-1">
                            {v.variantFeatures.map((vf) => (
                              <div key={vf.label} className="flex items-center gap-1.5 text-sm text-gray-600">
                                <vf.icon className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                                <span>{vf.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="text-right shrink-0 pl-2">
                          <p className="text-lg font-bold text-gray-900">&#8377;{v.regularPrice.toLocaleString('en-IN')}</p>
                          <p className="text-xs text-gray-500">/night</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Seasonal pricing note */}
                  <div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-800 leading-relaxed">
                      <span className="font-semibold">Seasonal Pricing:</span> These prices change depending on the season. During <span className="font-semibold">Shaadi Season</span>, Non-AC rooms are <span className="font-bold">&#8377;2,500/night</span> and AC rooms are <span className="font-bold">&#8377;3,000/night</span>.
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="px-5 pb-5 pt-0">
                  <Button
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-full"
                    onClick={() => {
                      setRoomType(room.variants[0].id)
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

        {/* Gallery Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Take a <span className="text-amber-600">Closer Look</span>
            </h3>
            <p className="text-gray-500">Explore the finer details of our hotel spaces</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(img.src)}
              >
                <div className="relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-44 sm:h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center gap-2 text-white">
                      <img.icon className="h-4 w-4 text-amber-400" />
                      <span className="text-sm font-semibold">{img.label}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-sm font-medium text-gray-700 text-center group-hover:text-amber-700 transition-colors">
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
                alt="Gallery image enlarged"
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
            </div>
          </div>
        )}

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
                      href="tel:+918433051540"
                      className="inline-flex items-center gap-2 text-amber-700 font-bold text-lg mt-2 hover:text-amber-800"
                    >
                      <Phone className="h-5 w-5" />
                      +91 8433051540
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
                          <SelectItem value="single-ac">Single Room — AC (Up to 2 guests)</SelectItem>
                          <SelectItem value="single-non-ac">Single Room — Non-AC (Up to 2 guests)</SelectItem>
                          <SelectItem value="double-ac">Double Room — AC (Up to 3 guests)</SelectItem>
                          <SelectItem value="double-non-ac">Double Room — Non-AC (Up to 3 guests)</SelectItem>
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
                    <a href="tel:+918433051540" className="text-amber-600 font-semibold hover:underline">
                      +91 8433051540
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
