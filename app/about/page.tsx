'use client'

import { motion } from 'framer-motion'
import { FiAward, FiUsers, FiMapPin, FiHeart } from 'react-icons/fi'

const stats = [
  { icon: FiUsers, value: '5000+', label: 'Happy Travelers' },
  { icon: FiMapPin, value: '50+', label: 'Destinations' },
  { icon: FiAward, value: '100+', label: 'Successful Trips' },
  { icon: FiHeart, value: '98%', label: 'Satisfaction Rate' },
]

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-display">
              About Us
            </h1>
            <p className="text-xl text-primary-100">
              Your trusted partner for unforgettable adventures
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Adventure Travel was born from a passion for exploring India's most beautiful and 
              challenging destinations. We believe that everyone deserves to experience the thrill 
              of adventure, the beauty of nature, and the joy of discovering new places.
            </p>
            <p className="text-gray-700 mb-4">
              With years of experience in organizing treks, camps, and trips across India, we've 
              built a reputation for safety, professionalism, and unforgettable experiences. Our 
              team of expert guides and support staff are dedicated to making your adventure 
              memorable and safe.
            </p>
            <p className="text-gray-700">
              Whether you're a seasoned adventurer or a first-time trekker, we have something 
              special for everyone. Join us and create memories that will last a lifetime!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-8 text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                    <Icon className="text-3xl text-primary-600" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
            <p className="text-gray-700 text-lg text-center">
              To provide safe, memorable, and transformative adventure experiences that connect 
              people with nature and create lasting friendships. We're committed to responsible 
              tourism and environmental conservation while helping you discover the beauty of India.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

