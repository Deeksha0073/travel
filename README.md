# Adventure Travel Website

A modern, beautiful travel website similar to IndianHikes, built with Next.js, TypeScript, and Tailwind CSS. Features an admin panel for managing trips, treks, and camps, with WhatsApp integration for bookings and inquiries.

## Features

### User Features
- 🏔️ **Beautiful Homepage** - Stunning hero section with featured adventures
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Modern UI/UX** - Clean, attractive interface with smooth animations
- 🗺️ **Trip Listings** - Browse trips, treks, and camps with filters
- 📸 **Gallery** - View beautiful photos from all adventures
- 🔍 **Trip Details** - Comprehensive trip pages with images, itinerary, and pricing
- 💬 **WhatsApp Integration** - Direct booking and inquiry via WhatsApp
- 📝 **Contact & About** - Learn more about the company

### Admin Features
- 🔐 **Admin Dashboard** - Secure admin panel (password: `admin123`)
- ➕ **Add Trips** - Create new trips, treks, or camps with photos/videos
- ✏️ **Edit Trips** - Update existing trip details
- 🗑️ **Delete Trips** - Remove trips from the website
- 📊 **Statistics** - View counts of trips, treks, and camps
- 🖼️ **Media Management** - Add multiple images and videos per trip

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Notifications**: React Hot Toast
- **Storage**: LocalStorage (for demo - replace with database in production)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Admin Access

- Go to `/admin`
- Password: `admin123`
- After login, you can add, edit, and delete trips

## Project Structure

```
├── app/
│   ├── admin/          # Admin dashboard and management
│   ├── trips/          # Trip listing and detail pages
│   ├── treks/          # Trek listing page
│   ├── camps/          # Camp listing page
│   ├── gallery/        # Photo gallery
│   ├── contact/        # Contact page
│   ├── about/          # About page
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Homepage
├── components/         # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── TripCard.tsx
│   ├── BookingModal.tsx
│   └── InquiryModal.tsx
├── lib/                # Utility functions
│   ├── data.ts         # Data management
│   └── whatsapp.ts     # WhatsApp integration
└── types/              # TypeScript types
```

## WhatsApp Integration

The website integrates with WhatsApp for bookings and inquiries:

1. **Booking Flow**: Users fill out booking form → Redirected to WhatsApp with pre-filled message
2. **Inquiry Flow**: Users fill out inquiry form → Redirected to WhatsApp with inquiry details

To configure WhatsApp number:
- Edit `lib/whatsapp.ts`
- Update `DEFAULT_WHATSAPP_NUMBER` with your WhatsApp number (format: country code + number, e.g., `919876543210`)

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
- Primary colors: Used for buttons, links, and accents
- Accent colors: Used for highlights

### Default Trips
Edit `lib/data.ts` to modify default trips or change data source.

### Images
Currently using Unsplash placeholder images. Replace with your own images:
- Update image URLs in trip data
- Or configure image upload functionality

## Production Deployment

### Before Deploying:

1. **Replace LocalStorage with Database**:
   - Current implementation uses localStorage (client-side only)
   - Replace with a proper database (PostgreSQL, MongoDB, etc.)
   - Create API routes in `app/api/` for data operations

2. **Add Authentication**:
   - Implement proper admin authentication
   - Use NextAuth.js or similar solution
   - Add user authentication if needed

3. **Image Upload**:
   - Implement image upload functionality
   - Use services like Cloudinary, AWS S3, or Vercel Blob
   - Update admin forms to support file uploads

4. **Environment Variables**:
   - Create `.env.local` file
   - Add database connection strings
   - Add API keys
   - Add WhatsApp number

5. **Security**:
   - Add rate limiting
   - Implement CSRF protection
   - Validate and sanitize all inputs
   - Add proper error handling

### Deploy Options:

- **Vercel** (Recommended for Next.js):
  ```bash
  npm install -g vercel
  vercel
  ```

- **Netlify**: Connect your GitHub repository

- **Other Platforms**: Follow Next.js deployment guides

## Features to Add (Future Enhancements)

- [ ] User authentication and accounts
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Blog section
- [ ] Reviews and ratings
- [ ] Social media integration
- [ ] Multi-language support
- [ ] Advanced search and filters
- [ ] Calendar/availability system
- [ ] Booking management system
- [ ] Analytics dashboard

## License

This project is open source and available for use.

## Support

For issues or questions, please contact the development team.

---

Built with ❤️ for adventure enthusiasts!

