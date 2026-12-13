import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ShieldAlert,
  PhoneCall,
  MessageCircle,
  BadgeCheck,
  MapPin,
  HeartPulse,
  Activity,
  Truck,
  Wallet,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';

export function AmbulancesDirectory({ mode = 'list' }) {
  const {
    ambulances,
    selectedAmbulanceId,
    activeCity,
    activeCountry,
    activeZone,
    setActiveZone,
    legalConfig,
    setPatientScreen,
    openAmbulancesDirectory,
    openAmbulanceProfile,
    triggerEntityDirectCall,
    initiateEntityWhatsApp,
    pushRouteSilently,
  } = usePlatform();

  const [filters, setFilters] = useState({
    availableNow: false,
    uti: false,
    svb: false,
    scheduled: false,
    myZone: false,
  });

  const emergencyPhone = activeCountry?.emergencyNumbers || '160 / 911';
  const bannerMessage = (
    legalConfig?.ambulanceEmergencyBannerText ||
    '¿Emergencia crítica con riesgo de vida? Llamá primero al {EMERGENCY_NUMBERS} (emergencias). Adomi facilita el contacto directo con servicios privados y no controla tiempos de llegada ni disponibilidad en tiempo real.'
  ).replace('{EMERGENCY_NUMBERS}', emergencyPhone);

  const filteredAmbulances = useMemo(() => {
    const list = ambulances.filter((a) => {
      if (!a.is_active) return false;
      const inCity = a.cityId === activeCity.id;
      const anyInCity = ambulances.some(
        (amb) => amb.is_active && amb.cityId === activeCity.id
      );
      if (anyInCity && !inCity) return false;

      if (filters.availableNow && !a.is_available_now) return false;
      if (
        filters.uti &&
        !a.unit_types.some((u) => u.toLowerCase().includes('uti') || u.toLowerCase().includes('intensiva'))
      ) {
        return false;
      }
      if (
        filters.svb &&
        !a.unit_types.some((u) => u.toLowerCase().includes('svb') || u.toLowerCase().includes('básico'))
      ) {
        return false;
      }
      if (
        filters.scheduled &&
        !a.unit_types.some((u) => u.toLowerCase().includes('traslado'))
      ) {
        return false;
      }
      if (
        filters.myZone &&
        activeZone !== 'Todas las zonas' &&
        !a.coverage_zones.includes(activeZone)
      ) {
        return false;
      }
      return true;
    });

    // Unidades disponibles AHORA siempre primero
    return [...list].sort(
      (a, b) => Number(b.is_available_now) - Number(a.is_available_now)
    );
  }, [ambulances, activeCity.id, filters, activeZone]);

  // =========================================================================
  // PERFIL DE AMBULANCIA (`/ambulancias/[id]`)
  // =========================================================================
  if (mode === 'profile') {
    const amb =
      ambulances.find((a) => a.id === selectedAmbulanceId) || ambulances[0];

    return (
      <div className="mx-auto max-w-[1060px] space-y-6 px-4 pb-36 pt-6 sm:px-6">
        {/* Banner Superior Obligatorio de Seguridad Legal */}
        <div
          role="alert"
          className="rounded-3xl border-2 border-rose-300 bg-rose-50 p-4 text-rose-950"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-start gap-2.5 text-xs font-bold leading-relaxed sm:text-sm">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <span>{bannerMessage}</span>
            </p>
            <a
              href="tel:160"
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-rose-700"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Emergencias {emergencyPhone}</span>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={openAmbulancesDirectory}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-ink shadow-2xs ring-1 ring-ink/10"
          >
            <ArrowLeft className="h-4 w-4 text-azure" />
            <span>Volver a Ambulancias</span>
          </button>
          <span className="text-xs font-bold text-slate">{amb.city}</span>
        </div>

        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {amb.verification_status === 'approved' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
                <BadgeCheck className="h-4 w-4" />
                Habilitación Verificada ({amb.health_license_doc_url})
              </span>
            )}
            {amb.is_available_now && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Disponible ahora ({amb.available_until || '24/7'})
              </span>
            )}
          </div>

          <h1 className="display mt-3 text-2xl text-ink sm:text-3xl">
            {amb.company_name}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {amb.description}
          </p>

          {amb.vehicle_photos?.length > 0 && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {amb.vehicle_photos.map((photo, idx) => (
                <img
                  key={`${photo}-${idx}`}
                  src={photo}
                  alt={`Unidad móvil ${amb.company_name}`}
                  className="h-52 w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          )}

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl bg-[#F8FAFF] p-4">
              <h2 className="text-xs font-extrabold uppercase text-azure">
                Equipamiento y Unidades
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {amb.unit_types.map((u) => (
                  <span
                    key={u}
                    className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-ink ring-1 ring-azure/20"
                  >
                    {u}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F8FAFF] p-4">
              <h2 className="flex items-center gap-1 text-xs font-extrabold uppercase text-azure">
                <MapPin className="h-3.5 w-3.5" />
                Zonas de Cobertura
              </h2>
              <p className="mt-2 text-xs leading-relaxed font-semibold text-ink">
                {amb.coverage_zones.join(' · ')}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F8FAFF] p-4">
              <h2 className="flex items-center gap-1 text-xs font-extrabold uppercase text-azure">
                <Wallet className="h-3.5 w-3.5" />
                Tarifa Base y Pago
              </h2>
              <p className="mt-2 text-sm font-extrabold text-ink">
                {amb.base_rate_reference}
              </p>
              <p className="mt-1 text-xs text-slate">
                Acepta: {amb.payment_methods.join(', ')}
              </p>
            </div>
          </div>
        </section>

        {/* Barra Flotante Inferior Fija con Jerarquía Estricta */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-azure/20 bg-white/95 px-4 py-3 shadow-[0_-12px_30px_-12px_rgba(19,34,56,0.2)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1060px] flex-col gap-2 min-[520px]:flex-row">
            <button
              type="button"
              onClick={() =>
                triggerEntityDirectCall({
                  entityType: 'ambulance',
                  entityId: amb.id,
                  entityName: amb.company_name,
                  phoneNumber: amb.phone_emergency_direct,
                  zone: activeZone,
                })
              }
              className="flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-full bg-rose-600 px-6 py-3 text-base font-extrabold text-white shadow-lg transition hover:bg-rose-700"
            >
              <PhoneCall className="h-5 w-5 shrink-0" />
              <span>Llamar Directo Ahora ({amb.phone_emergency_direct})</span>
            </button>

            <button
              type="button"
              onClick={() =>
                initiateEntityWhatsApp({
                  entityType: 'ambulance',
                  entityId: amb.id,
                  entityName: amb.company_name,
                  whatsappNumber: amb.whatsapp_scheduled,
                  zone: activeZone,
                })
              }
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-emerald-600 bg-emerald-50 px-5 py-2.5 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Cotizar Traslado Programado (WhatsApp)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LISTADO DE AMBULANCIAS PRIVADAS (`/ambulancias`)
  // =========================================================================
  return (
    <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-6">
      {/* Banner Superior Obligatorio de Seguridad Legal */}
      <div
        role="alert"
        className="rounded-3xl border-2 border-rose-300 bg-rose-50 p-4 text-rose-950 shadow-2xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-start gap-2.5 text-xs font-bold leading-relaxed sm:text-sm">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <span>{bannerMessage}</span>
          </p>
          <a
            href="tel:160"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-rose-700"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Llamar {emergencyPhone}</span>
          </a>
        </div>
      </div>

      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setPatientScreen('home');
              pushRouteSilently('/');
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F2F6FF] px-3.5 py-1.5 text-xs font-extrabold text-ink hover:bg-[#E4EDFD]"
          >
            <ArrowLeft className="h-4 w-4 text-azure" />
            <span>Inicio</span>
          </button>
          <div>
            <h1 className="display text-xl text-ink sm:text-2xl">
              Ambulancias Privadas y Traslados en {activeCity.name}
            </h1>
            <p className="text-xs text-slate">
              Llamada directa en 1 toque para urgencias o cotización de traslados
              programados
            </p>
          </div>
        </div>
      </div>

      {/* Filtros simples con botones grandes */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() =>
            setFilters((f) => ({ ...f, availableNow: !f.availableNow }))
          }
          className={`inline-flex min-h-[46px] items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
            filters.availableNow
              ? 'bg-emerald-600 text-white'
              : 'border border-ink/15 bg-white text-ink hover:border-emerald-600'
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              filters.availableNow ? 'bg-white' : 'bg-emerald-500'
            }`}
          />
          <span>Disponible AHORA</span>
        </button>

        <button
          type="button"
          onClick={() => setFilters((f) => ({ ...f, uti: !f.uti }))}
          className={`inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
            filters.uti
              ? 'bg-rose-600 text-white'
              : 'border border-ink/15 bg-white text-ink hover:border-rose-500'
          }`}
        >
          <HeartPulse className="h-4 w-4" />
          <span>Terapia Intensiva (UTI)</span>
        </button>

        <button
          type="button"
          onClick={() => setFilters((f) => ({ ...f, svb: !f.svb }))}
          className={`inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
            filters.svb
              ? 'bg-azure text-white'
              : 'border border-ink/15 bg-white text-ink hover:border-azure'
          }`}
        >
          <Activity className="h-4 w-4" />
          <span>Soporte Básico (SVB)</span>
        </button>

        <button
          type="button"
          onClick={() => setFilters((f) => ({ ...f, scheduled: !f.scheduled }))}
          className={`inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
            filters.scheduled
              ? 'bg-azure text-white'
              : 'border border-ink/15 bg-white text-ink hover:border-azure'
          }`}
        >
          <Truck className="h-4 w-4" />
          <span>Traslado Programado</span>
        </button>

        <select
          value={activeZone}
          onChange={(e) => {
            setActiveZone(e.target.value);
            setFilters((f) => ({
              ...f,
              myZone: e.target.value !== 'Todas las zonas',
            }));
          }}
          aria-label="Filtrar ambulancia por mi zona"
          className="min-h-[46px] rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-extrabold text-ink sm:text-sm"
        >
          <option value="Todas las zonas">Mi Zona: Todas ({activeCity.name})</option>
          {activeCity.zones.map((z) => (
            <option key={z} value={z}>
              Mi Zona: {z}
            </option>
          ))}
        </select>
      </div>

      {/* Tarjetas de Ambulancia con Jerarquía Estricta de Acción en 1 Toque */}
      <div className="space-y-4">
        {filteredAmbulances.map((amb) => (
          <article
            key={amb.id}
            className="rounded-3xl border-2 border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] transition hover:border-azure/40 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="space-y-2.5 lg:max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  {amb.is_available_now ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-600/20">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Disponible ahora
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate/10 px-3 py-1 text-xs font-bold text-slate">
                      Solo traslados programados
                    </span>
                  )}

                  {amb.verification_status === 'approved' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
                      <BadgeCheck className="h-4 w-4" />
                      Habilitación Verificada
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
                    {amb.company_name}
                  </h2>
                </div>

                {/* Badges claros SVB / UTI */}
                <div className="flex flex-wrap gap-1.5">
                  {amb.unit_types.map((ut) => {
                    const isUti = ut.includes('UTI');
                    return (
                      <span
                        key={ut}
                        className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                          isUti
                            ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-300'
                            : 'bg-[#F2F6FF] text-azure'
                        }`}
                      >
                        {ut}
                      </span>
                    );
                  })}
                </div>

                <p className="flex items-start gap-1.5 text-xs text-slate sm:text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
                  <span>
                    <strong>Cobertura:</strong> {amb.coverage_zones.join(' · ')}
                  </span>
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs">
                  <span className="rounded-xl bg-[#F8FAFF] px-3 py-1.5 font-extrabold text-ink ring-1 ring-ink/8">
                    {amb.base_rate_reference}
                  </span>
                  <button
                    type="button"
                    onClick={() => openAmbulanceProfile(amb.id)}
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[#EEF4FF] px-3.5 py-2 text-xs font-extrabold text-azure hover:bg-[#DCE8FD]"
                  >
                    Ver fotos de unidad y equipamiento →
                  </button>
                </div>
              </div>

              {/* Jerarquía Estricta de Botones (1. Llamar Directo Grande / 2. WhatsApp Traslado) */}
              <div className="flex shrink-0 flex-col gap-2.5 lg:w-[330px]">
                <button
                  type="button"
                  onClick={() =>
                    triggerEntityDirectCall({
                      entityType: 'ambulance',
                      entityId: amb.id,
                      entityName: amb.company_name,
                      phoneNumber: amb.phone_emergency_direct,
                      zone: activeZone,
                    })
                  }
                  className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-full bg-rose-600 px-6 py-3.5 text-[15px] font-extrabold text-white shadow-lg transition hover:bg-rose-700"
                >
                  <PhoneCall className="h-5 w-5 shrink-0" />
                  <span>Llamar Directo Ahora</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    initiateEntityWhatsApp({
                      entityType: 'ambulance',
                      entityId: amb.id,
                      entityName: amb.company_name,
                      whatsappNumber: amb.whatsapp_scheduled,
                      zone: activeZone,
                    })
                  }
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-2 border-emerald-600/35 bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Cotizar Traslado Programado (WhatsApp)</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
