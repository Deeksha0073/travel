'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trip } from '@/types'
import { getTrips, deleteTrip } from '@/lib/data'
import { FiPlus, FiEdit, FiTrash2, FiImage, FiVideo, FiLogOut } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Link from 'next/link'

export default function AdminDashboard() {
  const router = useRouter()
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')

  useEffect(() => {
    // Simple password check - in production, use proper authentication
    const adminAuth = localStorage.getItem('adminAuth')
    if (adminAuth === 'true') {
      setIsAuthenticated(true)
      loadTrips()
    }
  }, [])

  const loadTrips = () => {
    const allTrips = getTrips()
    setTrips(allTrips)
    setLoading(false)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple password check - in production, use proper authentication
    if (password === 'admin123') {
      localStorage.setItem('adminAuth', 'true')
      setIsAuthenticated(true)
      loadTrips()
      toast.success('Login successful!')
    } else {
      toast.error('Invalid password')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    setIsAuthenticated(false)
    toast.success('Logged out successfully')
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this trip?')) {
      deleteTrip(id)
      loadTrips()
      toast.success('Trip deleted successfully')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button type="submit" className="w-full btn-primary">
              Login
            </button>
            <p className="text-xs text-gray-500 text-center mt-4">
              Default password: admin123
            </p>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage trips, treks, and camps</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/admin/new"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <FiPlus />
              <span>Add New Trip</span>
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center space-x-2"
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-gray-900">{trips.length}</div>
            <div className="text-gray-600">Total Trips</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-green-600">
              {trips.filter(t => t.type === 'trek').length}
            </div>
            <div className="text-gray-600">Treks</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-orange-600">
              {trips.filter(t => t.type === 'camp').length}
            </div>
            <div className="text-gray-600">Camps</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl font-bold text-blue-600">
              {trips.filter(t => t.type === 'trip').length}
            </div>
            <div className="text-gray-600">Trips</div>
          </div>
        </div>

        {/* Trips List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-2xl font-bold text-gray-900">All Trips</h2>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-600">Loading...</div>
          ) : trips.length === 0 ? (
            <div className="p-8 text-center text-gray-600">
              No trips yet. <Link href="/admin/new" className="text-primary-600 hover:underline">Add your first trip</Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Title</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Location</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Images</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {trips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{trip.title}</div>
                        <div className="text-sm text-gray-500">{trip.duration}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          trip.type === 'trek' ? 'bg-green-100 text-green-800' :
                          trip.type === 'camp' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {trip.type.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{trip.location}</td>
                      <td className="px-6 py-4 font-semibold text-gray-900">₹{trip.price.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <FiImage className="text-gray-400" />
                          <span className="text-sm text-gray-600">{trip.images.length}</span>
                          {trip.videos && trip.videos.length > 0 && (
                            <>
                              <FiVideo className="text-gray-400 ml-2" />
                              <span className="text-sm text-gray-600">{trip.videos.length}</span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Link
                            href={`/admin/edit/${trip.id}`}
                            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          >
                            <FiEdit />
                          </Link>
                          <button
                            onClick={() => handleDelete(trip.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

