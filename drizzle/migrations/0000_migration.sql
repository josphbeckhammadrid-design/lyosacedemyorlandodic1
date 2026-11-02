CREATE TABLE public.masterclass_inscripciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL CHECK (char_length(nombre) BETWEEN 1 AND 100),
  apellido text NOT NULL CHECK (char_length(apellido) BETWEEN 1 AND 100),
  telefono text NOT NULL CHECK (char_length(telefono) BETWEEN 5 AND 30),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.masterclass_inscripciones TO anon, authenticated;
GRANT ALL ON public.masterclass_inscripciones TO service_role;
ALTER TABLE public.masterclass_inscripciones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cualquiera puede inscribirse" ON public.masterclass_inscripciones FOR INSERT TO anon, authenticated WITH CHECK (true);