# 🚀 Village Connect 2.0 - Deployment Guide

Complete guide for deploying Village Connect to production.

---

## 📋 Prerequisites

Before deploying, ensure you have:

- [ ] Node.js 18+ installed
- [ ] Supabase account and project created
- [ ] Domain name (optional but recommended)
- [ ] Git repository
- [ ] Vercel/Netlify account (for hosting)

---

## 🗄️ Database Setup

### 1. Create Supabase Project

1. Go to [Supabase](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - **Name:** Village Connect
   - **Database Password:** (save this securely)
   - **Region:** Choose closest to Uganda (EU Central recommended)

### 2. Run Database Schema

1. Open your Supabase project
2. Go to **SQL Editor**
3. Copy contents of `DATABASE_SCHEMA.sql`
4. Click "Run" to execute
5. Verify all tables are created in **Table Editor**

### 3. Set Up Storage Buckets

Create the following storage buckets in **Storage** section:

```
avatars         - Public bucket
posts           - Public bucket
marketplace     - Public bucket
businesses      - Public bucket
saccos          - Public bucket
boda-riders     - Public bucket
documents       - Private bucket
agriculture     - Public bucket
housing         - Public bucket
```

**For each public bucket:**
1. Create bucket
2. Go to Policies
3. Add policy: "Public Read Access"
   ```sql
   SELECT:
   (bucket_id = 'bucket-name')
   ```
4. Add policy: "Authenticated Upload"
   ```sql
   INSERT:
   (bucket_id = 'bucket-name' AND auth.role() = 'authenticated')
   ```

### 4. Enable Realtime

1. Go to **Database** > **Replication**
2. Enable replication for these tables:
   - `messages`
   - `conversations`
   - `notifications`
   - `posts`
   - `post_likes`
   - `post_comments`

---

## ⚙️ Environment Configuration

### 1. Create Environment File

Create `.env` file in project root:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Optional: Push Notifications
VITE_VAPID_PUBLIC_KEY=your-vapid-public-key

# Optional: Analytics
VITE_GA_TRACKING_ID=your-google-analytics-id
```

### 2. Get Supabase Credentials

1. Go to **Project Settings** > **API**
2. Copy **Project URL** → `VITE_SUPABASE_URL`
3. Copy **anon public** key → `VITE_SUPABASE_ANON_KEY`

---

## 🏗️ Build Configuration

### 1. Update Vite Config

Ensure `vite.config.js` has production settings:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'Village Connect',
        short_name: 'VConnect',
        theme_color: '#1B5E20'
      }
    })
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true
      }
    }
  }
});
```

### 2. Install PWA Plugin

```bash
npm install -D vite-plugin-pwa
```

---

## 📦 Build for Production

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Production Build

```bash
npm run build
```

This creates optimized files in `dist/` directory.

### 3. Test Build Locally

```bash
npm run preview
```

Visit `http://localhost:4173` to test production build.

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

#### Via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Add environment variables in Vercel dashboard:
   - Go to **Project Settings** > **Environment Variables**
   - Add all variables from `.env`

#### Via GitHub

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables
6. Click "Deploy"

**Vercel Configuration (`vercel.json`):**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/service-worker.js",
      "headers": [
        {
          "key": "Service-Worker-Allowed",
          "value": "/"
        }
      ]
    }
  ]
}
```

---

### Option 2: Netlify

#### Via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   netlify deploy --prod
   ```

#### Via Drag & Drop

1. Build project: `npm run build`
2. Go to [Netlify](https://netlify.com)
3. Drag `dist/` folder to Netlify
4. Add environment variables in **Site Settings**

**Netlify Configuration (`netlify.toml`):**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/service-worker.js"
  [headers.values]
    Service-Worker-Allowed = "/"
```

---

### Option 3: Self-Hosted (VPS)

#### Using Nginx

1. Build project: `npm run build`

2. Copy `dist/` to server:
   ```bash
   scp -r dist/* user@server:/var/www/village-connect
   ```

3. Configure Nginx (`/etc/nginx/sites-available/village-connect`):
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/village-connect;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       location /service-worker.js {
           add_header Service-Worker-Allowed /;
           add_header Cache-Control "no-cache";
       }

       gzip on;
       gzip_types text/css application/javascript application/json;
   }
   ```

4. Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/village-connect /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

5. Install SSL with Let's Encrypt:
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 🔒 Security Checklist

Before going live:

- [ ] Enable RLS policies on all Supabase tables
- [ ] Set up proper CORS settings in Supabase
- [ ] Remove console.logs from production build
- [ ] Enable HTTPS/SSL certificate
- [ ] Set secure headers (CSP, X-Frame-Options)
- [ ] Configure rate limiting in Supabase
- [ ] Set up backup strategy for database
- [ ] Enable 2FA for Supabase account
- [ ] Review and test all RLS policies
- [ ] Set up error monitoring (Sentry, LogRocket)

---

## 📊 Post-Deployment

### 1. Set Up Monitoring

**Supabase Dashboard:**
- Monitor database performance
- Check API usage
- Review auth metrics

**Vercel/Netlify Analytics:**
- Page views
- Load times
- Error rates

### 2. Create First Admin User

1. Register first user normally
2. Go to Supabase **Table Editor**
3. Find user in `profiles` table
4. Update `role` to `'admin'`
5. Set `verified` to `true`

### 3. Test Core Functionality

- [ ] User registration and login
- [ ] Creating posts
- [ ] Marketplace listings
- [ ] Boda booking
- [ ] Messaging
- [ ] Admin dashboard (as admin user)

### 4. Configure Backups

**Supabase:**
1. Go to **Settings** > **Database**
2. Enable automated backups
3. Set retention period
4. Test restore process

---

## 🔄 Continuous Deployment

### GitHub Actions (`.github/workflows/deploy.yml`)

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🐛 Troubleshooting

### Build Errors

**"Module not found":**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**"Out of memory":**
```bash
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Runtime Errors

**Supabase connection fails:**
- Check environment variables are set
- Verify Supabase URL and key are correct
- Check CORS settings in Supabase

**Service Worker not registering:**
- Ensure HTTPS is enabled
- Check service-worker.js is accessible
- Clear browser cache and re-register

**Images not loading:**
- Verify storage buckets are public
- Check RLS policies allow public read
- Confirm image URLs are correct

---

## 📱 PWA Installation

### Testing PWA Locally

1. Build and serve:
   ```bash
   npm run build
   npm run preview
   ```

2. Open Chrome DevTools > Application > Manifest
3. Verify manifest loads correctly
4. Check Service Worker is registered

### iOS Installation

1. Open site in Safari
2. Tap Share button
3. Select "Add to Home Screen"
4. Confirm installation

### Android Installation

1. Open site in Chrome
2. Tap menu (three dots)
3. Select "Install app" or "Add to Home Screen"
4. Confirm installation

---

## 🎯 Performance Optimization

### Image Optimization

1. Use WebP format where possible
2. Implement lazy loading for images
3. Serve responsive images
4. Use CDN for static assets

### Code Splitting

Already implemented via Vite's automatic code splitting.

### Caching Strategy

Service Worker caches:
- Static assets (CSS, JS, images)
- API responses (with timeout)
- Offline fallback pages

---

## 📧 Support & Maintenance

### Regular Tasks

**Weekly:**
- Review error logs
- Check database performance
- Monitor storage usage

**Monthly:**
- Update dependencies: `npm update`
- Review and optimize database queries
- Backup verification

**Quarterly:**
- Security audit
- Performance review
- User feedback analysis

---

## 🎉 You're Live!

Your Village Connect platform is now deployed and ready to serve your community!

**Next Steps:**
1. Announce launch to community
2. Onboard initial users
3. Gather feedback
4. Iterate and improve

For questions or issues, refer to:
- [Supabase Docs](https://supabase.com/docs)
- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)

---

**Built with ❤️ for Kibiri, Uganda** 🇺🇬
