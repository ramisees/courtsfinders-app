# CourtsFinders Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your actual API keys:
   - **Google Maps API key**: Get from [Google Cloud Console](https://console.cloud.google.com)
     - Enable Maps JavaScript API and Places API
   - **Google Places API key**: Can be the same as Maps API key
   - **Supabase**: Create a project at [supabase.com](https://supabase.com)
   - **Weather API key**: Get from [OpenWeatherMap](https://openweathermap.org/api) (optional)

3. **Set up Supabase database:**
   - Create a new Supabase project
   - In the SQL editor, run the schema from `supabase/schema.sql`
   - This creates the courts, users, and reviews tables with PostGIS support

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. **Connect to Vercel:**
   ```bash
   vercel login
   vercel
   ```

2. **Set environment variables in Vercel:**
   ```bash
   vercel env add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
   vercel env add GOOGLE_PLACES_API_KEY
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   vercel env add SUPABASE_SERVICE_ROLE_KEY
   vercel env add WEATHER_API_KEY
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

## Features Included

✅ Next.js 14 with App Router
✅ TypeScript configuration
✅ Tailwind CSS with custom design system
✅ Google Maps integration
✅ Google Places API for location search
✅ Weather API integration
✅ Supabase backend with PostGIS
✅ Search and filter functionality
✅ Responsive mobile design
✅ SEO optimization
✅ Vercel Edge Functions
✅ Court listing and details
✅ Map view with markers
✅ Advanced filtering system
✅ Real-time weather conditions

## Next Steps

1. **Add sample data** to your Supabase courts table
2. **Customize the design** by modifying Tailwind classes
3. **Add authentication** for user features
4. **Implement reviews** and ratings system
5. **Add more court types** or sports
6. **Optimize performance** with caching strategies

## Support

For issues or questions, check the README.md or create an issue in the repository.