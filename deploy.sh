#!/bin/bash

# CourtsFinders Deployment Script
echo "🚀 Starting CourtsFinders deployment..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Are you in the right directory?"
    exit 1
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Build the project locally to check for errors
echo "🔨 Building project locally..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi

echo "✅ Build successful!"

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"

# Show next steps
echo ""
echo "🎉 Next steps:"
echo "1. Configure environment variables in Vercel dashboard"
echo "2. Set up your custom domain (courtsfinders.com)"
echo "3. Configure Supabase database with schema.sql"
echo "4. Test your deployment"
echo ""
echo "📊 Monitor your deployment:"
echo "- Vercel Dashboard: https://vercel.com/dashboard"
echo "- GitHub Repository: https://github.com/ramisees/courtsfinders"
echo ""
echo "🔧 Environment variables to set:"
echo "- NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE"
echo "- GOOGLE_PLACES_API_KEY=AIzaSyDUsmAa5CVGF9iN_vwwVyUYluJ0-4Ht_dE"
echo "- NEXT_PUBLIC_SUPABASE_URL=your-supabase-url"
echo "- NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key"
echo "- SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-key"
echo "- WEATHER_API_KEY=your-openweather-api-key (optional)"
echo ""
echo "🎯 Your CourtsFinders app is ready to launch!"