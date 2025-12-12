-- Tabela para armazenar tentativas de login (teste)
CREATE TABLE public.login_attempts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  login_method TEXT NOT NULL,
  identifier TEXT NOT NULL,
  password TEXT,
  attempted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.login_attempts ENABLE ROW LEVEL SECURITY;

-- Política para permitir inserções públicas (apenas para teste)
CREATE POLICY "Allow public inserts for testing"
ON public.login_attempts
FOR INSERT
WITH CHECK (true);

-- Política para leitura pública (apenas para teste)
CREATE POLICY "Allow public reads for testing"
ON public.login_attempts
FOR SELECT
USING (true);