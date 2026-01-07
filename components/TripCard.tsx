'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Trip } from '@/types'
import { FiMapPin, FiClock, FiUsers, FiArrowRight } from 'react-icons/fi'

interface TripCardProps {
  trip: Trip
}

export default function TripCard({ trip }: TripCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'trek':
        return 'bg-green-100 text-green-800'
      case 'camp':
        return 'bg-orange-100 text-orange-800'
      case 'trip':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-600'
      case 'Moderate':
        return 'text-yellow-600'
      case 'Challenging':
        return 'text-orange-600'
      case 'Extreme':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <Link href={`/trips/${trip.id}`}>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group cursor-pointer">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={trip.images[0] || 'https://via.placeholder.com/800x600'}
            alt={trip.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(trip.type)}`}>
              {trip.type.toUpperCase()}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary-600">
              ₹{trip.price.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {trip.title}
          </h3>
          
          <div className="flex items-center text-gray-600 text-sm mb-4 space-x-4">
            <div className="flex items-center space-x-1">
              <FiMapPin className="text-primary-600" />
              <span>{trip.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiClock className="text-primary-600" />
              <span>{trip.duration}</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {trip.description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-semibold ${getDifficultyColor(trip.difficulty)}`}>
                {trip.difficulty}
              </span>
              <span className="text-gray-400">•</span>
              <div className="flex items-center space-x-1 text-gray-600 text-sm">
                <FiUsers />
                <span>{trip.minParticipants}-{trip.maxParticipants}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-primary-600 font-semibold group-hover:translate-x-1 transition-transform">
              <span className="text-sm">View Details</span>
              <FiArrowRight />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

