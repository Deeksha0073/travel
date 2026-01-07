'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Trip } from '@/types'
import { getTripById, updateTrip } from '@/lib/data'
import { FiArrowLeft, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'
import Link from 'next/link'

export default function EditTripPage() {
  const router = useRouter()
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<Partial<Trip>>({})

  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth')
    if (adminAuth !== 'true') {
      router.push('/admin')
      return
    }

    if (params.id) {
      const trip = getTripById(params.id as string)
      if (trip) {
        setFormData({
          ...trip,
          highlights: trip.highlights.length > 0 ? trip.highlights : [''],
          itinerary: trip.itinerary.length > 0 ? trip.itinerary : [''],
          included: trip.included.length > 0 ? trip.included : [''],
          excluded: trip.excluded.length > 0 ? trip.excluded : [''],
          images: trip.images.length > 0 ? trip.images : [''],
          videos: trip.videos && trip.videos.length > 0 ? trip.videos : [''],
        })
      } else {
        toast.error('Trip not found')
        router.push('/admin')
      }
      setLoading(false)
    }
  }, [params.id, router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const updatedTrip: Partial<Trip> = {
        ...formData,
        highlights: formData.highlights!.filter(h => h.trim() !== ''),
        itinerary: formData.itinerary!.filter(i => i.trim() !== ''),
        included: formData.included!.filter(i => i.trim() !== ''),
        excluded: formData.excluded!.filter(e => e.trim() !== ''),
        images: formData.images!.filter(img => img.trim() !== ''),
        videos: formData.videos?.filter(v => v.trim() !== '') || [],
        updatedAt: new Date().toISOString(),
      }

      updateTrip(params.id as string, updatedTrip)
      toast.success('Trip updated successfully!')
      router.push('/admin')
    } catch (error) {
      toast.error('Error updating trip')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  const addArrayItem = (field: keyof Trip, value: string = '') => {
    setFormData({
      ...formData,
      [field]: [...(formData[field] as string[]), value],
    })
  }

  const updateArrayItem = (field: keyof Trip, index: number, value: string) => {
    const array = [...(formData[field] as string[])]
    array[index] = value
    setFormData({ ...formData, [field]: array })
  }

  const removeArrayItem = (field: keyof Trip, index: number) => {
    const array = [...(formData[field] as string[])]
    array.splice(index, 1)
    setFormData({ ...formData, [field]: array })
  }

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/admin"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6"
        >
          <FiArrowLeft />
          <span>Back to Dashboard</span>
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Trip</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type *</label>
                <select
                  required
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Trip['type'] })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="trek">Trek</option>
                  <option value="camp">Camp</option>
                  <option value="trip">Trip</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  required
                  value={formData.location || ''}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Duration *</label>
                <input
                  type="text"
                  required
                  value={formData.duration || ''}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g., 7 Days"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Difficulty *</label>
                <select
                  required
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as Trip['difficulty'] })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Challenging">Challenging</option>
                  <option value="Extreme">Extreme</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price (₹) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.price || 0}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Min Participants *</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.minParticipants || 1}
                  onChange={(e) => setFormData({ ...formData, minParticipants: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Max Participants *</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.maxParticipants || 15}
                  onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
              <textarea
                required
                rows={4}
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Highlights */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Highlights</label>
              {formData.highlights!.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={highlight}
                    onChange={(e) => updateArrayItem('highlights', index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter highlight"
                  />
                  <button
                    type="button"
                    onClick={() => removeArrayItem('highlights', index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <FiX />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('highlights')}
                className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
              >
                + Add Highlight
              </button>
            </div>

            {/* Images */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Image URLs</label>
              {formData.images!.map((image, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => updateArrayItem('images', index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="https://example.com/image.jpg"
                  />
                  <button
                    type="button"
                    onClick={() => removeArrayItem('images', index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <FiX />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('images')}
                className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
              >
                + Add Image URL
              </button>
            </div>

            {/* Itinerary */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Itinerary</label>
              {formData.itinerary!.map((item, index) => (
                <div key={index} className="flex items-center space-x-2 mb-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateArrayItem('itinerary', index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Day X: Description"
                  />
                  <button
                    type="button"
                    onClick={() => removeArrayItem('itinerary', index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <FiX />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('itinerary')}
                className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
              >
                + Add Itinerary Item
              </button>
            </div>

            {/* Included/Excluded */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Included</label>
                {formData.included!.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateArrayItem('included', index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('included', index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiX />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('included')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
                >
                  + Add Item
                </button>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Excluded</label>
                {formData.excluded!.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => updateArrayItem('excluded', index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('excluded', index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiX />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('excluded')}
                  className="text-primary-600 hover:text-primary-700 text-sm font-semibold"
                >
                  + Add Item
                </button>
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

