
-- Add image_url column to facilities
ALTER TABLE public.facilities ADD COLUMN image_url text;

-- Create facility-images storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('facility-images', 'facility-images', true);

-- Allow admins to upload facility images
CREATE POLICY "Admins can upload facility images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'facility-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to update facility images
CREATE POLICY "Admins can update facility images"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'facility-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to delete facility images
CREATE POLICY "Admins can delete facility images"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'facility-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow public read access to facility images
CREATE POLICY "Facility images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'facility-images');

-- Allow admins to update facilities
CREATE POLICY "Admins can update facilities"
ON public.facilities FOR UPDATE TO authenticated
USING (public.has_role(auth.uid(), 'admin'));
