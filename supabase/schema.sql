-- Enable PostGIS extension for geospatial queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Courts table
CREATE TABLE courts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type TEXT[] NOT NULL,
  surface VARCHAR(50) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(50) NOT NULL,
  zip_code VARCHAR(20),
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  location GEOGRAPHY(POINT, 4326),
  description TEXT,
  amenities TEXT[],
  hours JSONB,
  phone_number VARCHAR(20),
  website VARCHAR(255),
  price_range VARCHAR(10),
  rating DECIMAL(2, 1),
  review_count INTEGER DEFAULT 0,
  images TEXT[],
  is_public BOOLEAN DEFAULT true,
  requires_reservation BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create spatial index
CREATE INDEX idx_courts_location ON courts USING GIST(location);

-- Create indexes for common queries
CREATE INDEX idx_courts_type ON courts USING GIN(type);
CREATE INDEX idx_courts_surface ON courts(surface);
CREATE INDEX idx_courts_city ON courts(city);
CREATE INDEX idx_courts_state ON courts(state);
CREATE INDEX idx_courts_rating ON courts(rating);
CREATE INDEX idx_courts_is_public ON courts(is_public);

-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(255),
  favorite_courts UUID[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  court_id UUID NOT NULL REFERENCES courts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_name VARCHAR(255) NOT NULL,
  user_avatar VARCHAR(255)
);

-- Create index for reviews
CREATE INDEX idx_reviews_court_id ON reviews(court_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);

-- Function to update location geography column
CREATE OR REPLACE FUNCTION update_court_location()
RETURNS TRIGGER AS $$
BEGIN
  NEW.location = ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update location
CREATE TRIGGER update_court_location_trigger
BEFORE INSERT OR UPDATE OF latitude, longitude ON courts
FOR EACH ROW
EXECUTE FUNCTION update_court_location();

-- Function for nearby courts search
CREATE OR REPLACE FUNCTION nearby_courts(
  lat DECIMAL,
  lng DECIMAL,
  radius_km INTEGER DEFAULT 10
)
RETURNS SETOF courts AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM courts
  WHERE ST_DWithin(
    location,
    ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography,
    radius_km * 1000
  )
  ORDER BY ST_Distance(
    location,
    ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography
  );
END;
$$ LANGUAGE plpgsql;

-- Function to update court rating
CREATE OR REPLACE FUNCTION update_court_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE courts
  SET 
    rating = (SELECT AVG(rating) FROM reviews WHERE court_id = NEW.court_id),
    review_count = (SELECT COUNT(*) FROM reviews WHERE court_id = NEW.court_id)
  WHERE id = NEW.court_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update court rating when review is added
CREATE TRIGGER update_court_rating_trigger
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_court_rating();

-- RLS Policies
ALTER TABLE courts ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Courts are publicly readable
CREATE POLICY "Courts are viewable by everyone" ON courts
  FOR SELECT USING (true);

-- Users can read their own data
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

-- Reviews are publicly readable
CREATE POLICY "Reviews are viewable by everyone" ON reviews
  FOR SELECT USING (true);

-- Only authenticated users can create reviews
CREATE POLICY "Authenticated users can create reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can update their own reviews
CREATE POLICY "Users can update own reviews" ON reviews
  FOR UPDATE USING (auth.uid() = user_id);