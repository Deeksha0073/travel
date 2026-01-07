'use client'

import { useEffect, useState } from 'react'
import { Trip } from '@/types'
import { getTrips } from '@/lib/data'
import TripCard from '@/components/TripCard'
import { motion } from 'framer-motion'

export default function CampsPage() {
  const [camps, setCamps] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const allTrips = getTrips()
    setCamps(allTrips.filter(trip => trip.type === 'camp'))
    setLoading(false)
  }, [])

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-display">
              Camps
            </h1>
            <p className="text-xl text-orange-100">
              Experience nature with our amazing camping adventures
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-md h-96 animate-pulse" />
              ))}
            </div>
          ) : camps.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No camps available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {camps.map((camp, index) => (
                <motion.div
                  key={camp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <TripCard trip={camp} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

