# CourtsFinders Deployment Guide

## 🚀 Quick Deployment Steps

### 1. Push to GitHub
```bash
# Repository already initialized and committed
git push -u origin master
```

### 2. Deploy to Vercel
```bash
# Install Vercel CLI if not installed
npm install -g vercel

# Deploy to Vercel
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: courtsfinders
# - Directory: ./
# - Override settings? No
```

### 3. Configure Environment Variables in Vercel

**Method 1: Via Vercel CLI**
```bash
# Add all environment variables
vercel env add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
# When prompted, paste: AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE

vercel env add GOOGLE_PLACES_API_KEY
# When prompted, paste: AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE

vercel env add NEXT_PUBLIC_SUPABASE_URL
# When prompted, paste your Supabase URL

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# When prompted, paste your Supabase anon key

vercel env add SUPABASE_SERVICE_ROLE_KEY
# When prompted, paste your Supabase service role key

vercel env add WEATHER_API_KEY
# When prompted, paste your OpenWeatherMap API key (optional)
```

**Method 2: Via Vercel Dashboard**
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your `courtsfinders` project
3. Go to Settings → Environment Variables
4. Add the following variables:

| Variable | Value | Environment |
|----------|-------|-------------|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | `AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE` | Production, Preview, Development |
| `GOOGLE_PLACES_API_KEY` | `AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_URL` | `your-supabase-url` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-supabase-anon-key` | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | `your-supabase-service-key` | Production, Preview, Development |
| `WEATHER_API_KEY` | `your-openweather-api-key` | Production, Preview, Development |

### 4. Deploy Production
```bash
vercel --prod
```

## 🛠️ Pre-Deployment Setup

### Supabase Database Setup
1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor
3. Run the schema from `supabase/schema.sql`
4. Optionally run sample data from `sample-data.sql`
5. Copy your project URL and API keys

### OpenWeatherMap API (Optional)
1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. Get your free API key
3. Add to environment variables

## 📋 Environment Variables Reference

### Required Variables
```env
# Google Maps Platform
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE
GOOGLE_PLACES_API_KEY=AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Optional Variables
```env
# Weather API
WEATHER_API_KEY=your-openweather-api-key
```

## 🌐 Domain Configuration

### Custom Domain Setup
1. In Vercel Dashboard → Settings → Domains
2. Add your domain: `courtsfinders.com`
3. Add www redirect: `www.courtsfinders.com`
4. Configure DNS records as shown in Vercel

### SSL Certificate
- Automatically handled by Vercel
- Let's Encrypt certificate
- Auto-renewal enabled

## 🔧 Build Configuration

### Vercel Settings
The project includes `vercel.json` with optimized settings:
- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### Performance Optimizations
- **Edge Functions**: API routes optimized for global performance
- **Static Generation**: Pages pre-rendered where possible
- **Image Optimization**: Automatic image optimization
- **CDN**: Global content delivery network

## 🧪 Testing Your Deployment

### Local Testing
```bash
# Test production build locally
npm run build
npm run start
```

### Deployment Verification
1. **Homepage**: Verify search functionality
2. **Maps**: Check Google Maps integration
3. **Search**: Test court search and filtering
4. **Court Details**: Verify individual court pages
5. **Weather**: Check weather integration
6. **Directions**: Test navigation features

## 🚨 Troubleshooting

### Common Issues

**Build Fails**
```bash
# Check TypeScript errors
npm run typecheck

# Check for missing dependencies
npm install
```

**API Keys Not Working**
- Verify environment variables are set in Vercel
- Check Google Cloud Console for API restrictions
- Ensure APIs are enabled in Google Cloud

**Database Connection Issues**
- Verify Supabase URL and keys
- Check if schema is properly set up
- Ensure RLS policies are configured

### Debug Commands
```bash
# Check environment variables
vercel env ls

# View deployment logs
vercel logs

# Redeploy with verbose output
vercel --debug
```

## 📊 Monitoring & Analytics

### Vercel Analytics
- Enable in Vercel Dashboard → Analytics
- Monitor page views and performance
- Track Core Web Vitals

### Supabase Analytics
- Monitor database usage
- Track API calls and performance
- Set up alerts for quota limits

## 🔄 Continuous Deployment

### Auto-Deployment
- Connected to GitHub repository
- Automatic deployments on `master` branch pushes
- Preview deployments for pull requests

### Manual Deployment
```bash
# Deploy specific branch
vercel --prod --branch feature-branch

# Deploy with custom alias
vercel --prod --alias custom-domain.com
```

## 📈 Post-Deployment

### SEO Setup
- Submit sitemap to Google Search Console
- Configure Google Analytics
- Set up structured data monitoring

### Performance Monitoring
- Monitor Core Web Vitals
- Set up error tracking (Sentry recommended)
- Configure uptime monitoring

### Security
- Review and update environment variables
- Set up API rate limiting
- Monitor for security vulnerabilities

## 🎯 Success Metrics

After deployment, monitor:
- **Page Load Speed**: < 3 seconds
- **Search Response Time**: < 500ms
- **Maps Load Time**: < 2 seconds
- **API Response Time**: < 200ms
- **Mobile Performance**: 90+ Lighthouse score

---

## 🚀 Ready to Launch!

Your CourtsFinders application is now ready for production deployment. With your Google Maps Platform integration and comprehensive feature set, you're ready to dominate the sports court discovery market!

**Next Steps:**
1. Push to GitHub
2. Deploy to Vercel
3. Configure domain
4. Launch marketing campaign
5. Monitor performance and user feedback

Good luck with your launch! 🏸🎾🏀🏐⚽