-- Insert Sample Posts for Kibiri Connect
-- Run this in Supabase SQL Editor AFTER you have created at least one user account
-- Replace 'YOUR_USER_ID_HERE' with your actual user ID from auth.users table

-- To get your user ID, run this first:
-- SELECT id, email FROM auth.users;

-- Then replace the user_id values below with your actual user ID

-- Sample Community Posts
INSERT INTO posts (user_id, content, post_type, visibility, status, created_at) VALUES

-- Post 1: Welcome message
('YOUR_USER_ID_HERE', 
 'Webale nyo banange! Welcome to Kibiri Connect! 🇺🇬 This is our new platform to stay connected as a community. Let''s support each other and grow together! #KibiriConnect #Community', 
 'regular', 'public', 'published', NOW() - INTERVAL '2 hours'),

-- Post 2: Marketplace
('YOUR_USER_ID_HERE', 
 'Fresh cassava and sweet potatoes available! Just harvested from my garden. Very sweet and healthy 🍠 Contact me for good prices. Located near the trading center. 📞 0772123456', 
 'regular', 'public', 'published', NOW() - INTERVAL '5 hours'),

-- Post 3: Community announcement
('YOUR_USER_ID_HERE', 
 '📢 VILLAGE MEETING - This Saturday at 2PM near the community hall. All residents please attend. We will discuss: 
• New road construction project
• Security updates  
• Water committee report
• Any other business

Your presence matters! 🏘️', 
 'regular', 'public', 'published', NOW() - INTERVAL '1 day'),

-- Post 4: Business promotion
('YOUR_USER_ID_HERE', 
 '🛒 NEW STOCK ARRIVED! My shop now has:
• Soap, sugar, salt
• Rice and posho  
• Cooking oil
• Cold drinks 🥤
• Phone airtime

Open until 8PM today! Located on Main Road near the junction. Best prices guaranteed! 💯', 
 'regular', 'public', 'published', NOW() - INTERVAL '3 hours'),

-- Post 5: Service request
('YOUR_USER_ID_HERE', 
 'Looking for a good carpenter to make chairs and a dining table for my home. Must be skilled and reliable. Please recommend someone or contact me if you do this work. Fair payment assured! 🪑', 
 'regular', 'public', 'published', NOW() - INTERVAL '8 hours'),

-- Post 6: Lost & Found
('YOUR_USER_ID_HERE', 
 '🔍 LOST: Black Nokia phone with cracked screen near the trading center yesterday evening. Has important family photos. If found, please contact me. REWARD OFFERED! 📱 0756123456', 
 'regular', 'public', 'published', NOW() - INTERVAL '12 hours'),

-- Post 7: Event announcement
('YOUR_USER_ID_HERE', 
 '⚽ FOOTBALL MATCH THIS SUNDAY!
Kibiri United vs Neighboring Village
Time: 4:00 PM
Venue: Village Playground
Entry: FREE

Come support our team! Refreshments will be on sale. Let''s show village unity! 🎉', 
 'regular', 'public', 'published', NOW() - INTERVAL '15 hours'),

-- Post 8: Community help
('YOUR_USER_ID_HERE', 
 'Banange, my neighbor Mama Grace is not well and needs help with fetching water and cooking this week. If anyone can spare 1-2 hours to assist, it will be much appreciated. This is what community is about! 🙏❤️', 
 'regular', 'public', 'published', NOW() - INTERVAL '20 hours'),

-- Post 9: Agriculture
('YOUR_USER_ID_HERE', 
 '🌾 FARMING TIP: Rain season is here! Good time to plant:
• Maize (best yields if planted now)
• Beans
• Groundnuts  
• Sweet potatoes

Need seeds or advice? Contact the agriculture extension officer at the sub-county. Free consultations available! 🌱', 
 'regular', 'public', 'published', NOW() - INTERVAL '1 day 5 hours'),

-- Post 10: Local news
('YOUR_USER_ID_HERE', 
 '📰 Good news everyone! The district has approved funds for our village road improvement project! Work will start next month. Finally, our dry season dust and rainy season mud problems will end! Thanks to our Chairman for following up on this! 🛣️👏', 
 'regular', 'public', 'published', NOW() - INTERVAL '1 day 10 hours');

-- Success message
DO $$
BEGIN
  RAISE NOTICE '✅ Sample posts inserted successfully!';
  RAISE NOTICE 'Your Kibiri Connect feed now has 10 sample posts with realistic community content.';
  RAISE NOTICE 'Remember to replace YOUR_USER_ID_HERE with your actual user ID!';
END $$;
