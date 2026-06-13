import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventType, eventDate, guestCount, contactName, contactPhone, contactEmail, specialRequests } = body

    // Validate required fields
    if (!eventType || !eventDate || !guestCount || !contactName || !contactPhone) {
      return NextResponse.json(
        { error: 'Event type, date, guest count, name, and phone are required' },
        { status: 400 }
      )
    }

    // Validate event type
    if (!['wedding', 'birthday', 'corporate', 'other'].includes(eventType)) {
      return NextResponse.json(
        { error: 'Invalid event type' },
        { status: 400 }
      )
    }

    // Validate date
    const eventDateObj = new Date(eventDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (eventDateObj < today) {
      return NextResponse.json(
        { error: 'Event date cannot be in the past' },
        { status: 400 }
      )
    }

    // Validate guest count
    const guests = parseInt(guestCount)
    if (guests < 1 || guests > 500) {
      return NextResponse.json(
        { error: 'Guest count must be between 1 and 500' },
        { status: 400 }
      )
    }

    // Validate phone format (basic)
    const phoneRegex = /^[+]?[\d\s-]{8,15}$/
    if (!phoneRegex.test(contactPhone)) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number' },
        { status: 400 }
      )
    }

    // Validate email if provided
    if (contactEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(contactEmail)) {
        return NextResponse.json(
          { error: 'Please enter a valid email address' },
          { status: 400 }
        )
      }
    }

    // Simulate inquiry processing
    const inquiryId = `HTS-EVT-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`

    const eventTypeLabels: Record<string, string> = {
      wedding: 'Wedding (Shaadi)',
      birthday: 'Birthday Party',
      corporate: 'Corporate Seminar',
      other: 'Other Event',
    }

    return NextResponse.json({
      success: true,
      message: 'Event inquiry submitted successfully',
      inquiryId,
      details: {
        eventType: eventTypeLabels[eventType] || eventType,
        eventDate,
        guestCount: guests,
        contactName,
        contactPhone,
        contactEmail: contactEmail || 'Not provided',
        specialRequests: specialRequests || 'None',
      },
      contactInfo: {
        phone: '+91 8433051540',
        note: 'Queries are routed to +91 8433051540 for rapid automated test processing.',
      },
    })
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
