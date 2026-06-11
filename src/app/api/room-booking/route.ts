import { NextResponse } from 'next/server'

const validRoomTypes = ['single-ac', 'single-non-ac', 'double-ac', 'double-non-ac']

const roomLabels: Record<string, string> = {
  'single-ac': 'Single Room — AC',
  'single-non-ac': 'Single Room — Non-AC',
  'double-ac': 'Double Room — AC',
  'double-non-ac': 'Double Room — Non-AC',
}

const roomMaxGuests: Record<string, number> = {
  'single-ac': 2,
  'single-non-ac': 2,
  'double-ac': 3,
  'double-non-ac': 3,
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { checkIn, checkOut, roomType, guests } = body

    // Validate required fields
    if (!checkIn || !checkOut || !roomType || !guests) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate dates
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (checkInDate < today) {
      return NextResponse.json(
        { error: 'Check-in date cannot be in the past' },
        { status: 400 }
      )
    }

    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { error: 'Check-out date must be after check-in date' },
        { status: 400 }
      )
    }

    // Validate room type
    if (!validRoomTypes.includes(roomType)) {
      return NextResponse.json(
        { error: 'Invalid room type' },
        { status: 400 }
      )
    }

    // Validate guest count
    const guestCount = parseInt(guests)
    const maxGuests = roomMaxGuests[roomType]
    if (guestCount < 1 || guestCount > maxGuests) {
      return NextResponse.json(
        { error: `${roomLabels[roomType]} accommodates up to ${maxGuests} guests` },
        { status: 400 }
      )
    }

    // Simulate booking processing
    const bookingId = `HTS-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`

    return NextResponse.json({
      success: true,
      message: 'Room availability inquiry received successfully',
      bookingId,
      details: {
        checkIn,
        checkOut,
        roomType: roomLabels[roomType],
        guests: guestCount,
        nights: Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)),
      },
      contactInfo: {
        phone: '+91 8433052540',
        note: 'For instant test booking verification, call or WhatsApp our developer testing line.',
      },
    })
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
