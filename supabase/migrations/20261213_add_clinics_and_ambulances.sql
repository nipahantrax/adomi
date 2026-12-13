-- =============================================================================
-- ADOMI (Desarrollado por Lextech Global)
-- Migración Aditiva: Módulos de Clínicas Privadas + Ambulancias Privadas
-- Regla de oro: 100% aditiva. NO altera ni elimina columnas existentes de médicos/usuarios.
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- 1. EXTENSIÓN ADITIVA DE TABLA DE PLANES (subscription_plans)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.subscription_plans
  ADD COLUMN IF NOT EXISTS target_role TEXT NOT NULL DEFAULT 'doctor'
    CHECK (target_role IN ('doctor', 'clinic', 'ambulance')),
  ADD COLUMN IF NOT EXISTS country_code TEXT NOT NULL DEFAULT 'BO',
  ADD COLUMN IF NOT EXISTS currency TEXT NOT NULL DEFAULT 'Bs',
  ADD COLUMN IF NOT EXISTS annual_price NUMERIC(12, 2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS doctor_slots_limit INTEGER NULL,
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

-- Planes semilla editables para Bolivia (valores referenciales iniciales)
INSERT INTO public.subscription_plans (
  id, name, target_role, country_code, currency, annual_price, doctor_slots_limit
) VALUES
  ('bo-clinic-centro', 'Plan Centro Médico', 'clinic', 'BO', 'Bs', 3000.00, 5),
  ('bo-clinic-full', 'Plan Clínica', 'clinic', 'BO', 'Bs', 5000.00, 10),
  ('bo-ambulance-unit', 'Plan Unidad Móvil / Ambulancia', 'ambulance', 'BO', 'Bs', 2000.00, NULL)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  target_role = EXCLUDED.target_role,
  annual_price = EXCLUDED.annual_price,
  doctor_slots_limit = EXCLUDED.doctor_slots_limit;

-- -----------------------------------------------------------------------------
-- 2. TABLA clinics (Clínicas y Centros Médicos Privados)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.clinics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id UUID NOT NULL,
  name TEXT NOT NULL,
  clinic_type TEXT NOT NULL CHECK (
    clinic_type IN (
      'Policlínico',
      'Clínica Privada',
      'Centro Multidisciplinario',
      'Laboratorio/Diagnóstico'
    )
  ),
  logo_url TEXT,
  gallery_urls TEXT[] NOT NULL DEFAULT '{}',
  description TEXT,
  country TEXT NOT NULL DEFAULT 'Bolivia',
  city TEXT NOT NULL,
  zone TEXT NOT NULL,
  address TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  google_maps_url TEXT,
  whatsapp_reception TEXT NOT NULL,
  phone_reception TEXT NOT NULL,
  opening_hours JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_24h BOOLEAN NOT NULL DEFAULT FALSE,
  has_emergency_room BOOLEAN NOT NULL DEFAULT FALSE,
  offers_home_care BOOLEAN NOT NULL DEFAULT FALSE,
  services_offered TEXT[] NOT NULL DEFAULT '{}',
  verification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (verification_status IN ('pending', 'approved', 'rejected')),
  health_license_doc_url TEXT NOT NULL,
  legal_rep_doc_url TEXT,
  rejection_reason TEXT,
  subscription_plan_id TEXT REFERENCES public.subscription_plans(id),
  max_doctors_allowed INTEGER NOT NULL DEFAULT 5 CHECK (max_doctors_allowed >= 1),
  subscription_status TEXT NOT NULL DEFAULT 'trial'
    CHECK (subscription_status IN ('active', 'expired', 'trial')),
  subscription_expires_at TIMESTAMPTZ,
  contract_accepted_at TIMESTAMPTZ,
  contract_signer_ip TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_clinics_geo_active
  ON public.clinics (country, city, zone, is_active, verification_status);

CREATE INDEX IF NOT EXISTS idx_clinics_services_gin
  ON public.clinics USING GIN (services_offered);

-- -----------------------------------------------------------------------------
-- 3. TABLA PIVOTE clinic_doctors (Vínculo Clínica <-> Médicos con tope de cupos)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.clinic_doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES public.clinics(id) ON DELETE CASCADE,
  doctor_id TEXT NOT NULL, -- FK compatible con tabla existente de médicos
  role_label TEXT NOT NULL DEFAULT 'Especialista de Planta',
  status TEXT NOT NULL DEFAULT 'invited'
    CHECK (status IN ('invited', 'active', 'removed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (clinic_id, doctor_id)
);

-- Trigger de regla de negocio: impedir superar clinics.max_doctors_allowed en médicos activos
CREATE OR REPLACE FUNCTION public.enforce_clinic_doctor_slot_limit()
RETURNS TRIGGER AS $$
DECLARE
  v_max_allowed INTEGER;
  v_current_active INTEGER;
BEGIN
  IF NEW.status = 'active' THEN
    SELECT max_doctors_allowed INTO v_max_allowed
    FROM public.clinics
    WHERE id = NEW.clinic_id;

    SELECT COUNT(*) INTO v_current_active
    FROM public.clinic_doctors
    WHERE clinic_id = NEW.clinic_id
      AND status = 'active'
      AND (TG_OP = 'INSERT' OR id <> NEW.id);

    IF v_current_active >= COALESCE(v_max_allowed, 5) THEN
      RAISE EXCEPTION 'Límite de médicos alcanzado (% de % cupos activos). Amplíe su plan anual en Adomi.',
        v_current_active, v_max_allowed;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_enforce_clinic_doctor_slots ON public.clinic_doctors;
CREATE TRIGGER trg_enforce_clinic_doctor_slots
  BEFORE INSERT OR UPDATE ON public.clinic_doctors
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_clinic_doctor_slot_limit();

-- -----------------------------------------------------------------------------
-- 4. TABLA ambulances (Empresas y Unidades de Ambulancia Privada)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.ambulances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id UUID NOT NULL,
  company_name TEXT NOT NULL,
  logo_url TEXT,
  vehicle_photos TEXT[] NOT NULL DEFAULT '{}',
  description TEXT,
  country TEXT NOT NULL DEFAULT 'Bolivia',
  city TEXT NOT NULL,
  coverage_zones TEXT[] NOT NULL DEFAULT '{}',
  unit_types TEXT[] NOT NULL DEFAULT '{}',
  phone_emergency_direct TEXT NOT NULL,
  whatsapp_scheduled TEXT,
  is_available_now BOOLEAN NOT NULL DEFAULT FALSE,
  available_until TIMESTAMPTZ,
  operates_24_7 BOOLEAN NOT NULL DEFAULT TRUE,
  base_rate_reference TEXT NOT NULL,
  payment_methods TEXT[] NOT NULL DEFAULT '{}',
  verification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (verification_status IN ('pending', 'approved', 'rejected')),
  health_license_doc_url TEXT NOT NULL,
  rejection_reason TEXT,
  subscription_plan_id TEXT REFERENCES public.subscription_plans(id),
  subscription_status TEXT NOT NULL DEFAULT 'trial'
    CHECK (subscription_status IN ('active', 'expired', 'trial')),
  subscription_expires_at TIMESTAMPTZ,
  contract_accepted_at TIMESTAMPTZ,
  contract_signer_ip TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ambulances_live_city
  ON public.ambulances (country, city, is_available_now, is_active, verification_status);

CREATE INDEX IF NOT EXISTS idx_ambulances_zones_gin
  ON public.ambulances USING GIN (coverage_zones);

-- -----------------------------------------------------------------------------
-- 5. EXTENSIÓN ADITIVA DE RASTREO DE EVENTOS (contact_events)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL DEFAULT 'doctor'
    CHECK (entity_type IN ('doctor', 'clinic', 'ambulance')),
  entity_id TEXT NOT NULL,
  action_type TEXT NOT NULL
    CHECK (action_type IN ('whatsapp_click', 'phone_call_click', 'maps_click', 'profile_view')),
  user_id TEXT NULL,
  zone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.contact_events
  ADD COLUMN IF NOT EXISTS entity_type TEXT NOT NULL DEFAULT 'doctor',
  ADD COLUMN IF NOT EXISTS entity_id TEXT,
  ADD COLUMN IF NOT EXISTS action_type TEXT,
  ADD COLUMN IF NOT EXISTS user_id TEXT NULL,
  ADD COLUMN IF NOT EXISTS zone TEXT;

CREATE INDEX IF NOT EXISTS idx_contact_events_entity_metrics
  ON public.contact_events (entity_type, entity_id, action_type, created_at DESC);

COMMIT;
