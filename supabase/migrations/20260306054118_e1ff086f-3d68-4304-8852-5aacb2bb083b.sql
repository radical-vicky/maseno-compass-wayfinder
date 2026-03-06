
-- Create facility categories enum
CREATE TYPE public.facility_category AS ENUM (
  'lecture-hall', 'office', 'laboratory', 'library', 
  'hostel', 'cafeteria', 'recreation', 'admin', 'gate', 'parking'
);

-- Create room types enum
CREATE TYPE public.room_type AS ENUM (
  'classroom', 'office', 'lab', 'study-room', 'meeting-room', 'other'
);

-- Create facilities table
CREATE TABLE public.facilities (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category facility_category NOT NULL,
  description TEXT NOT NULL,
  x NUMERIC NOT NULL,
  y NUMERIC NOT NULL,
  width NUMERIC NOT NULL,
  height NUMERIC NOT NULL,
  operating_hours TEXT,
  contact_info TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create rooms table
CREATE TABLE public.rooms (
  id TEXT PRIMARY KEY,
  facility_id TEXT NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  floor TEXT NOT NULL,
  type room_type NOT NULL DEFAULT 'other',
  capacity INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;

-- Public read access (navigation system is public)
CREATE POLICY "Facilities are publicly readable" ON public.facilities FOR SELECT USING (true);
CREATE POLICY "Rooms are publicly readable" ON public.rooms FOR SELECT USING (true);

-- Create indexes
CREATE INDEX idx_facilities_category ON public.facilities(category);
CREATE INDEX idx_rooms_facility ON public.rooms(facility_id);

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_facilities_updated_at
  BEFORE UPDATE ON public.facilities
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
