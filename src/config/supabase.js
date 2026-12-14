import { createClient } from '@supabase/supabase-js';

// Supabase Configuration
// Replace these with your actual Supabase credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: window.localStorage
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'x-village-connect': '2.0'
    }
  }
});

// Storage bucket names
export const STORAGE_BUCKETS = {
  AVATARS: 'avatars',
  POSTS: 'posts',
  MARKETPLACE: 'marketplace',
  BUSINESSES: 'businesses',
  SACCOS: 'saccos',
  BODA_RIDERS: 'boda-riders',
  DOCUMENTS: 'documents',
  AGRICULTURE: 'agriculture',
  HOUSING: 'housing',
  LOST_FOUND: 'lost-found'
};

// Helper function to get public URL for uploaded files
export const getPublicUrl = (bucket, path) => {
  if (!path) return null;
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl || null;
};

// Helper function to upload file
export const uploadFile = async (bucket, path, file, options = {}) => {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false,
        ...options
      });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Upload error:', error);
    return { data: null, error };
  }
};

// Helper function to delete file
export const deleteFile = async (bucket, path) => {
  try {
    const { error } = await supabase.storage.from(bucket).remove([path]);
    if (error) throw error;
    return { error: null };
  } catch (error) {
    console.error('Delete error:', error);
    return { error };
  }
};

export default supabase;
