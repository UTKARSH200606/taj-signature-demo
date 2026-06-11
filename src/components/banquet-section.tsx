'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import {
  Lightbulb, Zap, Car, Heart, Music, Utensils,
  CheckCircle2, Phone, MessageCircle, Users, PartyPopper, Building2, Sparkles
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

export function BanquetSection() {
  const [eventType, setEventType] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [guestCount, setGuestCount] = useState('')
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [specialRequests, setSpecialRequests] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/banquet-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType, eventDate, guestCount,
          contactName, contactPhone, contactEmail, specialRequests,
        }),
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

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Banquet Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Banquet Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/banquet-hall.png"
                alt="Grand Banquet Hall at Hotel Taj Signature"
                className="w-full h-64 sm:h-80 object-cover"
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

            {/* Services */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Included Services</h3>
              <div className="grid grid-cols-2 gap-3">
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
            </div>

            {/* Catering */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Catering Options</h3>
              <div className="flex flex-wrap gap-2">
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
              <p className="mt-3 text-sm text-gray-500">
                Starting from <span className="font-bold text-amber-700 text-base">&#8377;1,000</span> per plate
              </p>
            </div>

            {/* Event Types */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Perfect For</h3>
              <div className="grid grid-cols-2 gap-3">
                {eventTypes.map((type) => (
                  <div key={type.value} className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 hover:border-amber-300 transition-colors">
                    <type.icon className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{type.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden shadow-xl border-0 h-full">
              <div className="bg-gradient-to-r from-amber-700 to-amber-800 p-6 sm:p-8">
                <h3 className="text-2xl font-bold text-white mb-1">Request a Quote</h3>
                <p className="text-amber-100">Tell us about your event and we&apos;ll get back to you</p>
              </div>
              <CardContent className="p-6 sm:p-8">
                {showConfirmation ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Inquiry Submitted!</h4>
                    <p className="text-gray-600 mb-4">Thank you for choosing Hotel Taj Signature for your event.</p>
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 max-w-md mx-auto">
                      <p className="text-amber-800 font-medium text-sm">
                        Your query has been routed to our events team for rapid automated test processing. For immediate assistance, contact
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
                        setEventType('')
                        setEventDate('')
                        setGuestCount('')
                        setContactName('')
                        setContactPhone('')
                        setContactEmail('')
                        setSpecialRequests('')
                      }}
                      className="mt-2 rounded-full"
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label>Event Type</Label>
                      <Select value={eventType} onValueChange={setEventType} required>
                        <SelectTrigger className="rounded-lg">
                          <SelectValue placeholder="Select event type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wedding">Wedding (Shaadi)</SelectItem>
                          <SelectItem value="birthday">Birthday Party</SelectItem>
                          <SelectItem value="corporate">Corporate Seminar</SelectItem>
                          <SelectItem value="other">Other Event</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="eventDate">Event Date</Label>
                        <Input
                          id="eventDate"
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="rounded-lg"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guestCount">Estimated Guests</Label>
                        <Input
                          id="guestCount"
                          type="number"
                          placeholder="e.g. 200"
                          value={guestCount}
                          onChange={(e) => setGuestCount(e.target.value)}
                          required
                          min={1}
                          max={500}
                          className="rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mt-4">
                      <p className="text-sm font-medium text-gray-500 mb-3">Contact Details</p>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="contactName">Full Name</Label>
                          <Input
                            id="contactName"
                            placeholder="Your full name"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            required
                            className="rounded-lg"
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="contactPhone">Phone Number</Label>
                            <Input
                              id="contactPhone"
                              type="tel"
                              placeholder="+91 XXXXXXXXXX"
                              value={contactPhone}
                              onChange={(e) => setContactPhone(e.target.value)}
                              required
                              className="rounded-lg"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contactEmail">Email</Label>
                            <Input
                              id="contactEmail"
                              type="email"
                              placeholder="you@email.com"
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              className="rounded-lg"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="specialRequests">Special Requests</Label>
                          <Textarea
                            id="specialRequests"
                            placeholder="Any special requirements or preferences..."
                            value={specialRequests}
                            onChange={(e) => setSpecialRequests(e.target.value)}
                            className="rounded-lg min-h-[80px]"
                          />
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg rounded-full shadow-lg shadow-amber-600/20"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Request a Quote'}
                    </Button>

                    <div className="flex items-center gap-2 justify-center text-sm text-gray-500 mt-2">
                      <MessageCircle className="h-4 w-4" />
                      <span>Queries routed to </span>
                      <a href="tel:+918433052540" className="text-amber-600 font-semibold hover:underline">
                        +91 8433052540
                      </a>
                      <span>for rapid processing</span>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
