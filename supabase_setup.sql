-- # Configuração Completa do Banco de Dados Supabase - Brilha Jardim

-- Execute este script no SQL Editor do seu painel Supabase para configurar as tabelas e permissões.

-- ==========================================
-- 1. STORAGE (Armazenamento de Imagens)
-- ==========================================

-- Criar o bucket de imagens
INSERT INTO storage.buckets (id, name, public)
VALUES ('brilha-jardim-images', 'brilha-jardim-images', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de Storage para o bucket
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'brilha-jardim-images');
CREATE POLICY "Public Upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'brilha-jardim-images');
CREATE POLICY "Public Update" ON storage.objects FOR UPDATE USING (bucket_id = 'brilha-jardim-images');
CREATE POLICY "Public Delete" ON storage.objects FOR DELETE USING (bucket_id = 'brilha-jardim-images');

-- ==========================================
-- 2. TABELAS (Estrutura de Dados)
-- ==========================================

-- Tabela de Configurações Gerais
CREATE TABLE IF NOT EXISTS public.site_settings (
    id BIGINT PRIMARY KEY DEFAULT 1,
    data JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT one_row_only CHECK (id = 1)
);

-- Tabela de Vantagens (Diferenciais)
CREATE TABLE IF NOT EXISTS public.advantages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    desc_text TEXT,
    order_index INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Galeria (Carrossel e Destaques)
CREATE TABLE IF NOT EXISTS public.gallery (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    url TEXT NOT NULL,
    title TEXT,
    img_type TEXT NOT NULL, -- 'carousel' ou 'highlight'
    order_index INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Itens de Logística/Serviços
CREATE TABLE IF NOT EXISTS public.logistics_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    desc_text TEXT,
    order_index INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Horário de Funcionamento
CREATE TABLE IF NOT EXISTS public.operating_hours (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    day TEXT NOT NULL,
    time_range TEXT,
    closed BOOLEAN DEFAULT FALSE,
    badge TEXT,
    highlight TEXT,
    order_index INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Depoimentos
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    text TEXT NOT NULL,
    author TEXT NOT NULL,
    location TEXT,
    order_index INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- 3. POLÍTICAS DE RLS (Segurança)
-- ==========================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advantages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operating_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Criar políticas de acesso público (Simples para Anon Key)
-- Nota: Para um ambiente de produção real, recomenda-se autenticação.
-- Aqui estamos replicando a lógica do seu código atual.

-- Site Settings
DO $$ BEGIN
    CREATE POLICY "Public Read Settings" ON public.site_settings FOR SELECT USING (true);
    CREATE POLICY "Public Write Settings" ON public.site_settings FOR ALL USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Advantages
DO $$ BEGIN
    CREATE POLICY "Public Read Advantages" ON public.advantages FOR SELECT USING (true);
    CREATE POLICY "Public Write Advantages" ON public.advantages FOR ALL USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Gallery
DO $$ BEGIN
    CREATE POLICY "Public Read Gallery" ON public.gallery FOR SELECT USING (true);
    CREATE POLICY "Public Write Gallery" ON public.gallery FOR ALL USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Logistics
DO $$ BEGIN
    CREATE POLICY "Public Read Logistics" ON public.logistics_items FOR SELECT USING (true);
    CREATE POLICY "Public Write Logistics" ON public.logistics_items FOR ALL USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Operating Hours
DO $$ BEGIN
    CREATE POLICY "Public Read Hours" ON public.operating_hours FOR SELECT USING (true);
    CREATE POLICY "Public Write Hours" ON public.operating_hours FOR ALL USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Testimonials
DO $$ BEGIN
    CREATE POLICY "Public Read Testimonials" ON public.testimonials FOR SELECT USING (true);
    CREATE POLICY "Public Write Testimonials" ON public.testimonials FOR ALL USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
