# Quick Start Guide

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:3000`

## 🔐 Admin Access

- **URL**: `/admin`
- **Password**: `admin123`

## 📱 WhatsApp Configuration

To set your WhatsApp number:

1. Open `lib/whatsapp.ts`
2. Find `DEFAULT_WHATSAPP_NUMBER`
3. Replace `919876543210` with your number (format: country code + number, no + or spaces)
   - Example: `919876543210` for Indian number +91 98765 43210

## ✨ Key Features

### For Users:
- Browse trips, treks, and camps
- View detailed trip information
- Book trips via WhatsApp
- Make inquiries via WhatsApp
- View photo gallery

### For Admins:
- Add new trips with photos/videos
- Edit existing trips
- Delete trips
- View statistics

## 📝 Adding Your First Trip

1. Go to `/admin` and login
2. Click "Add New Trip"
3. Fill in all required fields:
   - Title, Type, Location, Duration
   - Price, Difficulty, Group size
   - Description, Highlights
   - Images (URLs)
   - Itinerary, Included/Excluded items
4. Click "Add Trip"

## 🎨 Customization

### Change Colors:
Edit `tailwind.config.js` - modify the `primary` and `accent` color values

### Change Fonts:
Edit `app/globals.css` - modify the Google Fonts import

### Add More Default Trips:
Edit `lib/data.ts` - add more trips to the `getDefaultTrips()` function

## 🐛 Troubleshooting

**Issue**: Images not loading
- Make sure image URLs are valid and accessible
- Check browser console for CORS errors

**Issue**: WhatsApp not opening
- Verify WhatsApp number format (no +, spaces, or dashes)
- Make sure you have WhatsApp installed

**Issue**: Changes not saving
- Check browser console for errors
- Verify localStorage is enabled in your browser

## 📦 Production Checklist

Before deploying to production:

- [ ] Replace localStorage with a real database
- [ ] Implement proper authentication
- [ ] Add image upload functionality
- [ ] Configure environment variables
- [ ] Set up proper error handling
- [ ] Add analytics
- [ ] Test on multiple devices
- [ ] Optimize images
- [ ] Set up SSL certificate

## 🆘 Need Help?

Check the main README.md for more detailed information.

