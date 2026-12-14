# Village Connect 2.0 - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (2 minutes)

```bash
cd /home/owenoz123/Desktop/vVN/village-connect-2.0
npm install
```

This will install all required packages:
- React, React Router
- Supabase client
- Vite and plugins
- Lucide icons
- Framer Motion
- And more...

### Step 2: Configure Environment (1 minute)

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your Supabase credentials
nano .env  # or use your preferred editor
```

Add your Supabase project details:
```
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 3: Set Up Supabase Database (2 minutes)

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `DATABASE_SCHEMA.sql`
4. Click "Run"

This creates all necessary tables:
- profiles
- villages
- posts
- marketplace_products
- boda_riders
- ride_bookings
- saccos
- businesses
- jobs
- And more...

### Step 4: Create Storage Buckets

In Supabase Dashboard → Storage, create these buckets:

1. **avatars** (Public)
2. **posts** (Public)
3. **marketplace** (Public)
4. **businesses** (Public)
5. **saccos** (Public)
6. **boda-riders** (Private)
7. **documents** (Private)
8. **agriculture** (Public)
9. **housing** (Public)

### Step 5: Start Development Server

```bash
npm run dev
```

Open your browser to: **http://localhost:3000**

---

## 🎯 What You'll See

### Welcome Screen
- Beautiful Village Connect branding
- Feature showcase
- "Create Account" and "Log In" buttons

### After Login
- **Home** - Community feed (needs implementation)
- **Explore** - Service discovery hub
- **Marketplace** - Buy and sell locally
- **Boda Booking** - Request rides
- **And more...**

---

## 📝 Your First Task: Create a Test User

Since this is fresh, you'll need to create your first user:

1. Click "Create Account" on the Welcome screen
2. Fill in the registration form
3. Check your email for verification
4. Log in with your credentials

---

## 🔨 What to Build Next (Phase 2)

### Priority 1: Complete Authentication

**Files to edit:**
- `src/pages/auth/Register.jsx` - Build full registration form
- `src/pages/auth/ForgotPassword.jsx` - Password reset flow
- `src/pages/auth/AuthForms.css` - Shared form styles

### Priority 2: Home Feed

**Create:**
- `src/pages/Home.jsx` - Community feed page
- `src/components/feed/PostComposer.jsx` - Create posts
- `src/components/feed/PostCard.jsx` - Display posts
- `src/components/feed/CommentList.jsx` - Comments

### Priority 3: Profile & Settings

**Create:**
- `src/pages/Profile.jsx` - User profile page
- `src/pages/Settings.jsx` - App settings
- `src/components/profile/ProfileHeader.jsx`
- `src/components/profile/EditProfileModal.jsx`

### Priority 4: Explore Page

**Create:**
- `src/pages/Explore.jsx` - Service discovery hub
- `src/components/common/ServiceCard.jsx` - Feature cards

---

## 📂 Project Structure Explained

```
src/
├── components/       # Reusable UI components
│   ├── common/      # Buttons, Cards, Inputs (DONE ✅)
│   ├── navigation/  # Nav components (DONE ✅)
│   ├── auth/        # Auth-related components (TODO)
│   ├── feed/        # Feed components (TODO)
│   ├── marketplace/ # Marketplace components (TODO)
│   └── ...
├── pages/           # Page-level components
│   ├── auth/        # Login, Register (PARTIAL ⚠️)
│   ├── marketplace/ # Marketplace pages (TODO)
│   └── ...
├── layouts/         # Layout wrappers (DONE ✅)
├── contexts/        # React Context providers (DONE ✅)
├── config/          # Configuration files (DONE ✅)
├── styles/          # Global CSS (DONE ✅)
├── routes/          # Routing setup (DONE ✅)
├── hooks/           # Custom React hooks (TODO)
├── services/        # API and business logic (TODO)
└── utils/           # Helper functions (TODO)
```

---

## 🎨 Using the Design System

### Colors

```jsx
// Use CSS variables in your components
<div style={{ backgroundColor: 'var(--color-primary)' }}>
  <p style={{ color: 'var(--color-text-inverse)' }}>Hello</p>
</div>

// Or use utility classes
<div className="bg-primary text-inverse">Hello</div>
```

### Buttons

```jsx
import Button from '@/components/common/Button';

// Primary button
<Button>Click Me</Button>

// Different variants
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Delete</Button>

// With icons
<Button icon={<Plus />}>Create Post</Button>

// Loading state
<Button loading={isSubmitting}>Submit</Button>
```

### Cards

```jsx
import Card from '@/components/common/Card';

<Card padding="lg" hoverable>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>
```

---

## 🔐 Using Authentication

```jsx
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, profile, signOut, isAdmin } = useAuth();

  if (!user) {
    return <p>Please log in</p>;
  }

  return (
    <div>
      <h1>Welcome, {profile?.full_name}</h1>
      {isAdmin() && <p>You are an administrator!</p>}
      <button onClick={signOut}>Log Out</button>
    </div>
  );
}
```

---

## 🎨 Using App Context

```jsx
import { useApp } from '@/contexts/AppContext';

function MyComponent() {
  const { theme, toggleTheme, lowDataMode, isOnline } = useApp();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      {!isOnline && <p>You are offline</p>}
    </div>
  );
}
```

---

## 📡 Working with Supabase

### Fetching Data

```jsx
import { supabase } from '@/config/supabase';

async function fetchPosts() {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) {
    console.error('Error:', error);
    return;
  }

  return data;
}
```

### Creating Data

```jsx
async function createPost(content) {
  const { data, error } = await supabase
    .from('posts')
    .insert([
      {
        content,
        user_id: user.id,
        village_id: profile.village_id
      }
    ])
    .select()
    .single();

  return { data, error };
}
```

### Uploading Files

```jsx
import { uploadFile, getPublicUrl, STORAGE_BUCKETS } from '@/config/supabase';

async function uploadAvatar(file) {
  const fileName = `${user.id}_${Date.now()}.jpg`;
  const { data, error } = await uploadFile(
    STORAGE_BUCKETS.AVATARS,
    fileName,
    file
  );

  if (error) return { error };

  const publicUrl = getPublicUrl(STORAGE_BUCKETS.AVATARS, fileName);
  return { data: publicUrl, error: null };
}
```

---

## 🛠️ Common Development Tasks

### Create a New Page

1. Create file in `src/pages/`
2. Import and add to `src/routes/AppRoutes.jsx`
3. Add navigation link in Sidebar or BottomNav

### Create a New Component

1. Create component in appropriate `src/components/` folder
2. Create matching CSS file if needed
3. Export and import where needed

### Add a New Route

1. Open `src/routes/AppRoutes.jsx`
2. Import your page component
3. Add `<Route>` element

### Style a Component

Option 1: Use CSS variables
```css
.my-component {
  background: var(--color-surface);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}
```

Option 2: Use utility classes
```jsx
<div className="bg-surface p-md rounded-lg shadow">
  Content
</div>
```

---

## 🐛 Common Issues & Solutions

### "npm install" taking too long?
- Try: `npm install --legacy-peer-deps`

### Environment variables not working?
- Make sure `.env` file exists
- Restart dev server after changing `.env`
- Variables must start with `VITE_`

### Supabase connection errors?
- Check your URL and key in `.env`
- Verify they're correct in Supabase dashboard
- Ensure tables exist in database

### Pages showing "Loading..."?
- Check browser console for errors
- Verify Supabase connection
- Check authentication state

---

## 📚 Documentation Files

- **README.md** - Full project overview
- **IMPLEMENTATION_GUIDE.md** - Detailed development roadmap
- **DATABASE_SCHEMA.sql** - Complete database structure
- **QUICK_START.md** - This file!

---

## 🎓 Helpful Resources

### Supabase
- [Supabase Docs](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

### React
- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)

### Vite
- [Vite Docs](https://vitejs.dev)

### PWA
- [PWA Guide](https://web.dev/progressive-web-apps/)

---

## ✅ Verification Checklist

Before starting development, verify:

- [ ] Dependencies installed (`npm install` completed)
- [ ] `.env` file created with Supabase credentials
- [ ] Database tables created (ran DATABASE_SCHEMA.sql)
- [ ] Storage buckets created in Supabase
- [ ] Dev server starts successfully (`npm run dev`)
- [ ] Welcome page loads at http://localhost:3000
- [ ] No console errors in browser
- [ ] Can access Supabase dashboard

---

## 🎯 Your Development Journey

```
Phase 1: Foundation ✅ COMPLETE
  ↓
Phase 2: Core Pages ⏭️ START HERE
  ↓
Phase 3: Marketplace
  ↓
Phase 4: Boda Booking
  ↓
Phase 5: Community Services
  ↓
Phase 6: Messaging & Notifications
  ↓
Phase 7: Administration
  ↓
Phase 8: Polish & Deploy 🎉
```

---

## 🚀 Ready to Build?

```bash
npm run dev
```

**Open** http://localhost:3000

**Start coding!**

---

## 💡 Pro Tips

1. **Use the design system** - Don't create new colors or spacing
2. **Keep components small** - One responsibility per component
3. **Test on mobile** - Use browser dev tools responsive mode
4. **Check the console** - Browser console shows helpful errors
5. **Read error messages** - They usually tell you exactly what's wrong
6. **Commit often** - Small commits are easier to debug
7. **Test features** - Don't just write code, test it works
8. **Ask for help** - Review documentation when stuck

---

## 🎉 You're All Set!

Village Connect 2.0 is ready for you to build amazing features.

**OUR VILLAGE. OUR VOICE. OUR FUTURE.**

Happy coding! 🚀
