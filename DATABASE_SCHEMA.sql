-- Village Connect 2.0 - Supabase Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- VILLAGES TABLE
-- =====================================================
CREATE TABLE villages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  region TEXT,
  district TEXT,
  country TEXT DEFAULT 'Uganda',
  coordinates POINT,
  population INTEGER,
  chairman_id UUID,
  established_date DATE,
  cover_photo_url TEXT,
  status TEXT DEFAULT 'active', -- active, inactive
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default village (Kibiri)
INSERT INTO villages (name, slug, description, region, district, status)
VALUES ('Kibiri', 'kibiri', 'The first Village Connect community', 'Central', 'Wakiso', 'active');

-- =====================================================
-- PROFILES TABLE (extends Supabase auth.users)
-- =====================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  username TEXT UNIQUE,
  phone TEXT,
  avatar_url TEXT,
  bio TEXT,
  village_id UUID REFERENCES villages(id),
  role TEXT DEFAULT 'resident', -- resident, verified_resident, boda_rider, business_owner, sacco_admin, moderator, chairman, village_admin, super_admin
  verified BOOLEAN DEFAULT FALSE,
  verification_requested BOOLEAN DEFAULT FALSE,
  verification_requested_at TIMESTAMP,
  verified_at TIMESTAMP,
  verified_by UUID REFERENCES profiles(id),
  date_of_birth DATE,
  gender TEXT,
  location TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- =====================================================
-- POSTS TABLE (Community Feed)
-- =====================================================
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  content TEXT,
  images TEXT[], -- Array of image URLs
  video_url TEXT,
  post_type TEXT DEFAULT 'regular', -- regular, announcement, emergency
  location TEXT,
  coordinates POINT,
  visibility TEXT DEFAULT 'public', -- public, village, private
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  shares_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published', -- draft, published, deleted, hidden
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_posts_village ON posts(village_id);
CREATE INDEX idx_posts_user ON posts(user_id);
CREATE INDEX idx_posts_created ON posts(created_at DESC);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Posts are viewable by village members"
  ON posts FOR SELECT
  USING (village_id IN (SELECT village_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can create posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts"
  ON posts FOR UPDATE
  USING (auth.uid() = user_id);

-- =====================================================
-- POST LIKES TABLE
-- =====================================================
CREATE TABLE post_likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);

CREATE INDEX idx_post_likes_post ON post_likes(post_id);
CREATE INDEX idx_post_likes_user ON post_likes(user_id);

ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- POST COMMENTS TABLE
-- =====================================================
CREATE TABLE post_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  parent_comment_id UUID REFERENCES post_comments(id) ON DELETE CASCADE,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_comments_post ON post_comments(post_id);
CREATE INDEX idx_comments_user ON post_comments(user_id);

ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- MARKETPLACE PRODUCTS TABLE
-- =====================================================
CREATE TABLE marketplace_products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  currency TEXT DEFAULT 'UGX',
  category TEXT NOT NULL,
  condition TEXT, -- New, Like New, Good, Fair, Used
  images TEXT[] NOT NULL, -- Array of image URLs
  location TEXT,
  coordinates POINT,
  status TEXT DEFAULT 'active', -- active, sold, deleted
  views_count INTEGER DEFAULT 0,
  favorites_count INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_marketplace_village ON marketplace_products(village_id);
CREATE INDEX idx_marketplace_category ON marketplace_products(category);
CREATE INDEX idx_marketplace_user ON marketplace_products(user_id);
CREATE INDEX idx_marketplace_status ON marketplace_products(status);

ALTER TABLE marketplace_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by village members"
  ON marketplace_products FOR SELECT
  USING (status = 'active' AND village_id IN (SELECT village_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can create products"
  ON marketplace_products FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own products"
  ON marketplace_products FOR UPDATE
  USING (auth.uid() = user_id);

-- =====================================================
-- BODA RIDERS TABLE
-- =====================================================
CREATE TABLE boda_riders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  motorcycle_registration TEXT NOT NULL,
  motorcycle_make TEXT,
  motorcycle_color TEXT,
  motorcycle_photo_url TEXT,
  profile_photo_url TEXT NOT NULL,
  license_number TEXT,
  license_photo_url TEXT,
  id_document_url TEXT,
  verification_status TEXT DEFAULT 'pending', -- pending, approved, rejected
  verification_notes TEXT,
  verified_by UUID REFERENCES profiles(id),
  verified_at TIMESTAMP,
  status TEXT DEFAULT 'offline', -- online, offline, busy
  rating DECIMAL(3, 2) DEFAULT 0,
  total_rides INTEGER DEFAULT 0,
  total_earnings DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_boda_riders_village ON boda_riders(village_id);
CREATE INDEX idx_boda_riders_status ON boda_riders(status);
CREATE INDEX idx_boda_riders_verification ON boda_riders(verification_status);

ALTER TABLE boda_riders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Verified riders are viewable by everyone"
  ON boda_riders FOR SELECT
  USING (verification_status = 'approved');

-- =====================================================
-- RIDE BOOKINGS TABLE
-- =====================================================
CREATE TABLE ride_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rider_id UUID REFERENCES boda_riders(id) ON DELETE SET NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  pickup_location TEXT NOT NULL,
  destination TEXT NOT NULL,
  pickup_coordinates POINT,
  destination_coordinates POINT,
  distance_km DECIMAL(10, 2),
  estimated_fare DECIMAL(10, 2),
  actual_fare DECIMAL(10, 2),
  payment_method TEXT, -- cash, mobile_money
  payment_status TEXT DEFAULT 'pending',
  status TEXT DEFAULT 'pending', -- pending, accepted, rejected, rider_arriving, in_progress, completed, cancelled
  customer_notes TEXT,
  rider_notes TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  cancellation_reason TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  accepted_at TIMESTAMP,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  cancelled_at TIMESTAMP
);

CREATE INDEX idx_bookings_customer ON ride_bookings(customer_id);
CREATE INDEX idx_bookings_rider ON ride_bookings(rider_id);
CREATE INDEX idx_bookings_status ON ride_bookings(status);

ALTER TABLE ride_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings"
  ON ride_bookings FOR SELECT
  USING (auth.uid() = customer_id OR auth.uid() IN (SELECT user_id FROM boda_riders WHERE id = rider_id));

-- =====================================================
-- SACCOS TABLE
-- =====================================================
CREATE TABLE saccos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id UUID REFERENCES profiles(id),
  village_id UUID REFERENCES villages(id) NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_photo_url TEXT,
  location TEXT,
  phone TEXT,
  email TEXT,
  website TEXT,
  verification_status TEXT DEFAULT 'pending',
  verified_by UUID REFERENCES profiles(id),
  verified_at TIMESTAMP,
  membership_requirements TEXT,
  savings_products JSONB,
  loan_products JSONB,
  interest_rates JSONB,
  meeting_schedule TEXT,
  meeting_location TEXT,
  established_date DATE,
  total_members INTEGER DEFAULT 0,
  registration_number TEXT,
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_saccos_village ON saccos(village_id);
CREATE INDEX idx_saccos_verification ON saccos(verification_status);

ALTER TABLE saccos ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- BUSINESSES TABLE
-- =====================================================
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_user_id UUID REFERENCES profiles(id),
  village_id UUID REFERENCES villages(id) NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  cover_photo_url TEXT,
  photos TEXT[],
  location TEXT,
  coordinates POINT,
  phone TEXT,
  email TEXT,
  website TEXT,
  opening_hours JSONB,
  services TEXT[],
  verification_status TEXT DEFAULT 'pending',
  verified_by UUID REFERENCES profiles(id),
  verified_at TIMESTAMP,
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_businesses_village ON businesses(village_id);
CREATE INDEX idx_businesses_category ON businesses(category);
CREATE INDEX idx_businesses_verification ON businesses(verification_status);

ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- BUSINESS REVIEWS TABLE
-- =====================================================
CREATE TABLE business_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  photos TEXT[],
  verified_purchase BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(business_id, user_id)
);

CREATE INDEX idx_reviews_business ON business_reviews(business_id);

ALTER TABLE business_reviews ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- JOBS TABLE
-- =====================================================
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  job_type TEXT, -- full-time, part-time, casual, internship
  salary_min DECIMAL(10, 2),
  salary_max DECIMAL(10, 2),
  salary_period TEXT, -- hourly, daily, weekly, monthly
  location TEXT,
  requirements TEXT[],
  responsibilities TEXT[],
  application_method TEXT, -- phone, email, in_person
  contact_phone TEXT,
  contact_email TEXT,
  application_deadline DATE,
  status TEXT DEFAULT 'active', -- active, filled, closed
  views_count INTEGER DEFAULT 0,
  applications_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_jobs_village ON jobs(village_id);
CREATE INDEX idx_jobs_category ON jobs(category);
CREATE INDEX idx_jobs_status ON jobs(status);

ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- AGRICULTURE LISTINGS TABLE
-- =====================================================
CREATE TABLE agriculture_listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  farmer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL, -- crops, vegetables, fruits, livestock, poultry, fish, seeds, equipment, services
  price DECIMAL(10, 2),
  unit TEXT, -- kg, bag, piece, etc
  quantity TEXT,
  images TEXT[],
  location TEXT,
  harvest_date DATE,
  availability TEXT,
  organic BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'available', -- available, sold
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_agriculture_village ON agriculture_listings(village_id);
CREATE INDEX idx_agriculture_category ON agriculture_listings(category);

ALTER TABLE agriculture_listings ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- EVENTS TABLE
-- =====================================================
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organizer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL, -- meeting, sports, celebration, training, community_project
  event_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  location TEXT NOT NULL,
  coordinates POINT,
  cover_photo_url TEXT,
  max_attendees INTEGER,
  attendees_count INTEGER DEFAULT 0,
  registration_required BOOLEAN DEFAULT FALSE,
  registration_deadline DATE,
  contact_phone TEXT,
  contact_person TEXT,
  status TEXT DEFAULT 'upcoming', -- upcoming, ongoing, completed, cancelled
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_events_village ON events(village_id);
CREATE INDEX idx_events_date ON events(event_date);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- EVENT ATTENDEES TABLE
-- =====================================================
CREATE TABLE event_attendees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  status TEXT DEFAULT 'attending', -- attending, maybe, not_attending
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(event_id, user_id)
);

-- =====================================================
-- HOUSING LISTINGS TABLE
-- =====================================================
CREATE TABLE housing_listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  listing_type TEXT NOT NULL, -- house, room, apartment, land
  property_type TEXT, -- rental, sale
  price DECIMAL(10, 2) NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  size_sqm DECIMAL(10, 2),
  furnished BOOLEAN DEFAULT FALSE,
  amenities TEXT[],
  images TEXT[],
  location TEXT NOT NULL,
  coordinates POINT,
  available_from DATE,
  status TEXT DEFAULT 'available', -- available, rented, sold
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_housing_village ON housing_listings(village_id);
CREATE INDEX idx_housing_type ON housing_listings(listing_type);

ALTER TABLE housing_listings ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- EMERGENCY REPORTS TABLE
-- =====================================================
CREATE TABLE emergency_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  village_id UUID REFERENCES villages(id) NOT NULL,
  emergency_type TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  coordinates POINT,
  photo_url TEXT,
  severity TEXT DEFAULT 'medium', -- low, medium, high, critical
  status TEXT DEFAULT 'submitted', -- submitted, under_review, assigned, in_progress, resolved, rejected
  status_notes TEXT,
  assigned_to UUID REFERENCES profiles(id),
  resolved_by UUID REFERENCES profiles(id),
  resolved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_emergency_village ON emergency_reports(village_id);
CREATE INDEX idx_emergency_status ON emergency_reports(status);
CREATE INDEX idx_emergency_created ON emergency_reports(created_at DESC);

ALTER TABLE emergency_reports ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- CONVERSATIONS TABLE
-- =====================================================
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  participant_ids UUID[] NOT NULL,
  last_message TEXT,
  last_message_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_conversations_participants ON conversations USING GIN(participant_ids);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- MESSAGES TABLE
-- =====================================================
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  read_by UUID[],
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_created ON messages(created_at DESC);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- NOTIFICATIONS TABLE
-- =====================================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  link TEXT,
  image_url TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to relevant tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_marketplace_updated_at BEFORE UPDATE ON marketplace_products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_businesses_updated_at BEFORE UPDATE ON businesses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- STORAGE BUCKETS (Run in Supabase Dashboard)
-- =====================================================
-- Create these buckets in Supabase Storage:
-- - avatars (public)
-- - posts (public)
-- - marketplace (public)
-- - businesses (public)
-- - saccos (public)
-- - boda-riders (private, only for verification)
-- - documents (private)
-- - agriculture (public)
-- - housing (public)
-- - lost-found (public)

-- =====================================================
-- INITIAL DATA
-- =====================================================

-- You can insert test data here or via the application

-- =====================================================
-- END OF SCHEMA
-- =====================================================


-- =====================================================
-- PHASE 7: ADMINISTRATION TABLES
-- =====================================================

-- Content Reports Table
CREATE TABLE content_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  reported_user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  content_type TEXT NOT NULL, -- post, product, comment, user, message
  content_id UUID NOT NULL,
  content_preview TEXT,
  reason TEXT NOT NULL, -- spam, inappropriate, harassment, fake, other
  description TEXT,
  status TEXT DEFAULT 'pending', -- pending, reviewed, approved, removed
  reviewed_at TIMESTAMP,
  reviewed_by UUID REFERENCES profiles(id),
  reviewer_notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reports_status ON content_reports(status);
CREATE INDEX idx_reports_reporter ON content_reports(reporter_id);
CREATE INDEX idx_reports_reported ON content_reports(reported_user_id);
CREATE INDEX idx_reports_created ON content_reports(created_at DESC);

ALTER TABLE content_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all reports"
  ON content_reports FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('admin', 'moderator', 'village_admin')
    )
  );

CREATE POLICY "Users can create reports"
  ON content_reports FOR INSERT
  WITH CHECK (auth.uid() = reporter_id);

-- Emergency Alerts Table
CREATE TABLE emergency_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  severity TEXT DEFAULT 'medium', -- low, medium, high
  target_audience TEXT DEFAULT 'all', -- all, village
  village_id UUID REFERENCES villages(id),
  sender_id UUID REFERENCES profiles(id) NOT NULL,
  sent_count INTEGER DEFAULT 0,
  read_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_alerts_severity ON emergency_alerts(severity);
CREATE INDEX idx_alerts_village ON emergency_alerts(village_id);
CREATE INDEX idx_alerts_created ON emergency_alerts(created_at DESC);

ALTER TABLE emergency_alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view alerts"
  ON emergency_alerts FOR SELECT
  USING (
    target_audience = 'all' 
    OR village_id IN (SELECT village_id FROM profiles WHERE id = auth.uid())
  );

CREATE POLICY "Admins can create alerts"
  ON emergency_alerts FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('admin', 'moderator', 'village_admin')
    )
  );

-- Notifications Table
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL, -- like, comment, message, alert, verification, etc
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  data JSONB,
  read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- User Activity Log Table (for analytics)
CREATE TABLE user_activity_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  activity_type TEXT NOT NULL, -- login, post, comment, purchase, search, etc
  activity_data JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_activity_user ON user_activity_log(user_id);
CREATE INDEX idx_activity_type ON user_activity_log(activity_type);
CREATE INDEX idx_activity_created ON user_activity_log(created_at DESC);

ALTER TABLE user_activity_log ENABLE ROW LEVEL SECURITY;

-- Only admins can view activity logs
CREATE POLICY "Admins can view activity logs"
  ON user_activity_log FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('admin', 'super_admin')
    )
  );

-- Verification Requests Table
CREATE TABLE verification_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  request_type TEXT NOT NULL, -- resident, business, boda_rider, etc
  documents JSONB, -- Array of document URLs and metadata
  reason TEXT,
  status TEXT DEFAULT 'pending', -- pending, approved, rejected
  reviewed_at TIMESTAMP,
  reviewed_by UUID REFERENCES profiles(id),
  reviewer_notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_verification_status ON verification_requests(status);
CREATE INDEX idx_verification_user ON verification_requests(user_id);
CREATE INDEX idx_verification_created ON verification_requests(created_at DESC);

ALTER TABLE verification_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own verification requests"
  ON verification_requests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create verification requests"
  ON verification_requests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all verification requests"
  ON verification_requests FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('admin', 'moderator', 'village_admin')
    )
  );

CREATE POLICY "Admins can update verification requests"
  ON verification_requests FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('admin', 'moderator', 'village_admin')
    )
  );

-- =====================================================
-- ADMIN HELPER FUNCTIONS
-- =====================================================

-- Function to update profile last_seen_at
CREATE OR REPLACE FUNCTION update_last_seen()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE profiles 
  SET updated_at = NOW()
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to log user activity
CREATE TRIGGER log_user_activity
  AFTER INSERT ON user_activity_log
  FOR EACH ROW
  EXECUTE FUNCTION update_last_seen();

-- Function to handle content report actions
CREATE OR REPLACE FUNCTION handle_content_removal(
  report_id UUID,
  content_type TEXT,
  content_id UUID
)
RETURNS BOOLEAN AS $$
BEGIN
  -- Mark content as deleted/hidden based on type
  CASE content_type
    WHEN 'post' THEN
      UPDATE posts SET status = 'hidden' WHERE id = content_id;
    WHEN 'product' THEN
      UPDATE marketplace_products SET status = 'hidden' WHERE id = content_id;
    WHEN 'comment' THEN
      DELETE FROM post_comments WHERE id = content_id;
  END CASE;
  
  -- Update report status
  UPDATE content_reports 
  SET status = 'removed', 
      reviewed_at = NOW()
  WHERE id = report_id;
  
  RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
