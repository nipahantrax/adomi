import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  BadgeCheck,
  MapPin,
  Clock,
  MessageCircle,
  Phone,
  FlaskConical,
  ScanLine,
  Home,
  Users,
  ExternalLink,
  Star,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';

export function ClinicsDirectory({ mode = 'list' }) {
  const {
    clinics,
    clinicDoctors,
    doctors,
    selectedClinicId,
    activeCity,
    activeCountry,
    setPatientScreen,
    openClinicsDirectory,
    openClinicProfile,
    openDoctorProfile,
    initiateEntityWhatsApp,
    triggerEntityDirectCall,
    openClinicGoogleMaps,
    pushRouteSilently,
  } = usePlatform();

  const [filters, setFilters] = useState({
    openNow: false,
    is24h: false,
    lab: false,
    imaging: false,
    homeCare: false,
    verifiedOnly: false,
  });

  const toggleFilter = (key) =>
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));

  const filteredClinics = useMemo(() => {
    return clinics.filter((c) => {
      if (!c.is_active) return false;
      const inCity = c.cityId === activeCity.id;
      const anyInCity = clinics.some((cl) => cl.is_active && cl.cityId === activeCity.id);
      if (anyInCity && !inCity) return false;

      if (filters.openNow && !c.opening_hours?.isOpenNow && !c.is_24h) return false;
      if (filters.is24h && !c.is_24h) return false;
      if (filters.lab && !c.services_offered.includes('Laboratorio')) return false;
      if (
        filters.imaging &&
        !c.services_offered.includes('Rayos X') &&
        !c.services_offered.includes('Ecografía')
      ) {
        return false;
      }
      if (
        filters.homeCare &&
        !c.offers_home_care &&
        !c.services_offered.includes('Atención a Domicilio')
      ) {
        return false;
      }
      if (filters.verifiedOnly && c.verification_status !== 'approved') return false;
      return true;
    });
  }, [clinics, activeCity.id, filters]);

  // =========================================================================
  // VISTA DE PERFIL DE CLÍNICA (`/clinicas/[id]`)
  // =========================================================================
  if (mode === 'profile') {
    const clinic =
      clinics.find((c) => c.id === selectedClinicId) || clinics[0];

    const linkedDoctorRecords = clinicDoctors
      .filter((cd) => cd.clinic_id === clinic.id && cd.status === 'active')
      .map((cd) => {
        const doc = doctors.find((d) => d.id === cd.doctor_id);
        return doc ? { ...doc, clinicRoleLabel: cd.role_label } : null;
      })
      .filter(Boolean);

    return (
      <div className="mx-auto max-w-[1100px] space-y-6 px-4 pb-32 pt-6 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={openClinicsDirectory}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-ink shadow-2xs ring-1 ring-ink/10 hover:bg-[#EEF4FF]"
          >
            <ArrowLeft className="h-4 w-4 text-azure" />
            <span>Volver a Clínicas</span>
          </button>
          <span className="text-xs font-bold text-slate">
            {clinic.clinic_type} · {clinic.city}
          </span>
        </div>

        {/* Cabecera Institucional + Galería + Cómo llegar */}
        <section className="overflow-hidden rounded-[2rem] border border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <img
                src={clinic.logo_url || '/images/adomi-logo.jpg'}
                alt={clinic.name}
                className="h-18 w-18 shrink-0 rounded-2xl border border-azure/15 bg-white object-contain p-1.5 sm:h-20 sm:w-20"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {clinic.verification_status === 'approved' ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
                      <BadgeCheck className="h-4 w-4" />
                      Centro Verificado ({clinic.health_license_doc_url})
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                      Habilitación en auditoría
                    </span>
                  )}

                  {clinic.is_24h && (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
                      Guardia 24 Horas
                    </span>
                  )}
                </div>

                <h1 className="display text-2xl text-ink sm:text-3xl">
                  {clinic.name}
                </h1>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-slate sm:text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-azure" />
                  <span>
                    {clinic.address} · Zona {clinic.zone}, {clinic.city}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openClinicGoogleMaps(clinic)}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-azure bg-[#EEF4FF] px-5 py-2.5 text-xs font-extrabold text-azure transition hover:bg-[#DCE8FD]"
            >
              <MapPin className="h-4 w-4" />
              <span>Cómo llegar (Google Maps)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {clinic.description}
          </p>

          {/* Galería de fotos */}
          {clinic.gallery_urls?.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {clinic.gallery_urls.slice(0, 3).map((imgUrl, idx) => (
                <img
                  key={`${imgUrl}-${idx}`}
                  src={imgUrl}
                  alt={`${clinic.name} foto ${idx + 1}`}
                  loading="lazy"
                  className="h-44 w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          )}
        </section>

        {/* Grilla de Servicios Disponibles y Horarios */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-7">
            <span className="text-xs font-extrabold uppercase tracking-wider text-azure">
              Infraestructura y Diagnóstico
            </span>
            <h2 className="display mt-1 text-xl text-ink">
              Servicios Disponibles en el Centro
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {clinic.services_offered.map((srv) => (
                <div
                  key={srv}
                  className="flex items-center gap-2 rounded-2xl border border-azure/15 bg-[#F8FAFF] px-3.5 py-3 text-xs font-extrabold text-ink"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-azure" />
                  <span>{srv}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-azure">
              Atención al Paciente
            </span>
            <h2 className="display mt-1 text-xl text-ink">Horarios de Recepción</h2>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-3.5 py-2.5">
                <span className="font-bold text-slate">Lunes a Viernes</span>
                <strong className="text-ink">
                  {clinic.opening_hours?.weekdays || '07:30 – 20:30'}
                </strong>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-3.5 py-2.5">
                <span className="font-bold text-slate">Sábados</span>
                <strong className="text-ink">
                  {clinic.opening_hours?.saturday || '08:00 – 14:00'}
                </strong>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-3.5 py-2.5">
                <span className="font-bold text-slate">Domingos y Feriados</span>
                <strong className="text-emerald-700">
                  {clinic.opening_hours?.sunday || 'Guardia'}
                </strong>
              </div>
            </div>
          </section>
        </div>

        {/* Sección "Nuestros Especialistas" (conecta directo al perfil individual existente) */}
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-azure">
                Plantel Médico Vinculado
              </span>
              <h2 className="display mt-1 text-xl text-ink sm:text-2xl">
                Nuestros Especialistas ({linkedDoctorRecords.length})
              </h2>
            </div>
            <span className="text-xs text-slate">
              Tocá cualquier profesional para ver su perfil individual y agenda
            </span>
          </div>

          {linkedDoctorRecords.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-[#F8FAFF] p-4 text-xs text-slate">
              El centro está actualizando su nómina de especialistas vinculados.
            </p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {linkedDoctorRecords.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => {
                    pushRouteSilently('/');
                    openDoctorProfile(doc.id);
                  }}
                  className="group flex items-start gap-3.5 rounded-2xl border border-azure/15 bg-[#F8FAFF] p-4 text-left transition hover:-translate-y-0.5 hover:border-azure hover:bg-white hover:shadow-md"
                >
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10px] font-extrabold text-azure">
                      {doc.clinicRoleLabel}
                    </span>
                    <h3 className="mt-1 truncate text-sm font-extrabold text-ink group-hover:text-azure">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate">
                      {doc.specialty}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-ink">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {doc.rating} · Consulta {activeCountry.currencySymbol}{' '}
                      {doc.prices.consultorio || doc.prices.domicilio}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Barra Flotante Inferior Fija de Clínica */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-azure/20 bg-white/95 px-4 py-3 shadow-[0_-12px_30px_-12px_rgba(19,34,56,0.2)] backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-2 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
            <div className="hidden md:block">
              <p className="text-sm font-extrabold text-ink">{clinic.name}</p>
              <p className="text-xs text-slate">
                Zona {clinic.zone} · Recepción directa verificada
              </p>
            </div>

            <div className="flex flex-1 flex-col gap-2 min-[480px]:flex-row sm:max-w-xl">
              <button
                type="button"
                onClick={() =>
                  initiateEntityWhatsApp({
                    entityType: 'clinic',
                    entityId: clinic.id,
                    entityName: clinic.name,
                    whatsappNumber: clinic.whatsapp_reception,
                    zone: clinic.zone,
                  })
                }
                className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>Contactar Recepción por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerEntityDirectCall({
                    entityType: 'clinic',
                    entityId: clinic.id,
                    entityName: clinic.name,
                    phoneNumber: clinic.phone_reception,
                    zone: clinic.zone,
                  })
                }
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-azure bg-[#EEF4FF] px-5 py-2.5 text-xs font-extrabold text-azure hover:bg-[#DCE8FD] sm:min-h-[50px] sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Llamar a Recepción</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LISTADO DE CLÍNICAS PRIVADAS (`/clinicas`)
  // =========================================================================
  return (
    <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-6">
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
              Clínicas y Centros Médicos en {activeCity.name}
            </h1>
            <p className="text-xs text-slate">
              Centros habilitados con laboratorio, imagenología, guardia y atención
              domiciliaria
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
          {filteredClinics.length} centros disponibles
        </span>
      </div>

      {/* Filtros rápidos (chips horizontales) */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { key: 'openNow', label: 'Abierta ahora', icon: Clock },
          { key: 'is24h', label: '24 Horas', icon: Building2 },
          { key: 'lab', label: 'Laboratorio', icon: FlaskConical },
          { key: 'imaging', label: 'Rayos X / Ecografía', icon: ScanLine },
          { key: 'homeCare', label: 'Atención a Domicilio', icon: Home },
          { key: 'verifiedOnly', label: 'Verificada', icon: BadgeCheck },
        ].map((chip) => {
          const Icon = chip.icon;
          const active = filters[chip.key];
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => toggleFilter(chip.key)}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                active
                  ? 'bg-azure text-white'
                  : 'border border-ink/12 bg-white text-ink hover:border-azure'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{chip.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tarjetas de Clínicas */}
      {filteredClinics.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center">
          <p className="text-base font-extrabold text-ink">
            No hay clínicas que coincidan con todos los filtros activos
          </p>
          <button
            type="button"
            onClick={() =>
              setFilters({
                openNow: false,
                is24h: false,
                lab: false,
                imaging: false,
                homeCare: false,
                verifiedOnly: false,
              })
            }
            className="btn-app-blue mt-3 rounded-full px-5 py-2.5 text-xs font-extrabold text-white"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredClinics.map((clinic) => {
            const linkedCount = clinicDoctors.filter(
              (cd) => cd.clinic_id === clinic.id && cd.status === 'active'
            ).length;

            return (
              <article
                key={clinic.id}
                className="flex flex-col justify-between rounded-3xl border border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] transition hover:border-azure/40"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <img
                      src={clinic.gallery_urls?.[0] || clinic.logo_url}
                      alt={clinic.name}
                      loading="lazy"
                      className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {clinic.verification_status === 'approved' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[11px] font-extrabold text-azure">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            Centro Verificado
                          </span>
                        )}
                        {clinic.is_24h && (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                            24 Horas
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg font-extrabold leading-snug text-ink">
                        {clinic.name}
                      </h2>
                      <p className="flex items-center gap-1 text-xs text-slate">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-azure" />
                        <span className="truncate">
                          {clinic.city} · Zona {clinic.zone}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Etiquetas de servicios clave */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {clinic.services_offered.slice(0, 6).map((srv) => (
                      <span
                        key={srv}
                        className="rounded-full bg-[#F4F8FF] px-2.5 py-1 text-[11px] font-bold text-ink-soft"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-azure">
                    <Users className="h-3.5 w-3.5" />
                    <span>{linkedCount} especialistas vinculados en Adomi</span>
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-ink/8 pt-4">
                  <button
                    type="button"
                    onClick={() => openClinicProfile(clinic.id)}
                    className="min-h-[46px] rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2.5 text-xs font-extrabold text-azure transition hover:bg-[#E4EDFD]"
                  >
                    Ver Clínica
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      initiateEntityWhatsApp({
                        entityType: 'clinic',
                        entityId: clinic.id,
                        entityName: clinic.name,
                        whatsappNumber: clinic.whatsapp_reception,
                        zone: clinic.zone,
                      })
                    }
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp Recepción</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
