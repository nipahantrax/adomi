import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Star,
  MapPin,
  MessageCircle,
  Map as MapIcon,
  List,
  Search,
  Home,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import {
  MODALITIES,
  normalizeText,
  translateSymptomQuery,
} from '../../data/platformData';

export function SpecialistRadar() {
  const {
    setPatientScreen,
    activeCountry,
    activeCity,
    activeZone,
    setActiveZone,
    searchModality,
    setSearchModality,
    searchQuery,
    setSearchQuery,
    selectedSpecialtyFilter,
    setSelectedSpecialtyFilter,
    radarFilters,
    setRadarFilters,
    doctors,
    openDoctorProfile,
    initiateTrackedWhatsApp,
  } = usePlatform();

  const [mapPreviewDoctorId, setMapPreviewDoctorId] = useState(null);

  const symptomTranslation = useMemo(
    () => translateSymptomQuery(searchQuery),
    [searchQuery]
  );

  const filteredDoctors = useMemo(() => {
    const q = normalizeText(searchQuery);
    const effectiveSpecialty =
      selectedSpecialtyFilter || symptomTranslation?.specialty || '';

    let list = doctors.filter((d) => {
      if (d.suspended) return false;
      // Prioriza médicos de la ciudad activa; si no hay en ciudad nueva, muestra red nacional
      if (d.cityId !== activeCity.id && d.countryId === activeCountry.id) {
        const anyInCity = doctors.some(
          (doc) => !doc.suspended && doc.cityId === activeCity.id
        );
        if (anyInCity) return false;
      }
      if (searchModality && !d.modalities.includes(searchModality)) return false;
      if (radarFilters.availableToday && !d.availableNow) return false;
      if (radarFilters.verifiedOnly && !d.verified) return false;
      if (
        (radarFilters.comesToMyZone || activeZone !== 'Todas las zonas') &&
        activeZone !== 'Todas las zonas' &&
        !d.zones.includes(activeZone)
      ) {
        return false;
      }

      if (effectiveSpecialty) {
        const normSpec = normalizeText(d.specialty);
        const normSub = normalizeText(d.subspecialty);
        const target = normalizeText(effectiveSpecialty);
        const fallback = normalizeText(symptomTranslation?.fallbackSpecialty || '');
        if (
          !normSpec.includes(target) &&
          !normSub.includes(target) &&
          !(fallback && normSpec.includes(fallback))
        ) {
          return false;
        }
      } else if (q) {
        const haystack = normalizeText(
          `${d.name} ${d.specialty} ${d.subspecialty} ${(d.symptomTags || []).join(' ')}`
        );
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    // Ordenamiento
    list = [...list].sort((a, b) => {
      // Élite primero cuando empatan
      if (radarFilters.sortBy === 'rating') {
        return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
      }
      if (radarFilters.sortBy === 'price') {
        const pa = a.prices[searchModality] || a.prices.domicilio || 999;
        const pb = b.prices[searchModality] || b.prices.domicilio || 999;
        return pa - pb;
      }
      return (a.etaMinutes || 35) - (b.etaMinutes || 35);
    });

    return list;
  }, [
    doctors,
    activeCity.id,
    activeCountry.id,
    searchModality,
    radarFilters,
    activeZone,
    selectedSpecialtyFilter,
    symptomTranslation,
    searchQuery,
  ]);

  const mapSelectedDoc =
    filteredDoctors.find((d) => d.id === mapPreviewDoctorId) || filteredDoctors[0];

  return (
    <div className="mx-auto max-w-[1140px] space-y-5 px-4 py-6 sm:px-6">
      {/* Cabecera de retorno + barra de búsqueda editable */}
      <div className="rounded-3xl border border-azure/15 bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setPatientScreen('home')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F2F6FF] px-3.5 py-1.5 text-xs font-extrabold text-ink transition hover:bg-[#E4EDFD]"
          >
            <ArrowLeft className="h-4 w-4 text-azure" />
            <span>Volver al inicio</span>
          </button>

          <span className="text-xs font-bold text-slate">
            {filteredDoctors.length} profesionales en{' '}
            <strong className="text-ink">{activeCity.name}</strong>
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="sm:col-span-3">
            <select
              value={searchModality}
              onChange={(e) => setSearchModality(e.target.value)}
              aria-label="Modalidad"
              className="min-h-[46px] w-full rounded-2xl border border-ink/15 bg-[#F8FAFF] px-3.5 text-xs font-extrabold text-ink"
            >
              {MODALITIES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="relative sm:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-azure" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (selectedSpecialtyFilter) setSelectedSpecialtyFilter('');
              }}
              placeholder="Síntoma o especialidad (ej. dolor de oído, fiebre)"
              className="min-h-[46px] w-full rounded-2xl border border-ink/15 bg-white pl-10 pr-3 text-sm text-ink focus:border-azure focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={activeZone}
              onChange={(e) => setActiveZone(e.target.value)}
              aria-label="Zona o barrio"
              className="min-h-[46px] w-full rounded-2xl border border-ink/15 bg-[#F8FAFF] px-3.5 text-xs font-bold text-ink"
            >
              <option value="Todas las zonas">Todas las zonas ({activeCity.name})</option>
              {activeCity.zones.map((z) => (
                <option key={z} value={z}>
                  Zona {z}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(selectedSpecialtyFilter || symptomTranslation) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EEF4FF] px-3.5 py-2 text-xs">
            <span className="font-semibold text-ink">
              Filtrando especialidad:{' '}
              <strong className="text-azure">
                {selectedSpecialtyFilter || symptomTranslation?.specialty}
              </strong>
              {symptomTranslation && !selectedSpecialtyFilter
                ? ` (por "${searchQuery}")`
                : ''}
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedSpecialtyFilter('');
                setSearchQuery('');
              }}
              className="font-extrabold text-azure underline"
            >
              Limpiar filtro
            </button>
          </div>
        )}
      </div>

      {/* BARRA DE FILTROS SIMPLES (Chips horizontales deslizables + Ver en Mapa) */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() =>
            setRadarFilters((f) => ({ ...f, availableToday: !f.availableToday }))
          }
          className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
            radarFilters.availableToday
              ? 'bg-emerald-600 text-white'
              : 'border border-ink/12 bg-white text-ink hover:border-emerald-500'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              radarFilters.availableToday ? 'bg-white' : 'bg-emerald-500'
            }`}
          />
          <span>Disponible hoy</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (activeZone === 'Todas las zonas' && activeCity.zones[0]) {
              setActiveZone(activeCity.zones[0]);
              setRadarFilters((f) => ({ ...f, comesToMyZone: true }));
            } else {
              setRadarFilters((f) => ({ ...f, comesToMyZone: !f.comesToMyZone }));
            }
          }}
          className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
            radarFilters.comesToMyZone && activeZone !== 'Todas las zonas'
              ? 'bg-azure text-white'
              : 'border border-ink/12 bg-white text-ink hover:border-azure'
          }`}
        >
          <Home className="h-3.5 w-3.5" />
          <span>
            Viene a mi zona{activeZone !== 'Todas las zonas' ? ` (${activeZone})` : ''}
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            setRadarFilters((f) => ({ ...f, verifiedOnly: !f.verifiedOnly }))
          }
          className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
            radarFilters.verifiedOnly
              ? 'bg-azure text-white'
              : 'border border-ink/12 bg-white text-ink hover:border-azure'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Verificado</span>
        </button>

        <select
          value={radarFilters.sortBy}
          onChange={(e) => setRadarFilters((f) => ({ ...f, sortBy: e.target.value }))}
          aria-label="Ordenar especialistas"
          className="min-h-[42px] shrink-0 rounded-full border border-ink/12 bg-white px-4 py-2 text-xs font-extrabold text-ink"
        >
          <option value="closest">Ordenar: Más cercano</option>
          <option value="rating">Ordenar: Mejor calificado</option>
          <option value="price">Ordenar: Menor tarifa</option>
        </select>

        <button
          type="button"
          onClick={() =>
            setRadarFilters((f) => ({
              ...f,
              viewMode: f.viewMode === 'list' ? 'map' : 'list',
            }))
          }
          className="btn-app-blue ml-auto inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-white"
        >
          {radarFilters.viewMode === 'list' ? (
            <>
              <MapIcon className="h-3.5 w-3.5" />
              <span>Ver en Mapa</span>
            </>
          ) : (
            <>
              <List className="h-3.5 w-3.5" />
              <span>Ver en Lista</span>
            </>
          )}
        </button>
      </div>

      {/* VISTA MAPA INTERACTIVO POR ZONAS */}
      {radarFilters.viewMode === 'map' && (
        <div className="overflow-hidden rounded-3xl border border-azure/20 bg-white p-4 shadow-[var(--shadow-card)] sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-ink">
              Radar Geoespacial de Cobertura — {activeCity.name}
            </h2>
            <span className="text-xs font-semibold text-slate">
              Tocá un marcador para ver al médico
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="relative h-[320px] overflow-hidden rounded-2xl border border-azure/20 bg-gradient-to-br from-[#E5EEFF] via-[#F2F7FF] to-[#DCE8FD] lg:col-span-8">
              {/* Cuadrícula urbana estilizada */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                viewBox="0 0 400 240"
                fill="none"
              >
                <path
                  d="M0 60 H400 M0 120 H400 M0 180 H400 M80 0 V240 M180 0 V240 M280 0 V240"
                  stroke="#93B4F8"
                  strokeWidth="1"
                />
                <circle cx="200" cy="120" r="88" stroke="#2E6CF6" strokeDasharray="5 5" />
              </svg>

              {filteredDoctors.map((doc) => {
                const isSelected = mapSelectedDoc?.id === doc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setMapPreviewDoctorId(doc.id)}
                    style={{
                      left: `${doc.mapCoords?.x || 50}%`,
                      top: `${doc.mapCoords?.y || 45}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-extrabold shadow-md transition ${
                      isSelected
                        ? 'z-20 scale-110 bg-ink text-white ring-4 ring-azure/30'
                        : 'z-10 bg-white text-ink hover:scale-105'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          doc.availableNow ? 'bg-emerald-500' : 'bg-slate'
                        }`}
                      />
                      {activeCountry.currencySymbol}{' '}
                      {doc.prices[searchModality] || doc.prices.domicilio}
                    </span>
                  </button>
                );
              })}
            </div>

            {mapSelectedDoc && (
              <div className="flex flex-col justify-between rounded-2xl border border-azure/15 bg-[#F8FAFF] p-4 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-3">
                    <img
                      src={mapSelectedDoc.photo}
                      alt={mapSelectedDoc.name}
                      className="h-14 w-14 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-ink">
                        {mapSelectedDoc.name}
                      </h3>
                      <p className="text-xs font-bold text-azure">
                        {mapSelectedDoc.specialty}
                      </p>
                      <p className="text-[11px] text-slate">
                        Llegada ~{mapSelectedDoc.etaMinutes} min
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate">
                    Cubre: {mapSelectedDoc.zones.join(', ')}
                  </p>
                </div>

                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => openDoctorProfile(mapSelectedDoc.id)}
                    className="w-full rounded-full border border-azure/30 bg-white py-2.5 text-xs font-extrabold text-azure"
                  >
                    Ver Perfil Completo
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      initiateTrackedWhatsApp(mapSelectedDoc, searchModality)
                    }
                    className="flex w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 py-2.5 text-xs font-extrabold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Contactar por WhatsApp</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LISTA VERTICAL CLARA DE ESPECIALISTAS (Ideal para celular) */}
      {filteredDoctors.length === 0 ? (
        <div className="rounded-3xl border border-azure/15 bg-white p-8 text-center">
          <h2 className="text-lg font-extrabold text-ink">
            No encontramos médicos con esos filtros exactos
          </h2>
          <p className="mt-1 text-sm text-slate">
            Probá ampliando a todas las zonas de {activeCity.name} o cambiando la
            modalidad.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveZone('Todas las zonas');
              setSelectedSpecialtyFilter('');
              setSearchQuery('');
              setRadarFilters({
                availableToday: false,
                comesToMyZone: false,
                verifiedOnly: false,
                sortBy: 'closest',
                viewMode: 'list',
              });
            }}
            className="btn-app-blue mt-4 rounded-full px-6 py-3 text-xs font-extrabold text-white"
          >
            Mostrar toda la red disponible
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="rounded-3xl border border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] transition hover:border-azure/40 sm:p-6"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {doc.verified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[11px] font-extrabold text-azure">
                          <BadgeCheck className="h-3.5 w-3.5" />
                          Matrícula Verificada ({doc.licenseNumber})
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                          Credenciales en revisión
                        </span>
                      )}

                      {doc.availableNow && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Disponible hoy
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-extrabold text-ink sm:text-xl">
                      {doc.name}
                    </h2>
                    <p className="text-sm font-bold text-azure">
                      {doc.specialty}{' '}
                      <span className="font-medium text-slate">
                        · {doc.subspecialty}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate">
                      <span className="inline-flex items-center gap-1 font-extrabold text-ink">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        {doc.rating} ({doc.reviewsCount} reseñas)
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-emerald-600" />
                        {doc.statusText}
                      </span>
                    </div>

                    <p className="flex items-start gap-1.5 pt-0.5 text-xs text-slate">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-azure" />
                      <span>
                        <strong>Zonas que cubre:</strong> {doc.zones.join(' · ')}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Tarifa transparente + Botones de acción */}
                <div className="flex shrink-0 flex-col justify-between gap-3 border-t border-ink/8 pt-4 md:w-[270px] md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <div className="rounded-2xl bg-[#F8FAFF] p-3 text-xs">
                    {doc.prices.domicilio > 0 && (
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate">Domicilio desde</span>
                        <strong className="text-ink tabular-nums">
                          {activeCountry.currencySymbol} {doc.prices.domicilio}
                        </strong>
                      </div>
                    )}
                    {doc.prices.telemedicina > 0 && (
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate">Telemedicina</span>
                        <strong className="text-ink tabular-nums">
                          {activeCountry.currencySymbol} {doc.prices.telemedicina}
                        </strong>
                      </div>
                    )}
                    {doc.prices.consultorio > 0 && (
                      <div className="flex justify-between py-0.5">
                        <span className="text-slate">Consultorio</span>
                        <strong className="text-ink tabular-nums">
                          {activeCountry.currencySymbol} {doc.prices.consultorio}
                        </strong>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => initiateTrackedWhatsApp(doc, searchModality)}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Contactar por WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openDoctorProfile(doc.id)}
                      className="min-h-[44px] w-full rounded-full border border-azure/25 bg-white px-4 py-2 text-xs font-extrabold text-azure transition hover:bg-[#EEF4FF]"
                    >
                      Ver Perfil Completo
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
