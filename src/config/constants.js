// Village Connect Configuration Constants

// Application Metadata
export const APP_NAME = 'Kibiri Connect';
export const APP_SHORT_NAME = 'Kibiri';
export const APP_TAGLINE = 'Our Village. Our Voice. Our Future.';
export const APP_VERSION = '2.0.0';
export const APP_DESCRIPTION = 'Your Digital Village - Connecting Kibiri Community';

// Default Village
export const DEFAULT_VILLAGE = 'Kibiri';
export const DEFAULT_VILLAGE_ID = 'kibiri-001';

// User Roles
export const USER_ROLES = {
  RESIDENT: 'resident',
  VERIFIED_RESIDENT: 'verified_resident',
  BODA_RIDER: 'boda_rider',
  BUSINESS_OWNER: 'business_owner',
  SACCO_ADMIN: 'sacco_admin',
  MODERATOR: 'moderator',
  CHAIRMAN: 'chairman',
  VILLAGE_ADMIN: 'village_admin',
  SUPER_ADMIN: 'super_admin'
};

// Product Categories
export const MARKETPLACE_CATEGORIES = [
  'Electronics',
  'Phones & Accessories',
  'Clothing',
  'Shoes',
  'Food',
  'Groceries',
  'Furniture',
  'Household Items',
  'Building Materials',
  'Agriculture',
  'Livestock',
  'Other'
];

// Product Conditions
export const PRODUCT_CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Used'];

// Business Categories
export const BUSINESS_CATEGORIES = [
  'Shop',
  'Supermarket',
  'Restaurant',
  'Salon',
  'Barbershop',
  'Pharmacy',
  'Clinic',
  'Mechanic',
  'Hardware',
  'Tailor',
  'Electronics',
  'Professional Services',
  'Other'
];

// Agriculture Categories
export const AGRICULTURE_CATEGORIES = [
  'Crops',
  'Vegetables',
  'Fruits',
  'Livestock',
  'Poultry',
  'Fish',
  'Seeds',
  'Farming Equipment',
  'Agricultural Services',
  'Other'
];

// Emergency Types
export const EMERGENCY_TYPES = [
  'Flooding',
  'Fire',
  'Accident',
  'Security Concern',
  'Medical Emergency',
  'Dangerous Road',
  'Other'
];

// Issue Statuses
export const ISSUE_STATUSES = {
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
  REJECTED: 'rejected'
};

// Ride Booking Statuses
export const RIDE_STATUSES = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  RIDER_ARRIVING: 'rider_arriving',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// Notification Types
export const NOTIFICATION_TYPES = {
  MESSAGE: 'message',
  REPLY: 'reply',
  LIKE: 'like',
  ANNOUNCEMENT: 'announcement',
  EMERGENCY: 'emergency',
  RIDE_REQUEST: 'ride_request',
  RIDE_UPDATE: 'ride_update',
  MARKETPLACE_ENQUIRY: 'marketplace_enquiry',
  SACCO_ANNOUNCEMENT: 'sacco_announcement',
  JOB_OPPORTUNITY: 'job_opportunity',
  EVENT_REMINDER: 'event_reminder',
  ADMIN_UPDATE: 'admin_update'
};

// Feed Filters
export const FEED_FILTERS = {
  FOR_YOU: 'for_you',
  MY_VILLAGE: 'my_village',
  NEARBY: 'nearby',
  ANNOUNCEMENTS: 'announcements'
};

// Languages
export const LANGUAGES = {
  EN: { code: 'en', name: 'English', nativeName: 'English' },
  SW: { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili' }
};

// Date/Time Formats
export const DATE_FORMAT = 'MMM d, yyyy';
export const TIME_FORMAT = 'h:mm a';
export const DATETIME_FORMAT = 'MMM d, yyyy h:mm a';

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// File Upload Limits
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024; // 10MB

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/quicktime', 'video/webm'];
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

// Contact Information
export const EMERGENCY_CONTACTS = {
  POLICE: '999',
  AMBULANCE: '911',
  FIRE: '999'
};

// Map Configuration (for location features)
export const MAP_CONFIG = {
  DEFAULT_CENTER: [0.3476, 32.5825], // Approximate coordinates for central Uganda
  DEFAULT_ZOOM: 13,
  KIBIRI_CENTER: [0.3476, 32.5825] // Replace with actual Kibiri coordinates
};

// Currency
export const CURRENCY = 'UGX';
export const CURRENCY_SYMBOL = 'UGX';

// App Settings Keys
export const SETTINGS_KEYS = {
  THEME: 'vc_theme',
  LANGUAGE: 'vc_language',
  LOW_DATA_MODE: 'vc_low_data_mode',
  NOTIFICATIONS_ENABLED: 'vc_notifications_enabled'
};

export default {
  APP_NAME,
  APP_TAGLINE,
  APP_VERSION,
  DEFAULT_VILLAGE,
  USER_ROLES,
  MARKETPLACE_CATEGORIES,
  BUSINESS_CATEGORIES,
  EMERGENCY_TYPES,
  ISSUE_STATUSES,
  RIDE_STATUSES,
  NOTIFICATION_TYPES,
  LANGUAGES,
  CURRENCY,
  MAP_CONFIG
};
