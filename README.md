# Village Connect 2.0

**OUR VILLAGE. OUR VOICE. OUR FUTURE.**

A comprehensive Progressive Web App (PWA) designed to be the digital home of Kibiri, Uganda, bringing together residents, village leaders, businesses, and community organizations under one platform.

---

## 🌟 Project Vision

Village Connect is more than a social media application. It combines:

- Community social networking
- Digital village administration
- Local marketplace
- Boda boda booking system
- SACCO directory
- Business directory
- Jobs and opportunities
- Agricultural marketplace
- Community messaging
- Emergency reporting
- Local services and public information

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account (for backend)

### Installation

1. **Clone the repository**
   ```bash
   cd village-connect-2.0
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
village-connect-2.0/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── common/        # Buttons, Cards, Inputs, etc.
│   │   ├── auth/          # Authentication components
│   │   ├── feed/          # Community feed components
│   │   ├── marketplace/   # Marketplace components
│   │   ├── boda/          # Boda booking components
│   │   ├── sacco/         # SACCO components
│   │   ├── business/      # Business directory components
│   │   ├── navigation/    # Navigation components
│   │   └── ...
│   ├── pages/             # Page components
│   │   ├── auth/          # Login, Register, etc.
│   │   ├── marketplace/   # Marketplace pages
│   │   ├── boda/          # Boda pages
│   │   └── ...
│   ├── layouts/           # Layout components
│   ├── contexts/          # React Context providers
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API and business logic
│   ├── utils/             # Utility functions
│   ├── config/            # Configuration files
│   ├── styles/            # Global styles and CSS
│   ├── assets/            # Images, icons, etc.
│   ├── routes/            # Routing configuration
│   ├── App.jsx            # Main App component
│   └── main.jsx           # Entry point
├── public/                # Static assets
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies
└── README.md              # This file
```

---

## 🎨 Design System

### Color Palette

- **Primary**: Deep Forest Green (#1B5E20)
- **Secondary**: Emerald Green (#00C853)
- **Background**: Warm Off-White (#FAF8F5)
- **Surface**: White (#FFFFFF)
- **Text Primary**: Dark Charcoal (#212121)
- **Error/Emergency**: Red (#F44336)
- **Success**: Green (#4CAF50)
- **Warning**: Orange (#FF9800)

### Typography

- **Font Family**: System fonts (iOS, Android, Windows native)
- **Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Responsive sizing**: Adapts from 14px (mobile) to 18px (desktop)

### Component Library

- Buttons (primary, secondary, outline, ghost, danger)
- Cards (with hover effects)
- Forms and inputs
- Navigation (top nav, bottom nav, sidebar)
- Modals and dialogs
- Toast notifications
- Skeleton loaders

---

## 🔐 Authentication & Authorization

### User Roles

1. **Resident** - Basic community member
2. **Verified Resident** - Approved by administrators
3. **Boda Rider** - Registered motorcycle taxi operator
4. **Business Owner** - Registered business operator
5. **SACCO Administrator** - Manages SACCO profile
6. **Community Moderator** - Content moderation
7. **Village Chairman** - Full administrative access
8. **Village Administrator** - Administrative access
9. **Super Administrator** - Platform-wide control

### Security Features

- Supabase Row Level Security (RLS)
- Protected routes
- Role-based permissions
- Secure file uploads
- Input validation
- Rate limiting

---

## 📱 PWA Features

### Progressive Web App Capabilities

- **Installable** on iOS, Android, and desktop
- **Offline support** with service workers
- **Push notifications** (future)
- **Background sync** (future)
- **Add to Home Screen**
- **Standalone display mode**
- **Fast loading** with code splitting
- **Optimized assets** for low-data mode

### Browser Support

- ✅ Chrome (Android, Desktop)
- ✅ Safari (iOS, macOS)
- ✅ Edge (Desktop)
- ✅ Firefox (Desktop)
- ⚠️ Note: Some PWA features have limited support on iOS Safari

---

## 🗂️ Main Features

### 1. Community Feed (Home)
- Post text, images, and videos
- Comments and reactions
- Community announcements
- Feed filters (For You, My Village, Nearby, Announcements)

### 2. Explore Kibiri
- Central hub for all services
- Marketplace
- Boda booking
- SACCOs
- Businesses
- Jobs
- Agriculture
- Events
- Housing
- Emergency Centre

### 3. Marketplace
- Buy and sell locally
- Product categories
- Image uploads
- Seller profiles
- Contact sellers
- Saved listings

### 4. Boda Boda Booking
- Book verified riders
- Ride tracking
- Fare estimation
- Rider ratings
- Ride history

### 5. SACCO Directory
- Find local savings cooperatives
- Membership information
- Savings and loan products
- Contact SACCOs

### 6. Business Directory
- Discover local businesses
- Business profiles
- Reviews and ratings
- Contact information

### 7. Jobs & Opportunities
- Local employment listings
- Casual labor
- Internships
- Application management

### 8. Agriculture Hub
- Farmers marketplace
- Livestock listings
- Agricultural equipment
- Produce categories

### 9. Emergency Centre
- Report emergencies
- Track submission status
- Emergency contacts
- Administrator responses

### 10. Village Administration
- Resident management
- Issue tracking
- Content moderation
- Analytics dashboard

---

## 🌍 Multi-Village Architecture

Village Connect is designed to expand beyond Kibiri:

- Each village has its own community
- Separate marketplaces, riders, businesses
- Independent administrators
- Shared platform infrastructure
- Scalable database design

---

## 💾 Database Schema

### Core Tables (Supabase)

```sql
-- profiles (user profiles)
-- posts (community feed)
-- marketplace_products
-- boda_riders
-- ride_bookings
-- saccos
-- businesses
-- jobs
-- agriculture_listings
-- events
-- housing_listings
-- emergency_reports
-- messages
-- notifications
-- villages
```

*Note: Full database migration scripts will be provided in a separate SQL file.*

---

## 🔧 Configuration

### Supabase Setup

1. Create a new Supabase project
2. Run the database migrations (see `/supabase/migrations/`)
3. Configure storage buckets:
   - `avatars`
   - `posts`
   - `marketplace`
   - `businesses`
   - `saccos`
   - `boda-riders`
   - `documents`

4. Set up Row Level Security policies
5. Configure authentication providers

### Environment Variables

Required variables in `.env`:

```bash
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_APP_NAME=Village Connect
VITE_DEFAULT_VILLAGE=Kibiri
```

---

## 🚦 Development Phases

### ✅ Phase 1: Foundation (COMPLETED)
- Project setup
- Design system
- Authentication
- Core contexts
- Navigation structure

### 🔄 Phase 2: Core Features (IN PROGRESS)
- Home feed
- User profiles
- Explore page
- Settings

### 📋 Phase 3: Marketplace
- Product listings
- Create/edit listings
- Product details
- Seller profiles

### 📋 Phase 4: Boda Booking
- Rider registration
- Booking interface
- Ride management
- Rider dashboard

### 📋 Phase 5: Community Services
- SACCO directory
- Business directory
- Jobs board
- Agriculture hub

### 📋 Phase 6: Administration
- Chairman dashboard
- Resident management
- Issue tracking
- Content moderation

### 📋 Phase 7: Advanced Features
- Messaging system
- Notifications
- Emergency centre
- Events management

### 📋 Phase 8: Polish & Deploy
- Performance optimization
- PWA enhancements
- Testing
- Production deployment

---

## 📱 Mobile Optimization

### iOS Considerations
- Safe area insets for notches
- Add to Home Screen instructions
- iOS-specific meta tags
- Touch gestures
- Safari compatibility

### Android Considerations
- Material Design principles
- Chrome PWA features
- Install prompts
- Splash screens

### Low-Data Mode
- Reduced animations
- Image lazy loading
- Optimized API calls
- Cached static assets

---

## 🤝 Contributing

This is a community-focused project. Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

Copyright © 2024 Village Connect. All rights reserved.

---

## 📞 Contact & Support

For questions, issues, or suggestions:
- Email: support@villageconnect.ug (placeholder)
- Community: Village Connect user group

---

## 🙏 Acknowledgments

Built for the people of Kibiri, Uganda, with the vision of connecting communities and building a digital future together.

**OUR VILLAGE. OUR VOICE. OUR FUTURE.**

---

## 📝 Next Steps

1. **Install dependencies**: `npm install`
2. **Configure Supabase**: Add your credentials to `.env`
3. **Run database migrations**: Set up Supabase tables
4. **Start development server**: `npm run dev`
5. **Begin Phase 2 development**: Core features implementation

---

*Last updated: 2024*
# VN
