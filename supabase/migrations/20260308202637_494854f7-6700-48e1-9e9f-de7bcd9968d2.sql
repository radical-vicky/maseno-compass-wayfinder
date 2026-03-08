
CREATE TABLE public.campus_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  event_date timestamp with time zone NOT NULL,
  location text,
  category text NOT NULL DEFAULT 'general',
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.campus_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Events are publicly readable" ON public.campus_events FOR SELECT USING (true);

-- Seed some sample events
INSERT INTO public.campus_events (title, description, event_date, location, category) VALUES
('Orientation Week 2026', 'Welcome new students to Maseno University with campus tours and introductory sessions.', '2026-03-15 09:00:00+03', 'Great Hall', 'academic'),
('Research Symposium', 'Annual research presentations by faculty and graduate students across all departments.', '2026-03-20 10:00:00+03', 'Science Complex', 'academic'),
('Inter-University Sports Day', 'Compete in athletics, football, and volleyball against neighboring universities.', '2026-03-25 08:00:00+03', 'Sports Ground', 'sports'),
('Career Fair 2026', 'Meet potential employers and learn about internship and job opportunities.', '2026-04-02 09:00:00+03', 'Administration Block', 'career'),
('Cultural Festival', 'Celebrate diverse cultures with performances, food, and art from across Kenya.', '2026-04-10 14:00:00+03', 'Amphitheatre', 'culture');
