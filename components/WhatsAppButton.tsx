'use client'

import { FiMessageCircle } from 'react-icons/fi'
import { generateWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from '@/lib/whatsapp'

export default function WhatsAppButton() {
  const handleClick = () => {
    const message = encodeURIComponent('Hello! I have a question about your trips.')
    const whatsappLink = generateWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, message)
    window.open(whatsappLink, '_blank')
  }

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Contact us on WhatsApp"
    >
      <FiMessageCircle className="text-2xl" />
      <span className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Chat with us
      </span>
    </button>
  )
}

