import { Trip } from '@/types'

// In a real app, this would be fetched from a database
// For now, we'll use localStorage for persistence
export const getTrips = (): Trip[] => {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem('trips')
  return stored ? JSON.parse(stored) : getDefaultTrips()
}

export const saveTrips = (trips: Trip[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem('trips', JSON.stringify(trips))
}

export const getTripById = (id: string): Trip | null => {
  const trips = getTrips()
  return trips.find(trip => trip.id === id) || null
}

export const addTrip = (trip: Trip): void => {
  const trips = getTrips()
  trips.push(trip)
  saveTrips(trips)
}

export const updateTrip = (id: string, updatedTrip: Partial<Trip>): void => {
  const trips = getTrips()
  const index = trips.findIndex(t => t.id === id)
  if (index !== -1) {
    trips[index] = { ...trips[index], ...updatedTrip, updatedAt: new Date().toISOString() }
    saveTrips(trips)
  }
}

export const deleteTrip = (id: string): void => {
  const trips = getTrips()
  const filtered = trips.filter(t => t.id !== id)
  saveTrips(filtered)
}

const getDefaultTrips = (): Trip[] => [
  {
    id: '1',
    title: 'Himalayan Base Camp Trek',
    type: 'trek',
    location: 'Himachal Pradesh',
    duration: '7 Days',
    difficulty: 'Challenging',
    price: 25000,
    description: 'Experience the breathtaking beauty of the Himalayas on this challenging 7-day trek to base camp. Traverse through alpine meadows, cross glacial streams, and witness stunning mountain vistas.',
    highlights: [
      'Stunning mountain views',
      'Alpine meadows',
      'Glacial streams',
      'Base camp experience',
      'Professional guides'
    ],
    itinerary: [
      'Day 1: Arrival and acclimatization',
      'Day 2: Trek to first camp',
      'Day 3: Ascend to higher altitude',
      'Day 4: Reach base camp',
      'Day 5: Exploration day',
      'Day 6: Descend to base',
      'Day 7: Departure'
    ],
    included: [
      'Accommodation',
      'Meals',
      'Guide',
      'Equipment',
      'Transportation'
    ],
    excluded: [
      'Personal expenses',
      'Insurance',
      'Tips'
    ],
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1464822759844-d150ad6bfc46?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
    ],
    maxParticipants: 15,
    minParticipants: 4,
    bestSeason: ['March', 'April', 'May', 'September', 'October'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Desert Camping Adventure',
    type: 'camp',
    location: 'Rajasthan',
    duration: '3 Days',
    difficulty: 'Easy',
    price: 12000,
    description: 'Enjoy a magical desert camping experience under the stars. Experience traditional Rajasthani culture, camel rides, and delicious local cuisine.',
    highlights: [
      'Desert camping',
      'Camel rides',
      'Cultural performances',
      'Stargazing',
      'Traditional cuisine'
    ],
    itinerary: [
      'Day 1: Arrival and desert safari',
      'Day 2: Camel ride and cultural activities',
      'Day 3: Departure'
    ],
    included: [
      'Camp accommodation',
      'All meals',
      'Camel rides',
      'Cultural shows',
      'Transportation'
    ],
    excluded: [
      'Personal expenses',
      'Optional activities'
    ],
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800',
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800'
    ],
    maxParticipants: 20,
    minParticipants: 2,
    bestSeason: ['October', 'November', 'December', 'January', 'February'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Beach Paradise Trip',
    type: 'trip',
    location: 'Goa',
    duration: '5 Days',
    difficulty: 'Easy',
    price: 18000,
    description: 'Relax and unwind on pristine beaches. Enjoy water sports, beach activities, and vibrant nightlife.',
    highlights: [
      'Beach activities',
      'Water sports',
      'Sunset views',
      'Local cuisine',
      'Nightlife'
    ],
    itinerary: [
      'Day 1: Arrival and beach time',
      'Day 2: Water sports',
      'Day 3: Island hopping',
      'Day 4: Relaxation and local exploration',
      'Day 5: Departure'
    ],
    included: [
      'Beach resort stay',
      'Breakfast',
      'Water sports equipment',
      'Transportation'
    ],
    excluded: [
      'Lunch and dinner',
      'Personal expenses',
      'Optional activities'
    ],
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'
    ],
    maxParticipants: 25,
    minParticipants: 2,
    bestSeason: ['November', 'December', 'January', 'February', 'March'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

