'use client'

import { useState } from 'react'
import { FiX, FiPhone, FiMail, FiUser, FiMessageSquare } from 'react-icons/fi'
import { Trip } from '@/types'
import { createInquiryMessage, generateWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from '@/lib/whatsapp'
import toast from 'react-hot-toast'

interface InquiryModalProps {
  trip?: Trip
  onClose: () => void
}

export default function InquiryModal({ trip, onClose }: InquiryModalProps) {
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    userPhone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.userName || !formData.userEmail || !formData.userPhone || !formData.message) {
      toast.error('Please fill in all required fields')
      return
    }

    const message = createInquiryMessage(
      formData.userName,
      formData.userPhone,
      formData.userEmail,
      formData.message,
      trip?.title
    )

    const whatsappLink = generateWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, message)
    window.open(whatsappLink, '_blank')
    
    toast.success('Opening WhatsApp...')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {trip ? `Inquiry about ${trip.title}` : 'General Inquiry'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <FiUser className="inline mr-2" />
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.userName}
              onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter your full name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FiMail className="inline mr-2" />
                Email *
              </label>
              <input
                type="email"
                required
                value={formData.userEmail}
                onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FiPhone className="inline mr-2" />
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={formData.userPhone}
                onChange={(e) => setFormData({ ...formData, userPhone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <FiMessageSquare className="inline mr-2" />
              Your Message *
            </label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Tell us about your inquiry, questions, or requirements..."
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Send via WhatsApp
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center">
            By clicking "Send via WhatsApp", you'll be redirected to WhatsApp to send your inquiry.
          </p>
        </form>
      </div>
    </div>
  )
}

