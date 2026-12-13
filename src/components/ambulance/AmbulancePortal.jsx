import { useState } from 'react';
import {
  Power,
  PhoneCall,
  MessageCircle,
  Siren,
  Home,
  CreditCard,
  BadgeCheck,
  TrendingUp,
  Download,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { computeEntityMetrics } from '../../services/expansionActions';
import { downloadSubscriptionReceipt } from '../../utils/pdfGenerator';

export function AmbulancePortal() {
  const {
    ambulances,
    activeAmbulanceAccountId,
    setActiveAmbulanceAccountId,
    ambulanceTab,
    setAmbulanceTab,
    setAmbulanceViewMode,
    contactEvents,
    entityPlans,
    activeCountry,
    openAmbulanceProfile,
    toggleAmbulanceLiveSwitch,
    updateAmbulanceDetails,
    setQrPaymentModal,
  } = usePlatform();

  const amb =
    ambulances.find((a) => a.id === activeAmbulanceAccountId) || ambulances[0];

  const metrics = computeEntityMetrics(contactEvents, 'ambulance', amb.id, {
    calls: 19,
    whatsapp: 11,
    views: 64,
  });

  const ambPlan =
    entityPlans.find((p) => p.target_role === 'ambulance') || entityPlans[2];

  const [editPhone, setEditPhone] = useState(amb.phone_emergency_direct);
  const [editRate, setEditRate] = useState(amb.base_rate_reference);

  return (
    <div className="mx-auto max-w-[1100px] space-y-6 px-4 pb-28 pt-6 sm:px-6">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <Siren className="h-6 w-6" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-rose-600">
                Panel de Ambulancia (`/panel-ambulancia`)
              </span>
              {amb.verification_status === 'approved' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10.5px] font-bold text-azure">
                  <BadgeCheck className="h-3 w-3" />
                  Habilitación Verificada
                </span>
              )}
            </div>
            <select
              value={amb.id}
              onChange={(e) => setActiveAmbulanceAccountId(e.target.value)}
              aria-label="Cambiar empresa de ambulancias activa"
              className="mt-0.5 rounded-lg border border-ink/10 bg-[#F8FAFF] px-2 py-1 text-sm font-extrabold text-ink"
            >
              {ambulances.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.company_name} ({a.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => openAmbulanceProfile(amb.id)}
            className="rounded-full border border-azure/25 bg-[#F4F8FF] px-3.5 py-2 text-xs font-extrabold text-azure"
          >
            Ver perfil público
          </button>
          <button
            type="button"
            onClick={() => setAmbulanceViewMode('onboarding')}
            className="rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink"
          >
            + Registrar otra unidad
          </button>
        </div>
      </div>

      {/* PESTAÑA 1: INICIO (Switch Maestro + Termómetro de Retorno) */}
      {ambulanceTab === 'inicio' && (
        <div className="space-y-6">
          {/* Switch Maestro */}
          <section
            className={`rounded-[2rem] border-2 p-6 transition sm:p-7 ${
              amb.is_available_now
                ? 'border-emerald-500 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                : 'border-ink/15 bg-white text-ink shadow-2xs'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                    amb.is_available_now
                      ? 'bg-white/20 text-white'
                      : 'bg-slate/10 text-slate'
                  }`}
                >
                  <Power className="h-3.5 w-3.5" />
                  {amb.is_available_now
                    ? `EN GUARDIA ACTIVA (${amb.available_until || '24 h'})`
                    : 'DISPONIBILIDAD PAUSADA'}
                </span>
                <h2 className="display mt-1.5 text-2xl sm:text-3xl">
                  Unidad Disponible AHORA
                </h2>
                <p
                  className={`mt-1 text-xs sm:text-sm ${
                    amb.is_available_now ? 'text-white/90' : 'text-slate'
                  }`}
                >
                  Posiciona a tu empresa en el primer lugar en {amb.city} y dentro del
                  acceso "Ambulancias Aliadas" de los médicos.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['2 h', '4 h', '12 h', '24 h'].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => toggleAmbulanceLiveSwitch(amb.id, true, dur)}
                    className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-extrabold transition ${
                      amb.is_available_now &&
                      amb.available_until?.startsWith(dur)
                        ? 'bg-white text-emerald-800 shadow-sm'
                        : amb.is_available_now
                          ? 'bg-white/15 text-white hover:bg-white/25'
                          : 'border border-ink/15 bg-[#F8FAFF] text-ink'
                    }`}
                  >
                    {dur}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    toggleAmbulanceLiveSwitch(amb.id, !amb.is_available_now, '12 h')
                  }
                  className={`min-h-[48px] rounded-full px-6 py-2.5 text-xs font-extrabold shadow-md ${
                    amb.is_available_now
                      ? 'bg-ink text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {amb.is_available_now ? 'Pausar Ahora' : 'Activar Guardia'}
                </button>
              </div>
            </div>
          </section>

          {/* Termómetro de Retorno */}
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
              <TrendingUp className="h-3.5 w-3.5" />
              Termómetro de Retorno Mensual · Plan {activeCountry.currencySymbol}{' '}
              {ambPlan?.annual_price}/año
            </span>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-700">
                  <PhoneCall className="h-4 w-4" />
                  Llamadas recibidas desde Adomi
                </p>
                <p className="mt-2 text-4xl font-extrabold text-ink tabular-nums">
                  {metrics.phoneCallClicks}
                </p>
                <p className="mt-1 text-xs text-slate">
                  Pacientes y médicos derivando con llamada directa
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                  <MessageCircle className="h-4 w-4" />
                  Cotizaciones de traslado por WhatsApp
                </p>
                <p className="mt-2 text-4xl font-extrabold text-ink tabular-nums">
                  {metrics.whatsappClicks}
                </p>
                <p className="mt-1 text-xs text-slate">
                  Traslados programados, clínicas y eventos
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* PESTAÑA 2: MI UNIDAD */}
      {ambulanceTab === 'unidad' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="display text-2xl text-ink">
            Configuración de Unidad, Zonas y Tarifas
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-extrabold text-ink">
                Teléfono de atención inmediata (`tel:`)
              </label>
              <input
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-bold tabular-nums"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-extrabold text-ink">
                Tarifa base referencial
              </label>
              <input
                type="text"
                value={editRate}
                onChange={(e) => setEditRate(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-ink/15 px-3 text-sm font-bold"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              updateAmbulanceDetails(amb.id, {
                phone_emergency_direct: editPhone,
                base_rate_reference: editRate,
              })
            }
            className="btn-app-blue mt-4 rounded-full px-6 py-3 text-xs font-extrabold text-white"
          >
            Guardar Cambios de Unidad
          </button>
        </section>
      )}

      {/* PESTAÑA 3: SUSCRIPCIÓN */}
      {ambulanceTab === 'suscripcion' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
            Estado de Membresía
          </span>
          <h2 className="display mt-2 text-2xl text-ink">{ambPlan?.name}</h2>
          <p className="mt-1 text-sm text-slate">
            Vence el <strong>{amb.subscription_expires_at || '2027-12-13'}</strong> ·{' '}
            {activeCountry.currencySymbol} {ambPlan?.annual_price}/año
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                setQrPaymentModal({
                  title: `Renovar ${ambPlan?.name}`,
                  amount: ambPlan?.annual_price || 2000,
                  currency: activeCountry.currencySymbol,
                  rail: activeCountry.paymentRail,
                  onSuccess: () =>
                    updateAmbulanceDetails(amb.id, {
                      subscription_status: 'active',
                      subscription_expires_at: '2028-12-13',
                    }),
                })
              }
              className="btn-app-blue flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-xs font-extrabold text-white"
            >
              <CreditCard className="h-4 w-4" />
              <span>Renovar con {activeCountry.paymentRail}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadSubscriptionReceipt(
                  {
                    id: amb.id,
                    name: amb.company_name,
                    licenseNumber: amb.health_license_doc_url,
                    planExpiresAt: amb.subscription_expires_at,
                  },
                  {
                    name: ambPlan?.name || 'Plan Unidad Móvil',
                    priceBs: ambPlan?.annual_price || 2000,
                  },
                  activeCountry.currencySymbol
                )
              }
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 text-xs font-bold text-ink"
            >
              <Download className="h-4 w-4 text-azure" />
              <span>Descargar Comprobante</span>
            </button>
          </div>
        </section>
      )}

      {/* 3 Pestañas Inferiores */}
      <nav
        aria-label="Menú inferior de ambulancia"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-azure/20 bg-white/95 px-4 py-2 backdrop-blur-xl"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          {[
            { id: 'inicio', label: 'Inicio', icon: Home },
            { id: 'unidad', label: 'Mi Unidad', icon: Siren },
            { id: 'suscripcion', label: 'Suscripción', icon: CreditCard },
          ].map((item) => {
            const Icon = item.icon;
            const active = ambulanceTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setAmbulanceTab(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center rounded-2xl py-1 text-[11px] font-extrabold ${
                  active ? 'bg-rose-50 text-rose-700' : 'text-slate hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
