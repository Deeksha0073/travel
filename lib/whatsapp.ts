export const generateWhatsAppLink = (
  phone: string,
  message: string
): string => {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phone}?text=${encodedMessage}`
}

export const createBookingMessage = (
  tripTitle: string,
  userName: string,
  participants: number,
  preferredDate: string,
  userPhone: string,
  userEmail: string,
  message?: string
): string => {
  return `Hello! I'm interested in booking:

🏔️ Trip: ${tripTitle}
👤 Name: ${userName}
👥 Participants: ${participants}
📅 Preferred Date: ${preferredDate}
📱 Phone: ${userPhone}
📧 Email: ${userEmail}
${message ? `\n💬 Message: ${message}` : ''}

Please let me know about availability and next steps.`
}

export const createInquiryMessage = (
  userName: string,
  userPhone: string,
  userEmail: string,
  message: string,
  tripTitle?: string
): string => {
  return `Hello! I have an inquiry:

${tripTitle ? `🏔️ Trip: ${tripTitle}\n` : ''}👤 Name: ${userName}
📱 Phone: ${userPhone}
📧 Email: ${userEmail}
💬 Message: ${message}

Please get back to me with more information.`
}

// Default WhatsApp number - should be configured in environment variables
export const DEFAULT_WHATSAPP_NUMBER = '919876543210' // Replace with actual number

