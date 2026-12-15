-- Kibiri Connect - Sample Data for Testing
-- Run this AFTER DATABASE_SCHEMA_CLEAN.sql to populate with sample data

-- Sample Users will be created through Supabase Auth
-- But we can insert sample profiles, posts, and products

-- Sample Posts (Community Feed)
INSERT INTO posts (user_id, village_id, content, post_type, status, created_at) VALUES
-- Note: Replace user_id with actual user IDs after user registration
-- For now, these are placeholder UUID values
(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'), 
 'Webale nyo banange! Welcome to our new Kibiri Connect platform. Let us stay connected and support each other! 🙏🇺🇬', 
 'announcement', 'published', NOW() - INTERVAL '2 hours'),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'), 
 'Looking for fresh cassava and sweet potatoes. Who has some for sale? Good price guaranteed! Call me on 0772123456', 
 'regular', 'published', NOW() - INTERVAL '5 hours'),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'), 
 'Village meeting this Saturday at 2PM near the well. All residents please attend. We will discuss the new road project. 🏘️', 
 'announcement', 'published', NOW() - INTERVAL '1 day'),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'), 
 'My shop now has new stock! Soap, sugar, rice, cooking oil all available. Open until 8PM today. Located near the main road 🛒', 
 'regular', 'published', NOW() - INTERVAL '3 hours'),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'), 
 'Anyone knows a good carpenter? I need to make chairs and table for my home. Please recommend someone reliable.', 
 'regular', 'published', NOW() - INTERVAL '8 hours');

-- Sample Businesses
INSERT INTO businesses (owner_user_id, village_id, name, category, description, location, phone, status, created_at) VALUES
(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Mama Rose General Store', 'Shop', 
 'We sell groceries, household items, airtime, and cold drinks. Best prices in Kibiri!',
 'Near Main Road Junction', '0772345678', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Kibiri Hair Salon', 'Salon',
 'Professional hair plaiting, treatment, and styling for women. Men''s cuts also available.',
 'Behind the Health Center', '0783456789', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Smart Phone Repair', 'Electronics',
 'All phone repairs, screen replacement, software updates. Quick service, fair prices.',
 'Market Street', '0794567890', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Mukasa Welding Works', 'Hardware',
 'Metal doors, windows, gates, and all welding services. Quality work guaranteed.',
 'Near Trading Center', '0781234567', 'active', NOW());

-- Sample SACCO
INSERT INTO saccos (admin_user_id, village_id, name, description, location, contact_phone, services, status, created_at) VALUES
(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Kibiri Community SACCO', 
 'Savings and Credit Cooperative for Kibiri residents. We offer loans, savings accounts, and financial education.',
 'Community Hall', '0775678901',
 ARRAY['Savings Accounts', 'Emergency Loans', 'Business Loans', 'Financial Training'],
 'active', NOW());

-- Sample Jobs
INSERT INTO jobs (employer_id, village_id, title, description, category, job_type, salary_min, salary_max, location, status, created_at) VALUES
(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Shop Attendant Needed', 
 'Looking for honest person to help in my shop. Must know basic math and be friendly to customers. Ugali and tea provided.',
 'Retail', 'Full-time', 200000, 300000, 'Main Road', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Boda Boda Riders Wanted',
 'Join our boda boda stage. Must have own motorcycle and valid license. Daily earnings 30,000-50,000 UGX',
 'Transport', 'Full-time', 500000, 800000, 'Trading Center', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'House Help Required',
 'Need responsible person for house work and cooking. Stay-in position. Good salary and treatment.',
 'Domestic', 'Full-time', 150000, 250000, 'Residential Area', 'active', NOW());

-- Sample Agriculture Listings
INSERT INTO agriculture_listings (seller_id, village_id, title, description, category, listing_type, price, unit, location, status, created_at) VALUES
(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Fresh Sweet Potatoes', 
 'Just harvested sweet potatoes from my garden. Very sweet and healthy. Bulk orders welcome.',
 'Vegetables', 'For Sale', 2000, 'per kg', 'Village Center', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Local Chicken for Sale',
 'Natural kienyeji chicken. No chemicals. Perfect for ceremonies and special meals.',
 'Poultry', 'For Sale', 25000, 'each', 'Near School', 'active', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Maize (Posho) Available',
 'Quality maize flour ground fresh daily. Bring your container or we provide.',
 'Crops', 'For Sale', 3500, 'per kg', 'Main Road', 'active', NOW());

-- Sample Events
INSERT INTO events (organizer_id, village_id, title, description, category, event_date, start_time, location, status, created_at) VALUES
(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Village Development Meeting',
 'Monthly community meeting to discuss village projects, security, and development initiatives. All welcome.',
 'Community', CURRENT_DATE + INTERVAL '5 days', '14:00', 'Community Hall', 'upcoming', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Youth Football Match',
 'Kibiri United vs Neighboring Village. Come support our team! Entry free.',
 'Sports', CURRENT_DATE + INTERVAL '3 days', '16:00', 'Village Playground', 'upcoming', NOW()),

(uuid_generate_v4(), (SELECT id FROM villages WHERE slug = 'kibiri'),
 'Health Outreach Day',
 'Free health checkup, immunization for children, and health education. Organized by District Health Office.',
 'Health', CURRENT_DATE + INTERVAL '7 days', '09:00', 'Health Center', 'upcoming', NOW());

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Sample data inserted successfully!';
  RAISE NOTICE 'You can now explore Kibiri Connect with realistic community content.';
  RAISE NOTICE 'Note: User IDs are auto-generated. Create real users through the app to link content properly.';
END $$;
