# Village Connect 2.0 - Implementation Guide

This document provides a complete roadmap for implementing Village Connect 2.0.

---

## 📋 PHASE 1: FOUNDATION ✅ COMPLETED

### What Was Created

#### 1. Project Structure
- ✅ Vite + React setup
- ✅ Complete folder architecture
- ✅ Package.json with all dependencies
- ✅ Environment configuration

#### 2. Design System
- ✅ CSS Variables system (colors, spacing, typography)
- ✅ Global styles
- ✅ Responsive breakpoints
- ✅ Light/Dark theme support
- ✅ Low-data mode styles

#### 3. Core Configuration
- ✅ Vite config with PWA plugin
- ✅ Supabase configuration
- ✅ Constants file (roles, categories, statuses)
- ✅ Route aliases

#### 4. Context Providers
- ✅ AuthContext (authentication, roles, permissions)
- ✅ AppContext (theme, language, settings, online status)

#### 5. Reusable Components
- ✅ Button component (all variants)
- ✅ Card component
- ✅ OfflineIndicator component

#### 6. Navigation System
- ✅ TopNav (mobile + desktop)
- ✅ BottomNav (mobile)
- ✅ Sidebar (desktop + mobile drawer)
- ✅ Responsive navigation

#### 7. Layouts
- ✅ AuthLayout (for login/register)
- ✅ MainLayout (for authenticated pages)

#### 8. Routing
- ✅ AppRoutes with protected/public routes
- ✅ Route structure for all major sections

#### 9. Auth Pages
- ✅ Welcome page
- ✅ Login page
- ✅ Placeholder files for Register, ForgotPassword

#### 10. PWA Setup
- ✅ Vite PWA plugin configured
- ✅ Manifest configuration
- ✅ Service worker registration
- ✅ iOS meta tags
- ✅ Offline support structure

### Files Created

```
✅ package.json
✅ vite.config.js
✅ index.html
✅ .env.example
✅ .gitignore
✅ README.md
✅ src/main.jsx
✅ src/App.jsx
✅ src/styles/variables.css
✅ src/styles/global.css
✅ src/config/supabase.js
✅ src/config/constants.js
✅ src/contexts/AuthContext.jsx
✅ src/contexts/AppContext.jsx
✅ src/components/common/Button.jsx + .css
✅ src/components/common/Card.jsx + .css
✅ src/components/common/OfflineIndicator.jsx + .css
✅ src/components/navigation/TopNav.jsx + .css
✅ src/components/navigation/BottomNav.jsx + .css
✅ src/components/navigation/Sidebar.jsx + .css
✅ src/layouts/AuthLayout.jsx + .css
✅ src/layouts/MainLayout.jsx + .css
✅ src/routes/AppRoutes.jsx
✅ src/pages/auth/Welcome.jsx + .css
✅ src/pages/auth/Login.jsx
✅ Placeholder files for all major pages
```

---

## 📋 PHASE 2: CORE PAGES & AUTHENTICATION

### Tasks

#### 1. Complete Authentication Pages

**Register.jsx**
```jsx
// Create full registration form
- Full name
- Email
- Phone number
- Password
- Village selection
- Terms acceptance
- Submit to Supabase
- Create profile record
- Navigate to home
```

**ForgotPassword.jsx**
```jsx
// Password reset flow
- Email input
- Send reset link via Supabase
- Confirmation message
- Link to login
```

**AuthForms.css**
```css
// Shared styles for all auth forms
- Form inputs
- Labels
- Error messages
- Success messages
- Form layout
```

#### 2. Create Home Page (Feed)

**Home.jsx**
```jsx
// Community feed page
- Post composer component
- Feed filters (For You, My Village, Nearby, Announcements)
- Post list with infinite scroll
- Like, comment, share actions
- Pull to refresh
```

**Components needed:**
- `PostComposer.jsx` - Create new posts
- `PostCard.jsx` - Display individual posts
- `PostActions.jsx` - Like, comment, share buttons
- `CommentList.jsx` - Display comments
- `FeedFilters.jsx` - Filter tabs

#### 3. Create Profile Page

**Profile.jsx**
```jsx
// User profile page
- Profile header with avatar, name, village
- Verification badge if verified
- Edit profile button (own profile)
- Tabs: Posts, Listings, About
- User's posts
- User's marketplace listings
- User statistics
```

**Components needed:**
- `ProfileHeader.jsx`
- `ProfileTabs.jsx`
- `EditProfileModal.jsx`

#### 4. Create Settings Page

**Settings.jsx**
```jsx
// Settings page
Sections:
- Account settings (name, email, phone)
- Appearance (theme toggle)
- Language (English/Swahili)
- Low-data mode toggle
- Notifications settings
- Privacy settings
- Security (change password)
- About Village Connect
- Logout button
```

#### 5. Create Explore Page

**Explore.jsx**
```jsx
// Explore Kibiri - Service discovery page
- Welcome banner "Explore Kibiri"
- Search bar
- Feature cards grid:
  * Marketplace
  * Book a Boda
  * SACCOs
  * Businesses
  * Jobs
  * Agriculture
  * Events
  * Housing
  * Lost & Found
  * Local Services
  * Health Directory
  * Education
  * Community Polls
- Each card links to its section
- Beautiful icons
- Brief descriptions
```

**Components needed:**
- `ServiceCard.jsx` - Reusable feature card
- `SearchBar.jsx` - Search functionality

#### 6. Create NotFound Page

**NotFound.jsx**
```jsx
// 404 page
- Friendly message
- Link back to home
- Village Connect branding
```

---

## 📋 PHASE 3: MARKETPLACE

### Database Tables Needed

```sql
CREATE TABLE marketplace_products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  village_id UUID REFERENCES villages(id),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  category TEXT NOT NULL,
  condition TEXT,
  images TEXT[], -- Array of image URLs
  location TEXT,
  status TEXT DEFAULT 'active', -- active, sold, deleted
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_marketplace_village ON marketplace_products(village_id);
CREATE INDEX idx_marketplace_category ON marketplace_products(category);
CREATE INDEX idx_marketplace_user ON marketplace_products(user_id);
```

### Pages to Create

#### 1. Marketplace.jsx
```jsx
// Marketplace home page
- Search bar
- Category filters
- Sort options (newest, price low-high, price high-low)
- Product grid/list
- Filter sidebar (desktop)
- Filter modal (mobile)
- Pagination or infinite scroll
```

#### 2. ProductDetails.jsx
```jsx
// Product details page
- Image gallery/carousel
- Product title
- Price in UGX
- Condition
- Description
- Category
- Location
- Seller information
- Seller avatar and name
- Contact seller button
- Share product
- Report product
- Save/favorite button
- Similar products section
```

#### 3. CreateListing.jsx
```jsx
// Create/edit marketplace listing
- Upload photos (multiple)
- Product title
- Description (textarea)
- Price input
- Category select
- Condition select
- Location input
- Submit button
- Preview
- Image compression
- Validation
```

### Components Needed

- `ProductCard.jsx` - Display product in grid
- `ProductGallery.jsx` - Image carousel
- `CategoryFilter.jsx` - Filter by category
- `PriceFilter.jsx` - Filter by price range
- `ContactSellerModal.jsx` - Contact form
- `ImageUploader.jsx` - Multiple image upload
- `SellerCard.jsx` - Seller information

---

## 📋 PHASE 4: BODA BOOKING SYSTEM

### Database Tables Needed

```sql
CREATE TABLE boda_riders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  village_id UUID REFERENCES villages(id),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  motorcycle_registration TEXT,
  motorcycle_photo_url TEXT,
  profile_photo_url TEXT,
  license_number TEXT,
  verification_status TEXT DEFAULT 'pending', -- pending, approved, rejected
  status TEXT DEFAULT 'offline', -- online, offline, busy
  rating DECIMAL(3, 2) DEFAULT 0,
  total_rides INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  verified_at TIMESTAMP
);

CREATE TABLE ride_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES profiles(id),
  rider_id UUID REFERENCES boda_riders(id),
  pickup_location TEXT NOT NULL,
  destination TEXT NOT NULL,
  pickup_lat DECIMAL(10, 8),
  pickup_lng DECIMAL(11, 8),
  destination_lat DECIMAL(10, 8),
  destination_lng DECIMAL(11, 8),
  estimated_fare DECIMAL(10, 2),
  actual_fare DECIMAL(10, 2),
  status TEXT DEFAULT 'pending',
  customer_notes TEXT,
  rider_notes TEXT,
  rating INTEGER,
  review TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  accepted_at TIMESTAMP,
  completed_at TIMESTAMP,
  cancelled_at TIMESTAMP
);
```

### Pages to Create

#### 1. BodaHome.jsx
```jsx
// Boda booking home
- Hero section "Book a Safe Ride"
- Quick book button
- Recent bookings
- Verified riders showcase
- How it works section
- Safety information
```

#### 2. BookRide.jsx
```jsx
// Book a ride interface
- Pickup location input (with GPS option)
- Destination input
- Map showing route (optional, can use Leaflet)
- Available verified riders
- Rider cards with:
  * Photo
  * Name
  * Rating
  * Motorcycle details
  * Verification badge
- Select rider
- Fare estimation
- Additional notes
- Book ride button
- Booking confirmation
```

#### 3. RiderDashboard.jsx
```jsx
// Rider dashboard (for boda riders)
- Online/offline toggle
- Incoming ride requests
- Accept/reject buttons
- Active bookings
- Booking details
- Customer contact
- Complete ride button
- Earnings summary
- Ride history
- Rating display
```

### Components Needed

- `RiderCard.jsx` - Display rider information
- `LocationInput.jsx` - Location picker with GPS
- `RideRequestCard.jsx` - Display ride request
- `RideStatusTracker.jsx` - Track ride status
- `RatingInput.jsx` - Rate rider after ride
- `EarningsCard.jsx` - Display rider earnings

---

## 📋 PHASE 5: SACCO & BUSINESS DIRECTORIES

### Database Tables Needed

```sql
CREATE TABLE saccos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id UUID REFERENCES profiles(id),
  village_id UUID REFERENCES villages(id),
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_photo_url TEXT,
  location TEXT,
  phone TEXT,
  email TEXT,
  verification_status TEXT DEFAULT 'pending',
  membership_requirements TEXT,
  savings_products TEXT[],
  loan_products TEXT[],
  interest_rates JSONB,
  meeting_schedule TEXT,
  established_date DATE,
  total_members INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_user_id UUID REFERENCES profiles(id),
  village_id UUID REFERENCES villages(id),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_photo_url TEXT,
  location TEXT,
  phone TEXT,
  email TEXT,
  website TEXT,
  opening_hours JSONB,
  services TEXT[],
  verification_status TEXT DEFAULT 'pending',
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE business_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Pages to Create

#### 1. SaccoDirectory.jsx
```jsx
// SACCO directory listing
- Search SACCOs
- Filter by location
- SACCO cards with:
  * Logo
  * Name
  * Brief description
  * Location
  * Verification badge
  * Member count
- Click to view details
```

#### 2. SaccoDetails.jsx
```jsx
// SACCO details page
- Cover photo
- Logo
- Name and description
- Verification badge
- Location and contact
- Membership requirements
- Savings products
- Loan products
- Interest rates
- Meeting schedule
- Enquiry button
- Share SACCO
```

#### 3. BusinessDirectory.jsx
```jsx
// Business directory
- Search businesses
- Category filters
- Business cards
- Ratings display
- Verification badges
- Featured businesses
```

#### 4. BusinessDetails.jsx
```jsx
// Business details page
- Business header
- Photos
- Description
- Category
- Location
- Contact information
- Opening hours
- Services offered
- Reviews and ratings
- Leave a review
- Contact business button
```

---

## 📋 PHASE 6: ADDITIONAL SERVICES

### Jobs, Agriculture, Events, Housing

Create similar patterns for:

1. **Jobs**
   - Job listings
   - Job details
   - Application management

2. **Agriculture**
   - Farmer marketplace
   - Produce listings
   - Livestock sales

3. **Events**
   - Community events
   - Event details
   - RSVP functionality

4. **Housing**
   - Rental listings
   - Property details
   - Contact landlord

---

## 📋 PHASE 7: MESSAGING & NOTIFICATIONS

### Database Tables

```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  participant_ids UUID[] NOT NULL,
  last_message TEXT,
  last_message_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES profiles(id),
  content TEXT NOT NULL,
  image_url TEXT,
  read_by UUID[],
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  link TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 📋 PHASE 8: ADMINISTRATION

Create chairman/admin dashboard with:

- Resident management
- Verification workflow
- Content moderation
- Issue tracking
- Emergency management
- Analytics and reports

---

## 🔧 IMMEDIATE NEXT STEPS

### 1. Install Dependencies

```bash
cd village-connect-2.0
npm install
```

### 2. Set Up Supabase

1. Create Supabase project
2. Copy `.env.example` to `.env`
3. Add Supabase credentials
4. Run database migrations (create tables)

### 3. Create Database Tables

Run SQL for:
- profiles
- villages
- posts
- marketplace_products
- boda_riders
- ride_bookings
- saccos
- businesses
- messages
- notifications

### 4. Configure Storage Buckets

Create Supabase storage buckets:
- avatars
- posts
- marketplace
- businesses
- saccos
- boda-riders
- documents

### 5. Set Up RLS Policies

Configure Row Level Security for each table

### 6. Start Development

```bash
npm run dev
```

### 7. Begin Phase 2

Implement core pages (Home, Profile, Settings, Explore)

---

## 📝 Development Checklist

- [ ] Install dependencies
- [ ] Configure Supabase
- [ ] Create database tables
- [ ] Set up storage buckets
- [ ] Configure RLS policies
- [ ] Create auth pages (Register, ForgotPassword)
- [ ] Create Home page (feed)
- [ ] Create Profile page
- [ ] Create Settings page
- [ ] Create Explore page
- [ ] Create Marketplace
- [ ] Create Boda booking
- [ ] Create SACCO directory
- [ ] Create Business directory
- [ ] Create Messaging
- [ ] Create Notifications
- [ ] Create Admin dashboard
- [ ] Test on iOS
- [ ] Test on Android
- [ ] Test offline functionality
- [ ] Optimize performance
- [ ] Deploy to production

---

## 🎯 Success Criteria

- ✅ Fully functional PWA
- ✅ Works on iOS and Android
- ✅ Installs like native app
- ✅ Works offline (basic functionality)
- ✅ Beautiful, consistent UI
- ✅ Fast load times
- ✅ Secure authentication
- ✅ Role-based permissions
- ✅ Real Supabase integration
- ✅ No fake buttons or placeholders
- ✅ Fully tested features

---

**Let's build Village Connect and transform Kibiri's digital future!**

OUR VILLAGE. OUR VOICE. OUR FUTURE.
