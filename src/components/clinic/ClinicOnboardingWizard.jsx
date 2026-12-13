import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Building2,
  Upload,
  MapPin,
  Check,
  QrCode,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import {
  CLINIC_TYPES,
  CLINIC_SERVICE_TAGS,
} from '../../data/clinicsAmbulancesData';
import { PLATFORM_PHONE_DISPLAY } from '../../data/platformData';

export function ClinicOnboardingWizard() {
  const {
    currentUser,
    setAuthModalState,
    activeCountry,
    activeCity,
    selectCountryAndCity,
    geoCatalog,
    entityPlans,
    legalConfig,
    registerNewClinicOnboarding,
    setClinicViewMode,
    setQrPaymentModal,
  } = usePlatform();

  const clinicPlans = entityPlans.filter(
    (p) =>
      p.target_role === 'clinic' &&
      (p.country_code === activeCountry.id || p.country_code === 'bo')
  );

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: 'Policlínico Santa Clara del Valle',
    clinic_type: CLINIC_TYPES[0],
    zone: activeCity.zones[0] || 'Centro',
    address: `Av. Libertador #950, ${activeCity.name}`,
    google_maps_url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeCity.name)}`,
    whatsapp_reception: PLATFORM_PHONE_DISPLAY,
    phone_reception: PLATFORM_PHONE_DISPLAY,
    hoursWeekdays: 'Lun a Vie · 07:00 – 21:00',
    hoursSaturday: 'Sábados · 08:00 – 16:00',
    is_24h: false,
    has_emergency_room: true,
    offers_home_care: true,
    logo_url: '/images/adomi-logo.jpg',
    gallery_urls: ['/images/clinica-consultorio.jpg', '/images/service-checkup.jpg'],
    health_license_doc_url: 'habilitacion_sanitaria_sedes_2026.pdf',
    legal_rep_doc_url: 'poder_representante_legal.pdf',
    services_offered: ['Laboratorio', 'Ecografía', 'Enfermería', 'Atención a Domicilio'],
    subscription_plan_id: clinicPlans[0]?.id || 'bo-clinic-centro',
    contractAccepted: false,
  });

  const toggleService = (tag) => {
    setForm((prev) => {
      const exists = prev.services_offered.includes(tag);
      const next = exists
        ? prev.services_offered.filter((t) => t !== tag)
        : [...prev.services_offered, tag];
      return { ...prev, services_offered: next.length ? next : prev.services_offered };
    });
  };

  const selectedPlan =
    clinicPlans.find((p) => p.id === form.subscription_plan_id) || clinicPlans[0];

  const handleFinish = () => {
    if (!form.contractAccepted) return;

    setQrPaymentModal({
      title: `Alta Institucional — ${selectedPlan?.name || 'Plan Centro Médico'}`,
      amount: selectedPlan?.annual_price || 3000,
      currency: activeCountry.currencySymbol,
      rail: activeCountry.paymentRail,
      onSuccess: () => {
        registerNewClinicOnboarding(form);
      },
    });
  };

  return (
    <div className="mx-auto max-w-[960px] space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0097DB]">
            Módulo Clínicas · Alta Institucional en 3 pasos
          </span>
          <h1 className="display mt-0.5 text-xl text-ink sm:text-2xl">
            Registrá tu Clínica o Centro Médico en Adomi
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setClinicViewMode('dashboard')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2 text-xs font-extrabold text-azure"
        >
          <Building2 className="h-4 w-4" />
          <span>Ya tengo cuenta → Panel de Clínica</span>
        </button>
      </div>

      {!currentUser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/25 bg-[#EEF4FF] p-4">
          <p className="text-xs font-semibold text-ink sm:text-sm">
            <strong>Continuar con Google:</strong> Vinculá el correo del director o
            representante legal en 1 clic sin crear contraseñas.
          </p>
          <button
            type="button"
            onClick={() =>
              setAuthModalState({
                open: true,
                reason: 'Vinculá tu cuenta de Google para administrar tu Clínica.',
                suggestedRole: 'clinic',
              })
            }
            className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-ink shadow-2xs ring-1 ring-ink/10"
          >
            Continuar con Google
          </button>
        </div>
      )}

      <div className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#0097DB]">
            <span>Paso {step} de 3</span>
            <span>
              {step === 1
                ? 'Datos institucionales, ubicación y recepción'
                : step === 2
                  ? 'Logo, fotos y Habilitación Sanitaria SEDES'
                  : 'Servicios, Plan Anual y Deslinde Institucional'}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-2 rounded-full ${
                  n <= step ? 'bg-[#0097DB]' : 'bg-[#E4EDFD]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* PASO 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Nombre de la Clínica / Centro
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="min-h-[46px] w-full rounded-2xl border border-ink/15 px-4 text-sm font-semibold text-ink"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Tipo de establecimiento
                </label>
                <select
                  value={form.clinic_type}
                  onChange={(e) => setForm({ ...form, clinic_type: e.target.value })}
                  className="min-h-[46px] w-full rounded-2xl border border-ink/15 bg-[#F8FAFF] px-4 text-sm font-bold text-ink"
                >
                  {CLINIC_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-extrabold text-ink">
                Ciudad y Zona de ubicación
              </label>
              <div className="flex flex-wrap gap-2">
                {geoCatalog.flatMap((c) =>
                  c.cities.map((ct) => {
                    const active =
                      c.id === activeCountry.id && ct.id === activeCity.id;
                    return (
                      <button
                        key={ct.id}
                        type="button"
                        onClick={() => {
                          selectCountryAndCity(c.id, ct.id);
                          setForm((f) => ({ ...f, zone: ct.zones[0] || 'Centro' }));
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                          active
                            ? 'btn-app-blue text-white'
                            : 'border border-ink/12 bg-[#F8FAFF] text-ink'
                        }`}
                      >
                        {ct.name} ({c.country})
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Zona / Barrio
                </label>
                <select
                  value={form.zone}
                  onChange={(e) => setForm({ ...form, zone: e.target.value })}
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 bg-[#F8FAFF] px-3 text-sm font-bold"
                >
                  {activeCity.zones.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Dirección exacta + Pin Google Maps
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="min-h-[44px] flex-1 rounded-xl border border-ink/15 px-3 text-sm"
                  />
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#EEF4FF] px-3 text-xs font-bold text-azure">
                    <MapPin className="h-3.5 w-3.5" /> Pin OK
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  WhatsApp de Recepción
                </label>
                <input
                  type="tel"
                  value={form.whatsapp_reception}
                  onChange={(e) =>
                    setForm({ ...form, whatsapp_reception: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Teléfono fijo / línea directa Recepción
                </label>
                <input
                  type="tel"
                  value={form.phone_reception}
                  onChange={(e) =>
                    setForm({ ...form, phone_reception: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-bold tabular-nums"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
              {[
                { key: 'is_24h', label: 'Atención 24 Horas' },
                { key: 'has_emergency_room', label: 'Sala de Guardia / Urgencias' },
                { key: 'offers_home_care', label: 'Ofrece Brigada a Domicilio' },
              ].map((flag) => (
                <label
                  key={flag.key}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/12 bg-[#F8FAFF] px-3.5 py-2"
                >
                  <input
                    type="checkbox"
                    checked={form[flag.key]}
                    onChange={(e) =>
                      setForm({ ...form, [flag.key]: e.target.checked })
                    }
                    className="h-4 w-4 accent-azure"
                  />
                  <span>{flag.label}</span>
                </label>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-app-blue inline-flex min-h-[48px] items-center gap-2 rounded-full px-8 text-sm font-extrabold text-white"
              >
                <span>Siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="rounded-2xl border-2 border-azure/25 bg-[#EEF4FF] p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-azure">
                <Upload className="h-4 w-4" />
                Habilitación Sanitaria Vigente (SEDES / Autoridad de Salud) — Obligatoria
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Tu documento será auditado por Torre de Control antes de otorgar el
                sello institucional "Centro Verificado".
              </p>
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-azure shadow-2xs ring-1 ring-azure/20">
                <input
                  type="file"
                  accept=".pdf,image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setForm({ ...form, health_license_doc_url: f.name });
                  }}
                />
                <Upload className="h-4 w-4" />
                <span>Subir PDF o Foto: {form.health_license_doc_url}</span>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/12 bg-[#F8FAFF] p-4">
                <p className="text-xs font-extrabold text-ink">
                  Documentación Representante Legal / NIT
                </p>
                <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-azure underline">
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setForm({ ...form, legal_rep_doc_url: f.name });
                    }}
                  />
                  <span>Archivo: {form.legal_rep_doc_url}</span>
                </label>
              </div>

              <div className="rounded-2xl border border-ink/12 bg-[#F8FAFF] p-4">
                <p className="text-xs font-extrabold text-ink">
                  Galería del Centro (Fachada / Consultorios)
                </p>
                <div className="mt-2 flex gap-2">
                  {form.gallery_urls.map((g, i) => (
                    <img
                      key={i}
                      src={g}
                      alt=""
                      className="h-14 w-20 rounded-xl object-cover"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-ink/15 px-6 text-xs font-extrabold"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Atrás</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-app-blue inline-flex min-h-[48px] items-center gap-2 rounded-full px-8 text-sm font-extrabold text-white"
              >
                <span>Siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-xs font-extrabold text-ink">
                Servicios ofrecidos en la clínica (etiquetas filtrables)
              </label>
              <div className="flex flex-wrap gap-2">
                {CLINIC_SERVICE_TAGS.map((tag) => {
                  const active = form.services_offered.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleService(tag)}
                      className={`rounded-full px-3.5 py-2 text-xs font-extrabold ${
                        active
                          ? 'bg-azure text-white'
                          : 'border border-ink/15 bg-[#F8FAFF] text-ink'
                      }`}
                    >
                      {active ? `✓ ${tag}` : tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-extrabold text-ink">
                Elegí tu Plan Anual de Clínica
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                {clinicPlans.map((plan) => {
                  const selected = form.subscription_plan_id === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() =>
                        setForm({ ...form, subscription_plan_id: plan.id })
                      }
                      className={`rounded-2xl border-2 p-4 text-left transition ${
                        selected
                          ? 'border-azure bg-[#EEF4FF] shadow-sm'
                          : 'border-ink/12 bg-white'
                      }`}
                    >
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-extrabold text-azure ring-1 ring-azure/20">
                        {plan.badge}
                      </span>
                      <h3 className="mt-2 text-base font-extrabold text-ink">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-2xl font-extrabold text-azure tabular-nums">
                        {activeCountry.currencySymbol} {plan.annual_price}
                        <span className="text-xs font-semibold text-slate">
                          {' '}
                          / año ({plan.doctor_slots_limit} médicos)
                        </span>
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-ink-soft">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-1.5">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-azure" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contrato electrónico obligatorio con sello de fecha/IP */}
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-azure/25 bg-[#F4F8FF] p-4 text-xs leading-relaxed text-ink">
              <input
                type="checkbox"
                checked={form.contractAccepted}
                onChange={(e) =>
                  setForm({ ...form, contractAccepted: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded accent-azure"
              />
              <span>
                <strong>
                  Términos y Deslinde Institucional (se registra fecha/hora e IP):
                </strong>{' '}
                {legalConfig.clinicContractDeclaration}
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-ink/15 px-6 text-xs font-extrabold"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Atrás</span>
              </button>

              <button
                type="button"
                disabled={!form.contractAccepted}
                onClick={handleFinish}
                className="btn-app-blue inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <QrCode className="h-4 w-4" />
                <span>Activar Clínica con {activeCountry.paymentRail}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
