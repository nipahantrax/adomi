import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  BadgeCheck,
  Upload,
  Video,
  Calendar,
  Check,
  QrCode,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import {
  QUICK_SPECIALTIES,
  SUBSCRIPTION_PLANS,
  PLATFORM_PHONE_DISPLAY,
} from '../../data/platformData';

export function DoctorOnboardingWizard() {
  const {
    currentUser,
    setAuthModalState,
    activeCountry,
    activeCity,
    selectCountryAndCity,
    geoCatalog,
    registerNewDoctorOnboarding,
    setDoctorViewMode,
    setQrPaymentModal,
  } = usePlatform();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: currentUser?.name?.startsWith('Dr')
      ? currentUser.name
      : 'Dr. Javier Torrico Guzmán',
    specialty: 'Medicina General',
    subspecialty: 'Atención Médica a Domicilio y Urgencias Leves',
    whatsapp: PLATFORM_PHONE_DISPLAY,
    modalities: ['domicilio', 'telemedicina'],
    licenseNumber: 'MP-41285 · Min. Salud Bolivia',
    credentialFileName: 'matricula_ministerio_salud_verificada.jpg',
    videoUploaded: true,
    videoTranscript:
      'Hola, atiendo visitas médicas a domicilio con equipamiento clínico completo y seguimiento directo por WhatsApp.',
    photo: '/images/doctor-mateo.jpg',
    zones: activeCity.zones.slice(0, 3),
    priceDomicilio: 240,
    priceTelemedicina: 110,
    priceConsultorio: 180,
    calendarConnected: true,
    planId: 'founder',
    contractAccepted: false,
  });

  const toggleArrayItem = (field, item) => {
    setForm((prev) => {
      const exists = prev[field].includes(item);
      const next = exists
        ? prev[field].filter((x) => x !== item)
        : [...prev[field], item];
      return { ...prev, [field]: next.length > 0 ? next : prev[field] };
    });
  };

  const handleFinishRegistration = () => {
    if (!form.contractAccepted) return;

    if (form.planId === 'free') {
      registerNewDoctorOnboarding({
        ...form,
        countryId: activeCountry.id,
        cityId: activeCity.id,
      });
      return;
    }

    const amount =
      form.planId === 'elite'
        ? activeCountry.eliteAnnualPrice
        : activeCountry.founderAnnualPrice;

    setQrPaymentModal({
      title:
        form.planId === 'elite'
          ? 'Suscripción Anual — Plan Élite / Clínica'
          : 'Suscripción Anual — Plan Profesional Fundador',
      amount,
      currency: activeCountry.currencySymbol,
      rail: activeCountry.paymentRail,
      onSuccess: () => {
        registerNewDoctorOnboarding({
          ...form,
          countryId: activeCountry.id,
          cityId: activeCity.id,
        });
      },
    });
  };

  return (
    <div className="mx-auto max-w-[920px] space-y-6 px-4 py-6 sm:px-6">
      {/* Cabecera + Acceso rápido si ya tiene cuenta */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-azure">
            Módulo 2 · Alta Profesional en menos de 5 minutos
          </span>
          <h1 className="display mt-0.5 text-xl text-ink sm:text-2xl">
            Uníte a la Red Médica Adomi
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setDoctorViewMode('dashboard')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2 text-xs font-extrabold text-azure hover:bg-[#E4EDFD]"
        >
          <Stethoscope className="h-4 w-4" />
          <span>Ya soy miembro → Ir a mi Escritorio</span>
        </button>
      </div>

      {/* Acceso 1 clic con Google */}
      {!currentUser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/25 bg-[#EEF4FF] p-4">
          <p className="text-xs font-semibold text-ink sm:text-sm">
            <strong>Cero contraseñas:</strong> Autocompletá tu nombre, correo y foto en
            1 clic con tu cuenta de Google.
          </p>
          <button
            type="button"
            onClick={() =>
              setAuthModalState({
                open: true,
                reason: 'Vinculá tu perfil profesional con Google en 1 clic.',
                suggestedRole: 'doctor',
              })
            }
            className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-ink shadow-2xs ring-1 ring-ink/10"
          >
            Continuar con Google
          </button>
        </div>
      )}

      {/* Barra de progreso simple (Paso 1 de 3) */}
      <div className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-extrabold text-azure">
            <span>Paso {step} de 3</span>
            <span>
              {step === 1
                ? 'Quién sos y cómo atendés'
                : step === 2
                  ? 'Verificación y Confianza'
                  : 'Zonas, Tarifas y Plan'}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-2 rounded-full transition ${
                  n <= step ? 'bg-azure' : 'bg-[#E4EDFD]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* PASO 1: QUIÉN SOS Y CÓMO ATENDÉS */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Nombre y título profesional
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
                  Especialidad principal
                </label>
                <select
                  value={form.specialty}
                  onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                  className="min-h-[46px] w-full rounded-2xl border border-ink/15 bg-[#F8FAFF] px-4 text-sm font-bold text-ink"
                >
                  {QUICK_SPECIALTIES.map((sp) => (
                    <option key={sp.id} value={sp.name}>
                      {sp.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Subespecialidad o enfoque clínico
                </label>
                <input
                  type="text"
                  value={form.subspecialty}
                  onChange={(e) => setForm({ ...form, subspecialty: e.target.value })}
                  className="min-h-[46px] w-full rounded-2xl border border-ink/15 px-4 text-sm text-ink"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  WhatsApp laboral conectado
                </label>
                <input
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="min-h-[46px] w-full rounded-2xl border border-ink/15 px-4 text-sm font-bold text-ink tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-extrabold text-ink">
                Ciudad principal de operación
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
                          setForm((prev) => ({
                            ...prev,
                            zones: ct.zones.slice(0, 3),
                          }));
                        }}
                        className={`rounded-full px-4 py-2 text-xs font-extrabold ${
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

            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-ink">
                Modalidades que ofrecés (seleccioná una o varias)
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'domicilio', label: 'A Domicilio' },
                  { id: 'telemedicina', label: 'Telemedicina' },
                  { id: 'consultorio', label: 'En Consultorio' },
                ].map((m) => {
                  const checked = form.modalities.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleArrayItem('modalities', m.id)}
                      className={`flex min-h-[48px] items-center justify-between rounded-2xl border-2 px-4 py-2.5 text-sm font-extrabold ${
                        checked
                          ? 'border-azure bg-[#EEF4FF] text-azure'
                          : 'border-ink/12 bg-white text-ink-soft'
                      }`}
                    >
                      <span>{m.label}</span>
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
                className="btn-app-blue inline-flex min-h-[50px] items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-white"
              >
                <span>Siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 2: VERIFICACIÓN Y CONFIANZA (Anti-intrusismo) */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/12 bg-[#F8FAFF] p-4">
                <p className="text-xs font-extrabold text-ink">Foto de perfil médico</p>
                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={form.photo}
                    alt="Vista previa"
                    className="h-16 w-16 rounded-2xl object-cover"
                  />
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          photo:
                            f.photo === '/images/doctor-mateo.jpg'
                              ? '/images/doctora-valeria.jpg'
                              : '/images/doctor-mateo.jpg',
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-azure/30 bg-white px-3 py-1.5 text-xs font-bold text-azure"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>Cambiar retrato</span>
                    </button>
                    <span className="text-[11px] text-slate">
                      Bata clínica o uniforme limpio
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-azure/20 bg-[#EEF4FF] p-4">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-azure">
                  <BadgeCheck className="h-4 w-4" />
                  Matrícula Ministerio de Salud / Colegio Médico
                </p>
                <input
                  type="text"
                  value={form.licenseNumber}
                  onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
                  placeholder="Ej. MP-31482 · Col. Méd. CBBA"
                  className="mt-2 min-h-[42px] w-full rounded-xl border border-azure/25 bg-white px-3 text-sm font-bold text-ink"
                />
                <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-ink">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setForm({ ...form, credentialFileName: file.name });
                    }}
                  />
                  <Upload className="h-3.5 w-3.5 text-azure" />
                  <span className="underline">
                    Adjuntado: {form.credentialFileName}
                  </span>
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-ink/12 bg-[#F8FAFF] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-ink">
                  <Video className="h-4 w-4 text-azure" />
                  Video corto de presentación de 30 segundos (Opcional · Aumenta 3x tus
                  contactos)
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  Listo para tu perfil
                </span>
              </div>
              <textarea
                rows={2}
                value={form.videoTranscript}
                onChange={(e) => setForm({ ...form, videoTranscript: e.target.value })}
                placeholder="Guion breve o mensaje de bienvenida para tus pacientes..."
                className="mt-2.5 w-full rounded-xl border border-ink/15 bg-white p-3 text-xs text-ink"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-ink/15 px-6 text-xs font-extrabold text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Atrás</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-app-blue inline-flex min-h-[50px] items-center gap-2 rounded-full px-8 py-3 text-sm font-extrabold text-white"
              >
                <span>Siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 3: ZONAS, TARIFAS, GOOGLE CALENDAR Y PLAN (1.000 Bs/año) */}
        {step === 3 && (
          <div className="space-y-6">
            {/* Zonas de cobertura */}
            <div>
              <label className="mb-2 block text-xs font-extrabold text-ink">
                Seleccioná tus zonas/barrios de cobertura en {activeCity.name}
              </label>
              <div className="flex flex-wrap gap-2">
                {activeCity.zones.map((zone) => {
                  const active = form.zones.includes(zone);
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => toggleArrayItem('zones', zone)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                        active
                          ? 'bg-azure text-white'
                          : 'border border-ink/15 bg-[#F8FAFF] text-ink'
                      }`}
                    >
                      {active ? `✓ ${zone}` : zone}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tarifas por modalidad + Google Calendar */}
            <div className="grid gap-3 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate">
                  Domicilio ({activeCountry.currencySymbol})
                </label>
                <input
                  type="number"
                  value={form.priceDomicilio}
                  onChange={(e) =>
                    setForm({ ...form, priceDomicilio: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-extrabold text-ink tabular-nums"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate">
                  Telemedicina ({activeCountry.currencySymbol})
                </label>
                <input
                  type="number"
                  value={form.priceTelemedicina}
                  onChange={(e) =>
                    setForm({ ...form, priceTelemedicina: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-extrabold text-ink tabular-nums"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate">
                  Consultorio ({activeCountry.currencySymbol})
                </label>
                <input
                  type="number"
                  value={form.priceConsultorio}
                  onChange={(e) =>
                    setForm({ ...form, priceConsultorio: e.target.value })
                  }
                  className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-extrabold text-ink tabular-nums"
                />
              </div>
              <div className="flex flex-col justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setForm((f) => ({ ...f, calendarConnected: !f.calendarConnected }))
                  }
                  className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold ${
                    form.calendarConnected
                      ? 'border-emerald-600/30 bg-emerald-50 text-emerald-800'
                      : 'border-ink/15 bg-white text-ink'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>
                    {form.calendarConnected
                      ? 'Google Calendar OK'
                      : 'Conectar Calendar'}
                  </span>
                </button>
              </div>
            </div>

            {/* Selección de Plan (0 Bs / 1.000 Bs / Élite) */}
            <div>
              <label className="mb-2 block text-xs font-extrabold text-ink">
                Elegí tu Plan de Membresía
              </label>
              <div className="grid gap-3 md:grid-cols-3">
                {SUBSCRIPTION_PLANS.map((plan) => {
                  const selected = form.planId === plan.id;
                  const displayPrice =
                    plan.id === 'free'
                      ? 0
                      : plan.id === 'founder'
                        ? activeCountry.founderAnnualPrice
                        : activeCountry.eliteAnnualPrice;

                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setForm({ ...form, planId: plan.id })}
                      className={`flex flex-col justify-between rounded-2xl border-2 p-4 text-left transition ${
                        selected
                          ? 'border-azure bg-[#EEF4FF] shadow-sm'
                          : 'border-ink/12 bg-white hover:border-azure/40'
                      }`}
                    >
                      <div>
                        <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-extrabold text-azure ring-1 ring-azure/20">
                          {plan.badge}
                        </span>
                        <h3 className="mt-2 text-sm font-extrabold text-ink">
                          {plan.name}
                        </h3>
                        <p className="mt-1 text-2xl font-extrabold text-azure tabular-nums">
                          {activeCountry.currencySymbol} {displayPrice}
                          <span className="text-xs font-semibold text-slate">
                            {' '}
                            {plan.periodLabel}
                          </span>
                        </p>
                        <ul className="mt-3 space-y-1.5 text-[11.5px] text-ink-soft">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-start gap-1.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-azure" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contrato Electrónico de Intermediación y Deslinde (Módulo 4 UX Legal) */}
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
                  Contrato de Suscripción y Deslinde de Responsabilidad:
                </strong>{' '}
                Declaro bajo responsabilidad la autenticidad de mi Matrícula
                Profesional, asumo la responsabilidad civil y penal exclusiva de mi
                acto médico, diagnósticos y honorarios, y autorizo la auditoría y
                publicación de mi perfil en Adomi.
              </span>
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-ink/15 px-6 text-xs font-extrabold text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Atrás</span>
              </button>

              <button
                type="button"
                disabled={!form.contractAccepted}
                onClick={handleFinishRegistration}
                className="btn-app-blue inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 py-3.5 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                {form.planId === 'free' ? (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>Empezar Prueba Gratis</span>
                  </>
                ) : (
                  <>
                    <QrCode className="h-4 w-4" />
                    <span>Activar con {activeCountry.paymentRail}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
