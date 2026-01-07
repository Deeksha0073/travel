export interface Trip {
  id: string
  title: string
  type: 'trek' | 'camp' | 'trip'
  location: string
  duration: string
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Extreme'
  price: number
  description: string
  highlights: string[]
  itinerary: string[]
  included: string[]
  excluded: string[]
  images: string[]
  videos?: string[]
  maxParticipants: number
  minParticipants: number
  bestSeason: string[]
  createdAt: string
  updatedAt: string
}

export interface Booking {
  id: string
  tripId: string
  tripTitle: string
  userName: string
  userEmail: string
  userPhone: string
  participants: number
  preferredDate: string
  message?: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt: string
}

export interface Inquiry {
  id: string
  userName: string
  userEmail: string
  userPhone: string
  message: string
  tripId?: string
  status: 'new' | 'contacted' | 'resolved'
  createdAt: string
}

