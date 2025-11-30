import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { bookingId: string } }) {
  try {
    const { bookingId } = params
    const body = await request.json()
    const { qrHash, signature } = body

    console.log("[v0 API] Validating booking:", bookingId)

    // In production, this would:
    // 1. Query database for reservation with bookingId
    // 2. Verify QR signature matches
    // 3. Check if QR was already used
    // 4. Return reservation details

    // Simulate database query
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock reservation data from database
    const reservationData = {
      bookingId,
      visitorName: "Jean Dupont",
      guests: 4,
      activities: ["Tyrolienne", "Baignade"],
      date: "2025-01-30",
      time: "14:30",
      paid: true,
      reference: "BINI-ABC123XYZ",
      phone: "+225 07 XX XX XX XX",
      email: "jean.dupont@email.com",
    }

    return NextResponse.json(reservationData, { status: 200 })
  } catch (error) {
    console.error("[v0 API] Error:", error)
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 })
  }
}
