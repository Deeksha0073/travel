'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FiMapPin, FiClock, FiUsers, FiCheck, FiX, FiCalendar, FiArrowLeft } from 'react-icons/fi'
import { Trip } from '@/types'
import { getTripById } from '@/lib/data'
import BookingModal from '@/components/BookingModal'
import InquiryModal from '@/components/InquiryModal'

export default function TripDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [loading, setLoading] = useState(true)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [showInquiryModal, setShowInquiryModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    if (params.id) {
      const tripData = getTripById(params.id as string)
      setTrip(tripData)
      setLoading(false)
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading trip details...</p>
        </div>
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Trip Not Found</h1>
          <button
            onClick={() => router.push('/trips')}
            className="btn-primary"
          >
            Back to Trips
          </button>
        </div>
      </div>
    )
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800'
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800'
      case 'Challenging':
        return 'bg-orange-100 text-orange-800'
      case 'Extreme':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={trip.images[selectedImage] || trip.images[0] || 'https://via.placeholder.com/1920x1080'}
            alt={trip.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
        </div>
        <div className="relative h-full flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => router.back()}
              className="mb-4 flex items-center space-x-2 text-white hover:text-primary-400 transition-colors"
            >
              <FiArrowLeft />
              <span>Back</span>
            </motion.button>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4 font-display"
            >
              {trip.title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-4 text-white">
              <div className="flex items-center space-x-2">
                <FiMapPin />
                <span>{trip.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiClock />
                <span>{trip.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiUsers />
                <span>{trip.minParticipants}-{trip.maxParticipants} people</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(trip.difficulty)}`}>
                {trip.difficulty}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              {trip.images.length > 1 && (
                <div className="mb-8">
                  <div className="grid grid-cols-4 gap-2">
                    {trip.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImage === index ? 'border-primary-600' : 'border-transparent'
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${trip.title} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">About This Adventure</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{trip.description}</p>
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Highlights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {trip.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <FiCheck className="text-primary-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Itinerary</h2>
                <div className="space-y-4">
                  {trip.itinerary.map((day, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 pt-2">{day}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included/Excluded */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <FiCheck className="text-green-600" />
                    <span>Included</span>
                  </h3>
                  <ul className="space-y-2">
                    {trip.included.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <FiCheck className="text-green-600 mt-1" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                    <FiX className="text-red-600" />
                    <span>Excluded</span>
                  </h3>
                  <ul className="space-y-2">
                    {trip.excluded.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <FiX className="text-red-600 mt-1" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-primary-600 mb-2">
                    ₹{trip.price.toLocaleString()}
                  </div>
                  <div className="text-gray-600">per person</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Best Season</span>
                    <span className="font-semibold">{trip.bestSeason.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Difficulty</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(trip.difficulty)}`}>
                      {trip.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b">
                    <span className="text-gray-600">Group Size</span>
                    <span className="font-semibold">{trip.minParticipants}-{trip.maxParticipants}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="w-full btn-primary"
                  >
                    Book Now
                  </button>
                  <button
                    onClick={() => setShowInquiryModal(true)}
                    className="w-full btn-secondary"
                  >
                    Make Inquiry
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      {showBookingModal && (
        <BookingModal
          trip={trip}
          onClose={() => setShowBookingModal(false)}
        />
      )}
      {showInquiryModal && (
        <InquiryModal
          trip={trip}
          onClose={() => setShowInquiryModal(false)}
        />
      )}
    </div>
  )
}

