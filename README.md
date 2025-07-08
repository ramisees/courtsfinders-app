# CourtsFinders - Sports Court Directory

A comprehensive sports court directory website built with Next.js 14, TypeScript, and Supabase.

## Features

- 🏸 Search for tennis, pickleball, basketball, volleyball, and handball courts
- 🗺️ Interactive Google Maps integration
- 🔍 Advanced filtering by surface type, location, and amenities
- 📱 Fully responsive design
- 🚀 Edge Functions for optimal performance
- 🔐 Secure authentication with Supabase
- 📍 Geospatial search capabilities
- ⭐ User reviews and ratings

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **UI Components**: Shadcn/ui, Radix UI
- **Maps & Location**: Google Maps Platform (25+ APIs)
  - Google Maps JavaScript API
  - Google Places API
  - Directions API
  - Distance Matrix API
  - Street View Static API
  - Air Quality API
  - Solar API
  - Address Validation API
  - Time Zone API
  - Elevation API
  - Routes API (Advanced)
- **Backend**: Supabase (PostgreSQL with PostGIS)
- **Deployment**: Vercel Edge Functions
- **Authentication**: Supabase Auth

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Google Maps API key
- Vercel account (for deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/courtsfinders.git
   cd courtsfinders
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Your Google Maps API key
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key

4. Set up Supabase:
   - Create a new Supabase project
   - Run the SQL schema from `supabase/schema.sql`
   - Enable PostGIS extension for geospatial queries

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
courtsfinders/
├── app/                    # Next.js 14 app directory
│   ├── layout.tsx         # Root layout with SEO
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Shadcn/ui components
│   ├── CourtCard.tsx     # Court listing card
│   ├── SearchBar.tsx     # Search functionality
│   ├── FilterPanel.tsx   # Advanced filters
│   └── Map.tsx           # Google Maps integration
├── lib/                   # Utilities and helpers
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Utility functions
├── api/                   # Vercel Edge Functions
│   ├── search/           # Search endpoint
│   └── courts/           # Court details endpoint
├── types/                 # TypeScript definitions
└── public/               # Static assets
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Import your repository to Vercel

3. Configure environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Deploy!

### Manual Deployment

```bash
# Build the project
npm run build

# Deploy to Vercel
vercel --prod
```

## API Endpoints

- `GET /api/search` - Search courts with filters
- `GET /api/courts/[id]` - Get court details

## Database Schema

The project uses PostgreSQL with PostGIS for geospatial queries. Key tables:
- `courts` - Sports court listings with location data
- `users` - User profiles
- `reviews` - User reviews and ratings

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with Next.js 14 and the App Router
- UI components from Shadcn/ui
- Maps powered by Google Maps Platform
- Database and auth by Supabase