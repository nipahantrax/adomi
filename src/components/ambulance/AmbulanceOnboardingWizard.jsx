import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Siren,
  Upload,
  Check,
  QrCode,
  PhoneCall,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { AMBULANCE_UNIT_TYPES } from '../../data/clinicsAmbulancesData';
import { PLATFORM_PHONE_DISPLAY } from '../../data/platformData';

export function AmbulanceOnboardingWizard() {
  const {
    currentUser,
    setAuthModalState,
    activeCountry,
    activeCity,
    selectCountryAndCity,
    geoCatalog,
    entityPlans,
    legalConfig,
    registerNewAmbulanceOnboarding,
    setAmbulanceViewMode,
    setQrPaymentModal,
  } = usePlatform();

  const ambulancePlan =
    entityPlans.find((p) => p.target_role === 'ambulance') || entityPlans[2];

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    company_name: 'Ambulancias Santa Rosa 24/7',
    coverage_zones: activeCity.zones.slice(0, 4),
    phone_emergency_direct: PLATFORM_PHONE_DISPLAY,
    whatsapp_scheduled: PLATFORM_PHONE_DISPLAY,
    unit_types: ['Soporte Vital Básico (SVB)', 'Traslado Programado'],
    operates_24_7: true,
    logo_url: '/images/adomi-logo.jpg',
    vehicle_photos: ['/images/red-medicos-bolivia.jpg'],
    health_license_doc_url: 'habilitacion_sanitaria_ambulancia_sedes.pdf',
    base_rate_reference: `SVB urbano desde ${activeCountry.currencySymbol} 260`,
    payment_methods: ['Efectivo', 'QR Simple', 'Transferencia'],
    contractAccepted: false,
  });

  const toggleArray = (field, item) => {
    setForm((prev) => {
      const exists = prev[field].includes(item);
      const next = exists
        ? prev[field].filter((x) => x !== item)
        : [...prev[field], item];
      return { ...prev, [field]: next.length ? next : prev[field] };
    });
  };

  const handleFinish = () => {
    if (!form.contractAccepted) return;
    setQrPaymentModal({
      title: `Alta Empresa de Ambulancias — ${ambulancePlan?.name || 'Plan Unidad Móvil'}`,
      amount: ambulancePlan?.annual_price || 2000,
      currency: activeCountry.currencySymbol,
      rail: activeCountry.paymentRail,
      onSuccess: () => registerNewAmbulanceOnboarding(form),
    });
  };

  return (
    <div className="mx-auto max-w-[940px] space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-rose-200 bg-white p-5 shadow-2xs">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
            Módulo Ambulancias Privadas · Alta en 3 pasos
          </span>
          <h1 className="display mt-0.5 text-xl text-ink sm:text-2xl">
            Registrá tu Flota o Unidad de Ambulancia en Adomi
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setAmbulanceViewMode('dashboard')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-extrabold text-rose-700"
        >
          <Siren className="h-4 w-4" />
          <span>Ya tengo cuenta → Panel de Ambulancia</span>
        </button>
      </div>

      {!currentUser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/25 bg-[#EEF4FF] p-4">
          <p className="text-xs font-semibold text-ink sm:text-sm">
            <strong>Acceso 1 clic Google:</strong> Vinculá el correo responsable de tu
            servicio sin contraseñas.
          </p>
          <button
            type="button"
            onClick={() =>
              setAuthModalState({
                open: true,
                reason: 'Vinculá tu cuenta de Google para gestionar tus unidades móviles.',
                suggestedRole: 'ambulance',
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
          <div className="flex items-center justify-between text-xs font-extrabold text-rose-600">
            <span>Paso {step} de 3</span>
            <span>
              {step === 1
                ? 'Teléfonos directos, zonas y tipos de unidad'
                : step === 2
                  ? 'Fotos reales y Habilitación Sanitaria obligatoria'
                  : 'Tarifas, Plan Unidad Móvil y Deslinde Operativo'}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-2 rounded-full ${
                  n <= step ? 'bg-rose-600' : 'bg-rose-100'
                }`}
              />
            ))}
          </div>
        </div>

        {/* PASO 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-extrabold text-ink">
                Nombre comercial de la empresa o unidad
              </label>
              <input
                type="text"
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                className="min-h-[46px] w-full rounded-2xl border border-ink/15 px-4 text-sm font-semibold"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-3.5">
                <label className="flex items-center gap-1.5 text-xs font-extrabold text-rose-700">
                  <PhoneCall className="h-3.5 w-3.5" />
                  Teléfono de atención inmediata (Obligatorio `tel:`)
                </label>
                <input
                  type="tel"
                  value={form.phone_emergency_direct}
                  onChange={(e) =>
                    setForm({ ...form, phone_emergency_direct: e.target.value })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-rose-300 bg-white px-3 text-sm font-extrabold tabular-nums"
                />
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-3.5">
                <label className="block text-xs font-extrabold text-emerald-800">
                  WhatsApp para cotización de traslados programados
                </label>
                <input
                  type="tel"
                  value={form.whatsapp_scheduled}
                  onChange={(e) =>
                    setForm({ ...form, whatsapp_scheduled: e.target.value })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-emerald-300 bg-white px-3 text-sm font-extrabold tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-ink">
                Ciudad de operación y zonas de cobertura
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
                          setForm((f) => ({
                            ...f,
                            coverage_zones: ct.zones.slice(0, 4),
                          }));
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                          active
                            ? 'btn-app-blue text-white'
                            : 'border border-ink/12 bg-[#F8FAFF] text-ink'
                        }`}
                      >
                        {ct.name}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeCity.zones.map((z) => {
                  const active = form.coverage_zones.includes(z);
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => toggleArray('coverage_zones', z)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        active
                          ? 'bg-azure text-white'
                          : 'border border-ink/15 bg-white text-ink'
                      }`}
                    >
                      {active ? `✓ ${z}` : z}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-ink">
                Tipos de unidad disponibles
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {AMBULANCE_UNIT_TYPES.map((ut) => {
                  const checked = form.unit_types.includes(ut);
                  return (
                    <button
                      key={ut}
                      type="button"
                      onClick={() => toggleArray('unit_types', ut)}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl border-2 px-4 text-xs font-extrabold ${
                        checked
                          ? 'border-rose-500 bg-rose-50 text-rose-800'
                          : 'border-ink/12 bg-white text-ink'
                      }`}
                    >
                      <span>{ut}</span>
                      {checked && <Check className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-rose-600 px-8 text-sm font-extrabold text-white"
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
            <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-rose-800">
                <Upload className="h-4 w-4" />
                Habilitación Sanitaria y Permiso Vigente de Unidades — Obligatorio
              </h2>
              <p className="mt-1 text-xs text-rose-900">
                Requerido por Auditoría Adomi para emitir la insignia "Habilitación
                Verificada".
              </p>
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-rose-700 shadow-2xs">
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
                <span>Documento adjunto: {form.health_license_doc_url}</span>
              </label>
            </div>

            <div className="rounded-2xl border border-ink/12 bg-[#F8FAFF] p-4">
              <p className="text-xs font-extrabold text-ink">
                Fotos reales de tus ambulancias y equipamiento
              </p>
              <div className="mt-3 flex gap-3">
                {form.vehicle_photos.map((p, idx) => (
                  <img
                    key={idx}
                    src={p}
                    alt="Ambulancia"
                    className="h-24 w-36 rounded-2xl object-cover"
                  />
                ))}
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
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-rose-600 px-8 text-sm font-extrabold text-white"
              >
                <span>Siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Tarifa base referencial ({activeCountry.currency})
                </label>
                <input
                  type="text"
                  value={form.base_rate_reference}
                  onChange={(e) =>
                    setForm({ ...form, base_rate_reference: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-bold"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Métodos de pago aceptados
                </label>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Efectivo', 'QR Simple', 'Transferencia', 'Tarjeta'].map((pm) => {
                    const active = form.payment_methods.includes(pm);
                    return (
                      <button
                        key={pm}
                        type="button"
                        onClick={() => toggleArray('payment_methods', pm)}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          active
                            ? 'bg-emerald-600 text-white'
                            : 'border border-ink/15 bg-white'
                        }`}
                      >
                        {pm}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-azure bg-[#EEF4FF] p-5">
              <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold text-azure">
                {ambulancePlan?.badge}
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-ink">
                {ambulancePlan?.name}
              </h3>
              <p className="mt-1 text-3xl font-extrabold text-azure tabular-nums">
                {activeCountry.currencySymbol} {ambulancePlan?.annual_price}{' '}
                <span className="text-xs font-semibold text-slate">/ año</span>
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-ink-soft">
                {ambulancePlan?.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-azure" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50/60 p-4 text-xs leading-relaxed text-ink">
              <input
                type="checkbox"
                checked={form.contractAccepted}
                onChange={(e) =>
                  setForm({ ...form, contractAccepted: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 shrink-0 rounded accent-rose-600"
              />
              <span>
                <strong>
                  Deslinde de Responsabilidad Operativa (se registra fecha/hora e IP):
                </strong>{' '}
                {legalConfig.ambulanceContractDeclaration}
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
                className="btn-app-blue inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 text-sm font-extrabold text-white disabled:opacity-50"
              >
                <QrCode className="h-4 w-4" />
                <span>Activar Ambulancia con {activeCountry.paymentRail}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
