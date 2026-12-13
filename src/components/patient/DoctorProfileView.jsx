import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Heart,
  Share2,
  Play,
  Pause,
  Captions,
  MapPin,
  Wallet,
  Star,
  MessageCircle,
  Calendar,
  Award,
  Clock,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { PLATFORM_WHATSAPP_NUMBER } from '../../data/platformData';

export function DoctorProfileView() {
  const {
    selectedDoctorId,
    doctors,
    setPatientScreen,
    activeCountry,
    activeCity,
    favoriteDoctorIds,
    toggleFavoriteDoctor,
    initiateTrackedWhatsApp,
    setBookingModalDoctor,
    requireGoogleAuth,
    showToast,
  } = usePlatform();

  const doctor =
    doctors.find((d) => d.id === selectedDoctorId) || doctors[0];

  const isFavorite = favoriteDoctorIds.includes(doctor.id);

  // Estado del Reel vertical de 30 segundos
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [reelSecond, setReelSecond] = useState(0);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [showAllReviews, setShowAllReviews] = useState(false);

  useEffect(() => {
    if (!isPlayingReel) return undefined;
    const timer = setInterval(() => {
      setReelSecond((prev) => {
        if (prev >= 30) {
          setIsPlayingReel(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlayingReel]);

  const handleShareProfile = () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.origin : 'https://adomi-app.vercel.app';
    const shareText = `Te comparto el perfil verificado de ${doctor.name} (${doctor.specialty} — ${doctor.licenseNumber}) en Adomi. Atiende en ${doctor.zones.slice(0, 3).join(', ')} desde ${activeCountry.currencySymbol} ${doctor.prices.domicilio || doctor.prices.telemedicina}. Ver perfil en Adomi: ${shareUrl}`;
    const waShare = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(waShare, '_blank', 'noopener,noreferrer');
    showToast('Tarjeta limpia del perfil lista para compartir por WhatsApp');
  };

  const visibleReviews = showAllReviews
    ? doctor.reviews || []
    : (doctor.reviews || []).slice(0, 2);

  return (
    <div className="mx-auto max-w-[1060px] space-y-6 px-4 pb-32 pt-6 sm:px-6">
      {/* Navegación de regreso */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setPatientScreen('radar')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-ink shadow-2xs ring-1 ring-ink/10 transition hover:bg-[#EEF4FF]"
        >
          <ArrowLeft className="h-4 w-4 text-azure" />
          <span>Volver a resultados</span>
        </button>

        <span className="text-xs font-bold text-slate">
          Perfil Verificado · {activeCity.name}
        </span>
      </div>

      {/* 1. CABECERA DE CONFIANZA */}
      <section className="overflow-hidden rounded-[2rem] border border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src={doctor.photo}
              alt={doctor.name}
              className="h-24 w-24 shrink-0 rounded-3xl object-cover object-top ring-4 ring-[#EEF4FF] sm:h-28 sm:w-28"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {doctor.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
                    <BadgeCheck className="h-4 w-4" />
                    Matrícula Verificada: {doctor.licenseNumber}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  {doctor.statusText}
                </span>
              </div>

              <h1 className="display text-2xl text-ink sm:text-3xl">{doctor.name}</h1>
              <p className="text-sm font-extrabold text-azure sm:text-base">
                {doctor.specialty} ·{' '}
                <span className="font-medium text-slate">{doctor.subspecialty}</span>
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold text-ink-soft">
                <span className="inline-flex items-center gap-1">
                  <Award className="h-4 w-4 text-azure" />
                  {doctor.experienceYears} años de experiencia clínica
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {doctor.rating} ({doctor.reviewsCount} reseñas verificadas)
                </span>
              </div>
            </div>
          </div>

          {/* Guardar en Favoritos + Compartir Perfil */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFavoriteDoctor(doctor.id)}
              aria-pressed={isFavorite}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-extrabold transition ${
                isFavorite
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-ink/15 bg-white text-ink hover:border-rose-300'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isFavorite ? 'En Favoritos' : 'Guardar en Favoritos'}</span>
            </button>

            <button
              type="button"
              onClick={handleShareProfile}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2 text-xs font-extrabold text-azure transition hover:bg-[#E4EDFD]"
            >
              <Share2 className="h-4 w-4" />
              <span>Compartir perfil</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. VIDEO DE PRESENTACIÓN (30 SEGUNDOS VERTICAL) + 3. TARIFAS Y COBERTURA */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Reel vertical de 30 segundos */}
        <section
          aria-label="Video de presentación del médico"
          className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-azure/15 bg-ink p-5 text-white shadow-[var(--shadow-card)] lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[9/13] w-full max-w-[290px] overflow-hidden rounded-3xl bg-slate/30">
            <img
              src={doctor.photo}
              alt={`Presentación de ${doctor.name}`}
              className={`h-full w-full object-cover object-top transition duration-700 ${
                isPlayingReel ? 'scale-105 brightness-95' : 'brightness-90'
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/30" />

            {/* Top badges del reel */}
            <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between text-[11px] font-bold">
              <span className="rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-xs">
                Presentación · 0:{String(30 - reelSecond).padStart(2, '0')}s
              </span>
              <button
                type="button"
                onClick={() => setSubtitlesOn((s) => !s)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 backdrop-blur-xs ${
                  subtitlesOn ? 'bg-azure text-white' : 'bg-black/50 text-white/80'
                }`}
              >
                <Captions className="h-3.5 w-3.5" />
                <span>CC {subtitlesOn ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* Botón central Reproducir presentación */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setIsPlayingReel((p) => !p)}
                className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-azure shadow-xl transition hover:scale-105"
                aria-label={
                  isPlayingReel ? 'Pausar presentación' : 'Reproducir presentación'
                }
              >
                {isPlayingReel ? (
                  <Pause className="h-7 w-7 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-7 w-7 fill-current" />
                )}
              </button>
            </div>

            {/* Subtítulos opcionales y barra de progreso */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 space-y-2">
              {subtitlesOn && (
                <p className="rounded-2xl bg-black/70 p-3 text-xs leading-relaxed text-white backdrop-blur-xs">
                  “{doctor.videoPresentation?.transcript}”
                </p>
              )}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full bg-sky transition-all duration-500"
                  style={{ width: `${Math.min(100, (reelSecond / 30) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-baby">
                Video de confianza (30 seg.)
              </p>
              <p className="text-[11px] text-white/75">
                Conocé al médico antes de recibirlo en casa
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsPlayingReel((p) => !p)}
              className="rounded-full bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25"
            >
              {isPlayingReel ? 'Pausar' : 'Reproducir presentación'}
            </button>
          </div>
        </section>

        {/* Tarifas y Cobertura (Solo claridad total, sin botones distractores) */}
        <section
          aria-labelledby="tariffs-heading"
          className="flex min-w-0 flex-col justify-between rounded-[2rem] border border-azure/15 bg-white p-5 shadow-[var(--shadow-card)] sm:p-7 lg:col-span-7"
        >
          <div className="space-y-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-azure">
                Transparencia total
              </span>
              <h2 id="tariffs-heading" className="display mt-1 text-xl text-ink sm:text-2xl">
                Tarifas y Cobertura de Atención
              </h2>
              <p className="mt-1 text-xs text-slate">
                Honorarios referenciales directos con el profesional, sin recargos
                ocultos.
              </p>
            </div>

            {/* Tabla responsiva de 3 precios claros (0 desborde en 360px/375px) */}
            <div className="divide-y divide-ink/8 overflow-hidden rounded-2xl border border-azure/15 bg-white">
              <div className="hidden bg-[#F4F8FF] px-4 py-2.5 text-xs font-extrabold text-slate sm:grid sm:grid-cols-12">
                <span className="sm:col-span-4">Modalidad</span>
                <span className="sm:col-span-5">Detalle</span>
                <span className="text-right sm:col-span-3">Honorario</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:grid sm:grid-cols-12">
                <span className="text-sm font-extrabold text-ink sm:col-span-4">
                  Visita a domicilio
                </span>
                <span className="order-3 w-full text-xs text-slate sm:order-none sm:col-span-5">
                  Evaluación completa en tu hogar + receta PDF
                </span>
                <span className="text-right text-sm font-extrabold text-azure tabular-nums sm:col-span-3">
                  {doctor.prices.domicilio > 0
                    ? `${activeCountry.currencySymbol} ${doctor.prices.domicilio}`
                    : 'No aplica'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:grid sm:grid-cols-12">
                <span className="text-sm font-extrabold text-ink sm:col-span-4">
                  Telemedicina
                </span>
                <span className="order-3 w-full text-xs text-slate sm:order-none sm:col-span-5">
                  Videoconsulta inmediata + orden digital
                </span>
                <span className="text-right text-sm font-extrabold text-azure tabular-nums sm:col-span-3">
                  {doctor.prices.telemedicina > 0
                    ? `${activeCountry.currencySymbol} ${doctor.prices.telemedicina}`
                    : 'No aplica'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:grid sm:grid-cols-12">
                <span className="text-sm font-extrabold text-ink sm:col-span-4">
                  En Consultorio
                </span>
                <span className="order-3 w-full text-xs text-slate sm:order-none sm:col-span-5">
                  {doctor.officeAddress}
                </span>
                <span className="text-right text-sm font-extrabold text-azure tabular-nums sm:col-span-3">
                  {doctor.prices.consultorio > 0
                    ? `${activeCountry.currencySymbol} ${doctor.prices.consultorio}`
                    : 'Solo domicilio'}
                </span>
              </div>
            </div>

            {/* Zonas / Barrios que cubre */}
            <div>
              <h3 className="flex items-start gap-1.5 text-xs font-extrabold uppercase tracking-normal text-ink sm:tracking-wider">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
                <span>Zonas y barrios donde acude a domicilio</span>
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {doctor.zones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-full bg-[#EEF4FF] px-3.5 py-1.5 text-xs font-bold text-ink"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>

            {/* Métodos de pago aceptados */}
            <div>
              <h3 className="flex items-start gap-1.5 text-xs font-extrabold uppercase tracking-normal text-ink sm:tracking-wider">
                <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-azure" />
                <span>Métodos de pago que acepta el profesional</span>
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(doctor.paymentMethods || activeCountry.paymentMethods).map((pm) => (
                  <span
                    key={pm}
                    className="rounded-full border border-emerald-600/25 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-800"
                  >
                    {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-2xl bg-[#F8FAFF] p-3 text-xs text-slate">
            <Clock className="h-4 w-4 shrink-0 text-azure" />
            <span>
              Tiempo estimado de llegada en zonas cubiertas: ~{doctor.etaMinutes} min ·
              Mesa Central Adomi: +{PLATFORM_WHATSAPP_NUMBER}
            </span>
          </div>
        </section>
      </div>

      {/* 4. RESEÑAS VERIFICADAS */}
      <section
        aria-labelledby="reviews-heading"
        className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-azure">
              100% Pacientes Reales
            </span>
            <h2 id="reviews-heading" className="display mt-1 text-xl text-ink sm:text-2xl">
              Reseñas Verificadas ({doctor.reviewsCount})
            </h2>
            <p className="text-xs text-slate">
              Solo pacientes que contactaron al médico mediante Adomi pueden
              publicar reseñas.
            </p>
          </div>

          {(doctor.reviews || []).length > 2 && (
            <button
              type="button"
              onClick={() => setShowAllReviews((s) => !s)}
              className="rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2 text-xs font-extrabold text-azure"
            >
              {showAllReviews ? 'Ver menos' : 'Ver todas las opiniones'}
            </button>
          )}
        </div>

        {visibleReviews.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-[#F8FAFF] p-4 text-xs text-slate">
            Este profesional es nuevo en la red y sus primeras consultas están en
            curso.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {visibleReviews.map((rv) => (
              <blockquote
                key={rv.id}
                className="rounded-2xl border border-ink/8 bg-[#F8FAFF] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-ink">
                    {rv.patientName}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rv.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-semibold text-azure">
                  {rv.modality} · {rv.date}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                  “{rv.comment}”
                </p>
              </blockquote>
            ))}
          </div>
        )}
      </section>

      {/* 5. BARRA FLOTANTE INFERIOR FIJA EN PANTALLA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-azure/20 bg-white/95 px-4 py-3 shadow-[0_-12px_30px_-12px_rgba(19,34,56,0.2)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1060px] flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="hidden md:block">
            <p className="text-sm font-extrabold text-ink">{doctor.name}</p>
            <p className="text-xs text-slate">
              Domicilio desde {activeCountry.currencySymbol}{' '}
              {doctor.prices.domicilio || doctor.prices.telemedicina} · Respuesta
              inmediata
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-2 min-[480px]:flex-row min-[480px]:items-center sm:max-w-xl">
            <button
              type="button"
              onClick={() => initiateTrackedWhatsApp(doctor, 'domicilio')}
              className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-700 sm:min-h-[54px] sm:text-[15px]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>Pedir Atención por WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() =>
                requireGoogleAuth(
                  'Ingresá con Google en 1 clic para reservar horario sincronizado en Google Calendar.',
                  () => setBookingModalDoctor(doctor),
                  'patient'
                )
              }
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-azure bg-[#EEF4FF] px-5 py-2.5 text-xs font-extrabold text-azure transition hover:bg-[#DCE8FD] sm:min-h-[54px] sm:text-sm"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span>Reservar Horario</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
