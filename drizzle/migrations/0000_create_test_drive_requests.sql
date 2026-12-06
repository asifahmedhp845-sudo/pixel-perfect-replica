CREATE TABLE public.test_drive_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) <= 254),
 vehicle text NOT NULL CHECK (vehicle IN ('velocity-gt','phantom-r','zenith-s')),
 preferred_date date NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.test_drive_requests TO service_role;
ALTER TABLE public.test_drive_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX test_drive_requests_created_at_idx ON public.test_drive_requests (created_at DESC);