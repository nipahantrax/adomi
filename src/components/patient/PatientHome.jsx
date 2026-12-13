import { useState, useMemo } from 'react';
import {
  Home,
  Smartphone,
  Building2,
  Search,
  MapPin,
  Stethoscope,
  Baby,
  HeartPulse,
  ShieldPlus,
  Syringe,
  Activity,
  UserCheck,
  Ear,
  BadgeCheck,
  Star,
  Clock,
  Sparkles,
  MessageCircle,
  ArrowRight,
  Users,
  Siren,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import {
  MODALITIES,
  QUICK_SPECIALTIES,
  translateSymptomQuery,
} from '../../data/platformData';

const SPECIALTY_ICONS = {
  Stethoscope,
  Baby,
  HeartPulse,
  ShieldPlus,
  Syringe,
  Activity,
  UserCheck,
  Ear,
};

const MODALITY_ICONS = {
  domicilio: Home,
  telemedicina: Smartphone,
  consultorio: Building2,
};

export function PatientHome() {
  const {
    activeCity,
    activeCountry,
    activeZone,
    setActiveZone,
    searchModality,
    setSearchModality,
    runGuidedSearch,
    doctors,
    openDoctorProfile,
    openClinicsDirectory,
    openAmbulancesDirectory,
    initiateTrackedWhatsApp,
    setFamilyPacksModalOpen,
  } = usePlatform();

  const [localQuery, setLocalQuery] = useState('');

  const symptomTranslation = useMemo(
    () => translateSymptomQuery(localQuery),
    [localQuery]
  );

  // Médicos activos en vivo ("Disponibles a Domicilio Ahora")
  const liveAvailableDoctors = useMemo(() => {
    const inCity = doctors.filter(
      (d) =>
        !d.suspended &&
        d.availableNow &&
        d.countryId === activeCountry.id &&
        d.cityId === activeCity.id
    );
    if (inCity.length > 0) return inCity;
    return doctors.filter((d) => !d.suspended && d.availableNow);
  }, [doctors, activeCountry.id, activeCity.id]);

  const handleMainSearch = (e) => {
    e?.preventDefault();
    runGuidedSearch({
      modality: searchModality,
      query: localQuery.trim(),
      zone: activeZone,
      specialty: symptomTranslation ? symptomTranslation.specialty : '',
    });
  };

  return (
    <div className="mx-auto max-w-[1340px] space-y-10 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* BLOQUE 1: BUSCADOR GUIADO EN 3 TOQUES */}
      <section
        aria-labelledby="home-hero-title"
        className="overflow-hidden rounded-[2rem] border border-azure/15 bg-white shadow-[var(--shadow-card)]"
      >
        <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-3.5 py-1.5 text-xs font-extrabold text-[#0097DB]">
              <span className="h-2 w-2 rounded-full bg-[#06D6A0]" />
              Adomi en {activeCity.name} · Médicos a Domicilio & Telemedicina
            </span>

            <h1
              id="home-hero-title"
              className="display mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-ink"
            >
              ¿Qué médico necesitás hoy?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">
              Elegí cómo querés ser atendido, escribí tu síntoma en palabras simples y
              contactá directo por WhatsApp sin crear contraseñas.
            </p>

            {/* 3 Modalidades de Médicos + 2 Accesos Directos Grandes: Clínicas y Ambulancias */}
            <div
              role="tablist"
              aria-label="Modalidad de atención médica"
              className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
            >
              {MODALITIES.map((mod) => {
                const Icon = MODALITY_ICONS[mod.id] || Home;
                const isSelected = searchModality === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSearchModality(mod.id)}
                    className={`flex min-h-[58px] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
                      isSelected
                        ? 'border-azure bg-[#EEF4FF] text-ink shadow-xs'
                        : 'border-ink/10 bg-white text-ink-soft hover:border-azure/40'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isSelected ? 'btn-app-blue text-white' : 'bg-[#F2F6FF] text-azure'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-sm font-extrabold leading-tight">
                        {mod.label}
                      </span>
                      <span className="block text-[11px] text-slate">{mod.helper}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Accesos Grandes Adicionales: Clínicas Privadas y Ambulancias Privadas */}
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={openClinicsDirectory}
                className="flex min-h-[58px] items-center justify-between gap-3 rounded-2xl border-2 border-[#0097DB]/25 bg-[#F2F9FF] px-4 py-3 text-left transition hover:border-[#0097DB] hover:bg-[#E4F3FF]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0097DB] text-white">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-sm font-extrabold leading-tight text-ink">
                      Clínicas Privadas
                    </span>
                    <span className="block text-[11px] text-slate">
                      Guardia 24h, Lab, Rayos X y especialistas
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#0097DB]" />
              </button>

              <button
                type="button"
                onClick={openAmbulancesDirectory}
                className="flex min-h-[58px] items-center justify-between gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50 px-4 py-3 text-left transition hover:border-rose-600 hover:bg-rose-100/80"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-xs">
                    <Siren className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-sm font-extrabold leading-tight text-rose-950">
                      Ambulancias Privadas
                    </span>
                    <span className="block text-[11px] font-semibold text-rose-800">
                      Llamada directa SVB / UTI y traslados
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-rose-600" />
              </button>
            </div>

            {/* Formulario Guiado: Síntoma / Especialidad + Zona + Buscar */}
            <form onSubmit={handleMainSearch} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="relative sm:col-span-7">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-azure" />
                  <input
                    type="text"
                    value={localQuery}
                    onChange={(e) => setLocalQuery(e.target.value)}
                    placeholder="Escribí especialidad o síntoma (ej. Pediatra, fiebre, dolor de oído)"
                    aria-label="Especialidad o síntoma"
                    className="min-h-[52px] w-full rounded-2xl border border-ink/15 bg-[#F8FAFF] pl-12 pr-4 text-[15px] font-medium text-ink placeholder:text-slate/75 focus:border-azure focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="relative sm:col-span-5">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-azure" />
                  <select
                    value={activeZone}
                    onChange={(e) => setActiveZone(e.target.value)}
                    aria-label="Seleccionar zona o barrio"
                    className="min-h-[52px] w-full rounded-2xl border border-ink/15 bg-[#F8FAFF] pl-10 pr-4 text-[14px] font-bold text-ink focus:border-azure focus:bg-white focus:outline-none"
                  >
                    <option value="Todas las zonas">
                      Todas las zonas ({activeCity.name})
                    </option>
                    {activeCity.zones.map((z) => (
                      <option key={z} value={z}>
                        Zona {z}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Traductor en vivo de síntoma cotidiano -> especialidad técnica */}
              {symptomTranslation && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-azure/25 bg-[#EEF4FF] px-4 py-2.5 text-xs">
                  <span className="font-semibold text-ink">
                    Detectamos <strong>{symptomTranslation.everydayLabel}</strong> →
                    Especialidad recomendada:{' '}
                    <strong className="text-azure">
                      {symptomTranslation.specialty}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      runGuidedSearch({
                        modality: searchModality,
                        query: localQuery,
                        zone: activeZone,
                        specialty: symptomTranslation.specialty,
                      })
                    }
                    className="font-extrabold text-azure underline"
                  >
                    Ver especialistas ahora →
                  </button>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-bold text-slate">Ejemplos rápidos:</span>
                  {['Fiebre en niños', 'Presión alta', 'Dolor de oído', 'Suero en casa'].map(
                    (sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => {
                          setLocalQuery(sample);
                          const tr = translateSymptomQuery(sample);
                          runGuidedSearch({
                            modality: searchModality,
                            query: sample,
                            zone: activeZone,
                            specialty: tr?.specialty || '',
                          });
                        }}
                        className="rounded-full border border-azure/20 bg-white px-3 py-1 font-bold text-ink-soft transition hover:border-azure hover:bg-[#EEF4FF] hover:text-azure"
                      >
                        {sample}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-app-blue inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[15px] font-extrabold text-white transition"
                >
                  <Search className="h-4 w-4" />
                  <span>Buscar Médico</span>
                </button>
              </div>
            </form>

            {/* Accesos Rápidos (8 tarjetas visuales grandes) */}
            <div className="mt-7">
              <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-slate">
                Accesos rápidos sin escribir
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {QUICK_SPECIALTIES.map((sp) => {
                  const Icon = SPECIALTY_ICONS[sp.iconName] || Stethoscope;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() =>
                        runGuidedSearch({
                          modality: searchModality,
                          query: '',
                          zone: activeZone,
                          specialty: sp.name,
                        })
                      }
                      className="group flex min-h-[72px] flex-col justify-between rounded-2xl border border-azure/12 bg-[#F8FAFF] p-3 text-left transition hover:-translate-y-0.5 hover:border-azure hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E4EDFD] text-azure transition group-hover:bg-azure group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate/60 transition group-hover:translate-x-0.5 group-hover:text-azure" />
                      </div>
                      <div className="mt-2">
                        <span className="block text-[13px] font-extrabold leading-tight text-ink">
                          {sp.name}
                        </span>
                        <span className="mt-0.5 line-clamp-1 block text-[11px] text-slate">
                          {sp.subtitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Imagen limpia sin marco de la Red Médica Boliviana a Domicilio */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#EEF4FF] to-white p-3">
              <img
                src="/images/red-medicos-bolivia.jpg"
                alt="Red de médicos bolivianos verificados que atienden a domicilio"
                fetchPriority="high"
                className="h-auto w-full rounded-2xl object-cover"
              />
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-white p-2.5 shadow-2xs ring-1 ring-azure/10">
                  <p className="text-base font-extrabold text-azure tabular-nums">100%</p>
                  <p className="text-[11px] font-semibold text-slate">
                    Matrícula verificada
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-2.5 shadow-2xs ring-1 ring-azure/10">
                  <p className="text-base font-extrabold text-ink tabular-nums">~30 min</p>
                  <p className="text-[11px] font-semibold text-slate">
                    Llegada a domicilio
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-2.5 shadow-2xs ring-1 ring-azure/10">
                  <p className="text-base font-extrabold text-emerald-700">WhatsApp</p>
                  <p className="text-[11px] font-semibold text-slate">
                    Trato directo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 2: CARRUSEL "DISPONIBLES A DOMICILIO AHORA" (En vivo desde el switch del médico) */}
      <section aria-labelledby="live-doctors-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 ring-1 ring-emerald-600/20">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Disponibilidad activada en vivo
            </span>
            <h2
              id="live-doctors-heading"
              className="display mt-1.5 text-2xl text-ink sm:text-3xl"
            >
              Disponibles a Domicilio Ahora
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              runGuidedSearch({
                modality: 'domicilio',
                query: '',
                zone: activeZone,
                specialty: '',
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-azure shadow-2xs ring-1 ring-azure/20 transition hover:bg-[#EEF4FF]"
          >
            <span>Ver todos en el Radar</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="no-scrollbar -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-2">
          {liveAvailableDoctors.map((doc) => (
            <article
              key={doc.id}
              className="flex w-[85vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] transition hover:border-azure/40 sm:w-[330px]"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-2xl object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Disponible ({doc.availableBlock})
                    </span>
                    <h3 className="mt-1 truncate text-[16px] font-extrabold text-ink">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-bold text-azure">{doc.specialty}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  {doc.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2.5 py-1 font-bold text-azure">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Matrícula Verificada
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 font-bold text-ink">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {doc.rating} ({doc.reviewsCount})
                  </span>
                </div>

                <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-azure" />
                  <span className="truncate">Zonas: {doc.zones.slice(0, 3).join(', ')}</span>
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Llegada estimada: ~{doc.etaMinutes} min</span>
                </p>
              </div>

              <div className="mt-4 border-t border-ink/8 pt-3.5">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-slate">
                    Visita a domicilio desde
                  </span>
                  <span className="text-lg font-extrabold text-ink tabular-nums">
                    {activeCountry.currencySymbol} {doc.prices.domicilio}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openDoctorProfile(doc.id)}
                    className="min-h-[44px] rounded-full border border-azure/25 bg-[#F4F8FF] px-3 py-2 text-xs font-extrabold text-azure transition hover:bg-[#E4EDFD]"
                  >
                    Ver Perfil
                  </button>
                  <button
                    type="button"
                    onClick={() => initiateTrackedWhatsApp(doc, 'domicilio')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BLOQUE 3: PAQUETES FAMILIARES Y EMPRESARIALES (Fase 2 — Docmovi) */}
      <section
        aria-labelledby="family-packs-heading"
        className="bg-app-blue overflow-hidden rounded-[2rem] p-6 text-white shadow-[var(--shadow-lift)] sm:p-8 lg:p-10"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
              <Users className="h-3.5 w-3.5" />
              Ahorro para Familias, Adultos Mayores y Empresas
            </span>
            <h2
              id="family-packs-heading"
              className="display mt-2.5 text-2xl text-white sm:text-3xl"
            >
              Protegé a toda tu familia con Packs de 5 Atenciones a Domicilio
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
              Ahorrá hasta un 25% frente a consultas sueltas. Compartí tus visitas con
              hijos, padres o abuelos y canjealas en 1 toque por WhatsApp cuando las
              necesiten.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFamilyPacksModalOpen(true)}
            className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-azure shadow-lg transition hover:bg-[#F2F6FF]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Ver Packs de 5 Atenciones</span>
          </button>
        </div>
      </section>
    </div>
  );
}
