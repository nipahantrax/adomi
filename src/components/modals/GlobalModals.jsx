import { useState } from 'react';
import {
  X,
  MapPin,
  Navigation,
  MessageCircle,
  ShieldCheck,
  Calendar,
  Check,
  QrCode,
  CreditCard,
  Sparkles,
  Truck,
  ExternalLink,
  Siren,
  PhoneCall,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { MODALITIES, PLATFORM_WHATSAPP_NUMBER } from '../../data/platformData';
import { buildGoogleCalendarUrl } from '../../utils/pdfGenerator';

export function GlobalModals() {
  const {
    authModalState,
    setAuthModalState,
    completeGoogleLogin,
    cityModalOpen,
    setCityModalOpen,
    geoCatalog,
    activeCountry,
    activeCity,
    selectCountryAndCity,
    detectGpsCity,
    whatsappDispatchModal,
    setWhatsappDispatchModal,
    legalIntermediaryAccepted,
    confirmAndLaunchWhatsApp,
    bookingModalDoctor,
    setBookingModalDoctor,
    createAppointmentBooking,
    familyPacksModalOpen,
    setFamilyPacksModalOpen,
    familyPacks,
    qrPaymentModal,
    setQrPaymentModal,
    pharmacyOrderRx,
    setPharmacyOrderRx,
    b2bAllies,
    entityLegalModal,
    setEntityLegalModal,
    legalConfig,
    alliedAmbulancesModalCityId,
    setAlliedAmbulancesModalCityId,
    ambulances,
    triggerEntityDirectCall,
    openAmbulancesDirectory,
    showToast,
  } = usePlatform();

  const [customGoogleName, setCustomGoogleName] = useState('');
  const [waCheckedLegal, setWaCheckedLegal] = useState(true);
  const [waModality, setWaModality] = useState('domicilio');
  const [waZone, setWaZone] = useState('');
  const [waSymptom, setWaSymptom] = useState('');

  // Estado local para reserva en calendario
  const [bookDayOffset, setBookDayOffset] = useState(0);
  const [bookTime, setBookTime] = useState('10:00');
  const [bookModality, setBookModality] = useState('domicilio');
  const [bookZone, setBookZone] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  return (
    <>
      {/* 1. MODAL GOOGLE OAUTH EN 1 CLIC (Cero contraseñas) */}
      {authModalState.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-azure/20 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F2F6FF]">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.54-5.17 3.54-8.97z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-ink">
                    Continuar con Google
                  </h2>
                  <p className="text-xs font-semibold text-azure">
                    Acceso en 1 clic · Cero contraseñas
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setAuthModalState({ open: false, reason: '', suggestedRole: 'patient' })
                }
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F8FF] text-ink hover:bg-[#E4EDFD]"
                aria-label="Cerrar ventana"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {authModalState.reason && (
              <p className="mt-3 rounded-2xl bg-[#F4F8FF] p-3 text-xs leading-relaxed text-ink-soft">
                {authModalState.reason}
              </p>
            )}

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  completeGoogleLogin({
                    id: 'google-patient-1',
                    name: 'Mariana Quiroga',
                    email: 'mariana.quiroga@gmail.com',
                    photo: '/images/doctora-valeria.jpg',
                    role: 'patient',
                  })
                }
                className="flex w-full items-center gap-3 rounded-2xl border border-azure/20 bg-white p-3 text-left transition hover:border-azure hover:bg-[#F4F8FF]"
              >
                <img
                  src="/images/doctora-valeria.jpg"
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold text-ink">
                    Mariana Quiroga (Cuenta Paciente)
                  </p>
                  <p className="truncate text-xs text-slate">mariana.quiroga@gmail.com</p>
                </div>
                <span className="rounded-full bg-[#E4EDFD] px-2.5 py-1 text-[11px] font-bold text-azure">
                  1 clic
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  completeGoogleLogin({
                    id: 'google-doctor-1',
                    name: 'Dra. Valeria Mendoza Quispe',
                    email: 'dra.valeria.mendoza@gmail.com',
                    photo: '/images/doctora-valeria.jpg',
                    role: 'doctor',
                  })
                }
                className="flex w-full items-center gap-3 rounded-2xl border border-ink/12 bg-white p-3 text-left transition hover:border-azure hover:bg-[#F4F8FF]"
              >
                <img
                  src="/images/doctor-mateo.jpg"
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold text-ink">
                    Dra. Valeria Mendoza (Cuenta Médico)
                  </p>
                  <p className="truncate text-xs text-slate">
                    dra.valeria.mendoza@gmail.com
                  </p>
                </div>
                <span className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-bold text-ink">
                  Médico
                </span>
              </button>

              <div className="rounded-2xl border border-ink/10 bg-[#FAFBFD] p-3">
                <label className="block text-[11px] font-bold text-slate">
                  O ingresá con tu nombre de Google al instante:
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={customGoogleName}
                    onChange={(e) => setCustomGoogleName(e.target.value)}
                    placeholder="Ej. Roberto Mamani"
                    className="flex-1 rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm text-ink focus:border-azure focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const clean = customGoogleName.trim() || 'Usuario Google';
                      completeGoogleLogin({
                        name: clean,
                        email: `${clean.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
                        photo: '/images/doctor-mateo.jpg',
                        role: authModalState.suggestedRole || 'patient',
                      });
                      setCustomGoogleName('');
                    }}
                    className="btn-app-blue rounded-xl px-4 py-2 text-xs font-bold text-white"
                  >
                    Entrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. MODAL SELECTOR DE CIUDAD / PAÍS + GPS */}
      {cityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-azure" />
                <h2 className="text-lg font-extrabold text-ink">
                  Seleccioná tu Ciudad y País
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCityModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar selector de ciudad"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                detectGpsCity();
                setCityModalOpen(false);
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-azure/30 bg-[#EEF4FF] px-4 py-3 text-sm font-extrabold text-azure transition hover:bg-[#DCE8FD]"
            >
              <Navigation className="h-4 w-4" />
              <span>Detectar mi ubicación actual por GPS</span>
            </button>

            <div className="mt-4 max-h-[340px] space-y-4 overflow-y-auto pr-1">
              {geoCatalog.map((country) => (
                <div
                  key={country.id}
                  className="rounded-2xl border border-ink/10 bg-[#FAFBFD] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-ink">
                      {country.country}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-azure ring-1 ring-azure/20">
                      Moneda: {country.currency} · Cobro: {country.paymentRail}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {country.cities.map((city) => {
                      const active =
                        activeCountry.id === country.id && activeCity.id === city.id;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          onClick={() => {
                            selectCountryAndCity(country.id, city.id);
                            setCityModalOpen(false);
                          }}
                          className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                            active
                              ? 'btn-app-blue text-white'
                              : 'border border-ink/12 bg-white text-ink hover:border-azure'
                          }`}
                        >
                          {city.name} ({city.zones.length} zonas)
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. MODAL WHATSAPP RASTREADO + BLINDAJE JURÍDICO (Módulo 4 + Principio 1.5) */}
      {whatsappDispatchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={whatsappDispatchModal.doctor.photo}
                  alt={whatsappDispatchModal.doctor.name}
                  className="h-12 w-12 rounded-2xl object-cover"
                />
                <div>
                  <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    Contacto Verificado Adomi
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-ink">
                    {whatsappDispatchModal.doctor.name}
                  </h2>
                  <p className="text-xs text-slate">
                    {whatsappDispatchModal.doctor.specialty} ·{' '}
                    {whatsappDispatchModal.doctor.licenseNumber}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappDispatchModal(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar ventana de WhatsApp"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Modalidad requerida
                </label>
                <select
                  value={waModality || whatsappDispatchModal.modality}
                  onChange={(e) => setWaModality(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 bg-[#F8FAFF] px-3 py-2.5 text-sm font-semibold text-ink"
                >
                  {MODALITIES.filter((m) =>
                    whatsappDispatchModal.doctor.modalities.includes(m.id)
                  ).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label} ({activeCountry.currencySymbol}{' '}
                      {whatsappDispatchModal.doctor.prices[m.id]})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Tu Zona / Barrio ({whatsappDispatchModal.cityName})
                </label>
                <select
                  value={waZone || whatsappDispatchModal.zone}
                  onChange={(e) => setWaZone(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 bg-[#F8FAFF] px-3 py-2.5 text-sm font-semibold text-ink"
                >
                  {activeCity.zones.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-xs font-bold text-ink">
                Síntoma o referencia breve (opcional)
              </label>
              <input
                type="text"
                value={waSymptom}
                onChange={(e) => setWaSymptom(e.target.value)}
                placeholder="Ej. Fiebre en niño, control de presión alta, dirección..."
                className="w-full rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-azure focus:outline-none"
              />
            </div>

            {/* Aceptación Expresa del Paciente antes de WhatsApp (Módulo 4 UX Legal) */}
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-azure/20 bg-[#F4F8FF] p-3.5 text-xs leading-relaxed text-ink">
              <input
                type="checkbox"
                checked={waCheckedLegal || legalIntermediaryAccepted}
                onChange={(e) => setWaCheckedLegal(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded accent-azure"
              />
              <span>
                <strong>Deslinde legal expreso:</strong> Entiendo que{' '}
                <strong>Adomi</strong> actúa únicamente como intermediario
                tecnológico que facilita el contacto; la atención médica, diagnóstico,
                tratamiento y honorarios son responsabilidad exclusiva del profesional
                elegido. No es un servicio de ambulancias de emergencia.
              </span>
            </label>

            <button
              type="button"
              disabled={!(waCheckedLegal || legalIntermediaryAccepted)}
              onClick={() => {
                confirmAndLaunchWhatsApp({
                  doctor: whatsappDispatchModal.doctor,
                  modality: waModality || whatsappDispatchModal.modality,
                  zone: waZone || whatsappDispatchModal.zone,
                  cityName: whatsappDispatchModal.cityName,
                  symptomNote: waSymptom.trim(),
                });
                setWaSymptom('');
              }}
              className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3.5 text-[15px] font-extrabold text-white shadow-lg transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Abrir WhatsApp del Médico Ahora</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. MODAL RESERVAR HORARIO SINCRONIZADO CON GOOGLE CALENDAR */}
      {bookingModalDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-azure">
                  Agenda sincronizada con Google Calendar
                </span>
                <h2 className="text-lg font-extrabold text-ink">
                  Reservar con {bookingModalDoctor.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBookingModalDoctor(null);
                  setConfirmedBooking(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar reserva"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmedBooking ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-2 text-base font-extrabold text-ink">
                    Horario reservado ({confirmedBooking.dateLabel} ·{' '}
                    {confirmedBooking.time})
                  </h3>
                  <p className="mt-1 text-xs text-slate">
                    Ya figura en tu Carpeta de Salud y en la Agenda Inteligente del
                    médico.
                  </p>
                </div>

                <a
                  href={buildGoogleCalendarUrl({
                    doctorName: confirmedBooking.doctorName,
                    modalityLabel: confirmedBooking.modalityLabel,
                    dateIso: confirmedBooking.dateIso,
                    time: confirmedBooking.time,
                    zone: confirmedBooking.zone,
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-app-blue flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Guardar en Google Calendar</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Modalidad
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {MODALITIES.filter((m) =>
                      bookingModalDoctor.modalities.includes(m.id)
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setBookModality(m.id)}
                        className={`rounded-xl border py-2 text-xs font-bold ${
                          bookModality === m.id
                            ? 'border-azure bg-azure text-white'
                            : 'border-ink/15 bg-white text-ink'
                        }`}
                      >
                        {m.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">Día</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { offset: 0, label: 'Hoy' },
                      { offset: 1, label: 'Mañana' },
                      { offset: 2, label: 'Pasado mañana' },
                    ].map((d) => (
                      <button
                        key={d.offset}
                        type="button"
                        onClick={() => setBookDayOffset(d.offset)}
                        className={`rounded-xl border py-2 text-xs font-bold ${
                          bookDayOffset === d.offset
                            ? 'border-azure bg-[#EEF4FF] text-azure'
                            : 'border-ink/15 bg-white text-ink'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Horario disponible
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['09:00', '10:30', '12:00', '15:30', '17:00', '18:30', '20:00', '21:00'].map(
                      (slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setBookTime(slot)}
                          className={`rounded-xl py-2 text-xs font-bold tabular-nums ${
                            bookTime === slot
                              ? 'btn-app-blue text-white'
                              : 'bg-[#EEF4FF] text-ink hover:bg-[#DCE8FD]'
                          }`}
                        >
                          {slot}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Zona / Dirección referencial
                  </label>
                  <input
                    type="text"
                    value={bookZone}
                    onChange={(e) => setBookZone(e.target.value)}
                    placeholder={`Ej. ${bookingModalDoctor.zones[0] || activeCity.name}`}
                    className="w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm text-ink"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const d = new Date();
                    d.setDate(d.getDate() + bookDayOffset);
                    const dateIso = d.toISOString().split('T')[0];
                    const dateLabel =
                      bookDayOffset === 0
                        ? 'Hoy'
                        : bookDayOffset === 1
                          ? 'Mañana'
                          : d.toLocaleDateString('es-BO', {
                              weekday: 'short',
                              day: 'numeric',
                              month: 'short',
                            });
                    const price =
                      bookingModalDoctor.prices[bookModality] ||
                      bookingModalDoctor.prices.domicilio;
                    const created = createAppointmentBooking({
                      doctor: bookingModalDoctor,
                      modality: bookModality,
                      zone: bookZone.trim() || bookingModalDoctor.zones[0] || activeCity.name,
                      dateIso,
                      dateLabel,
                      time: bookTime,
                      price,
                    });
                    setConfirmedBooking(created);
                  }}
                  className="btn-app-blue flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
                >
                  <Calendar className="h-4 w-4" />
                  <span>
                    Confirmar Reserva ({activeCountry.currencySymbol}{' '}
                    {bookingModalDoctor.prices[bookModality] ||
                      bookingModalDoctor.prices.domicilio}
                    )
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. MODAL PAQUETES FAMILIARES DE 5 ATENCIONES (Docmovi Fase 2) */}
      {familyPacksModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-bold text-azure">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ahorro Familiar y Corporativo
                </span>
                <h2 className="mt-1.5 text-xl font-extrabold text-ink sm:text-2xl">
                  Packs de Atenciones Médicas a Domicilio
                </h2>
                <p className="text-xs text-slate sm:text-sm">
                  Comprás con QR Simple y canjeás cada visita por WhatsApp para
                  cualquier miembro de tu familia.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFamilyPacksModalOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar paquetes familiares"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {familyPacks.map((pack) => (
                <div
                  key={pack.id}
                  className="flex flex-col justify-between rounded-2xl border border-azure/20 bg-[#F8FAFF] p-4"
                >
                  <div>
                    <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-azure ring-1 ring-azure/20">
                      {pack.tag}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold text-ink">
                      {pack.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-azure tabular-nums">
                        {activeCountry.currencySymbol} {pack.priceBs}
                      </span>
                      <span className="text-xs text-slate line-through tabular-nums">
                        {activeCountry.currencySymbol} {pack.regularPriceBs}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                      {pack.validity}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-ink-soft">
                      {pack.features.map((f) => (
                        <li key={f} className="flex items-start gap-1.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-azure" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFamilyPacksModalOpen(false);
                        setQrPaymentModal({
                          title: pack.name,
                          amount: pack.priceBs,
                          currency: activeCountry.currencySymbol,
                          rail: activeCountry.paymentRail,
                          onSuccess: () =>
                            showToast(
                              `${pack.name} activado. Código enviado a tu WhatsApp.`
                            ),
                        });
                      }}
                      className="btn-app-blue w-full rounded-full py-2.5 text-xs font-extrabold text-white"
                    >
                      Activar con {activeCountry.paymentRail}
                    </button>
                    <a
                      href={`https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hola Adomi, deseo adquirir o canjear el ${pack.name} (${activeCountry.currencySymbol} ${pack.priceBs}).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Canjear por WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL PASARELA HÍBRIDA: QR SIMPLE BOLIVIA / STRIPE EXTERIOR */}
      {qrPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-bold text-azure">
                {activeCountry.id === 'bo' ? (
                  <QrCode className="h-3.5 w-3.5" />
                ) : (
                  <CreditCard className="h-3.5 w-3.5" />
                )}
                {qrPaymentModal.rail || activeCountry.paymentRail}
              </span>
              <button
                type="button"
                onClick={() => setQrPaymentModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar pago"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2 className="mt-3 text-lg font-extrabold text-ink">
              {qrPaymentModal.title}
            </h2>
            <p className="mt-1 text-2xl font-extrabold text-azure tabular-nums">
              {qrPaymentModal.currency || activeCountry.currencySymbol}{' '}
              {qrPaymentModal.amount}
            </p>

            {activeCountry.id === 'bo' ? (
              <div className="mx-auto mt-4 flex w-52 flex-col items-center rounded-2xl border-2 border-azure/25 bg-[#F8FAFF] p-4">
                {/* Matriz SVG QR Simple limpia */}
                <svg
                  viewBox="0 0 100 100"
                  className="h-36 w-36 text-ink"
                  fill="currentColor"
                  aria-label="Código QR Simple Bolivia"
                >
                  <rect x="6" y="6" width="26" height="26" rx="3" />
                  <rect x="11" y="11" width="16" height="16" fill="#fff" />
                  <rect x="15" y="15" width="8" height="8" />
                  <rect x="68" y="6" width="26" height="26" rx="3" />
                  <rect x="73" y="11" width="16" height="16" fill="#fff" />
                  <rect x="77" y="15" width="8" height="8" />
                  <rect x="6" y="68" width="26" height="26" rx="3" />
                  <rect x="11" y="73" width="16" height="16" fill="#fff" />
                  <rect x="15" y="77" width="8" height="8" />
                  <rect x="40" y="10" width="8" height="8" />
                  <rect x="52" y="18" width="8" height="8" />
                  <rect x="40" y="34" width="18" height="8" />
                  <rect x="12" y="42" width="16" height="8" />
                  <rect x="44" y="48" width="12" height="12" fill="#2e6cf6" />
                  <rect x="66" y="42" width="22" height="8" />
                  <rect x="40" y="68" width="10" height="16" />
                  <rect x="58" y="64" width="14" height="10" />
                  <rect x="76" y="74" width="16" height="16" />
                </svg>
                <span className="mt-2 text-[11px] font-bold text-slate">
                  QR Simple Interbancario · Bolivia
                </span>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5 rounded-2xl border border-ink/12 bg-[#F8FAFF] p-4 text-left">
                <p className="text-xs font-bold text-ink">
                  Pasarela Internacional Stripe ({activeCountry.country})
                </p>
                <input
                  type="text"
                  defaultValue="4242 •••• •••• 4242"
                  aria-label="Tarjeta simulada Stripe"
                  className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm tabular-nums"
                />
              </div>
            )}

            <p className="mt-3 text-xs text-slate">
              Escaneá desde la app de tu banco o confirmá la operación instantánea.
            </p>

            <button
              type="button"
              onClick={() => {
                qrPaymentModal.onSuccess?.();
                setQrPaymentModal(null);
              }}
              className="btn-app-blue mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Confirmar Pago Verificado</span>
            </button>
          </div>
        </div>
      )}

      {/* 7. MODAL PEDIR A FARMACIA / LABORATORIO ALIADO B2B (Pantalla 1.4) */}
      {pharmacyOrderRx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-azure" />
                <h2 className="text-lg font-extrabold text-ink">
                  Pedir Receta a Farmacia Aliada
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPharmacyOrderRx(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar farmacias aliadas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 rounded-2xl bg-[#F4F8FF] p-3 text-xs text-ink-soft">
              <strong>Receta {pharmacyOrderRx.id}:</strong> {pharmacyOrderRx.diagnosis}{' '}
              ({pharmacyOrderRx.doctorName})
            </p>

            <div className="mt-4 space-y-2.5">
              {b2bAllies.map((ally) => (
                <div
                  key={ally.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-azure/15 bg-white p-3.5"
                >
                  <div>
                    <span className="rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10px] font-bold text-azure">
                      {ally.type} · {ally.deliveryEta}
                    </span>
                    <h3 className="mt-1 text-sm font-extrabold text-ink">
                      {ally.name}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-700">
                      {ally.discountLabel}
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hola ${ally.name}, envío mi Receta Adomi ${pharmacyOrderRx.id} emitida por ${pharmacyOrderRx.doctorName} para cotizar envío a domicilio:\n${pharmacyOrderRx.medications}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => {
                      showToast(`Pedido derivado a ${ally.name} por WhatsApp`);
                      setPharmacyOrderRx(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Pedir Delivery</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 8. MODAL BREVE DE 1 TOQUE — BLINDAJE LEGAL ANTES DE PRIMER CONTACTO CON CLÍNICA O AMBULANCIA */}
      {entityLegalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-azure/20 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EEF4FF] text-azure">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-azure">
                    Aviso de Intermediación · 1 sola vez
                  </span>
                  <h2 className="text-base font-extrabold text-ink">
                    {entityLegalModal.entityName}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEntityLegalModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar aviso legal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 rounded-2xl border border-azure/20 bg-[#F8FAFF] p-4 text-xs leading-relaxed text-ink">
              {legalConfig?.entityIntermediaryModalText}
            </p>

            <button
              type="button"
              onClick={() => entityLegalModal.onAcceptAndContinue?.()}
              className="btn-app-blue mt-4 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white shadow-lg"
            >
              <Check className="h-4 w-4" />
              <span>Acepto y {entityLegalModal.actionLabel}</span>
            </button>
          </div>
        </div>
      )}

      {/* 9. MODAL CRUZADO PANEL MÉDICO: AMBULANCIAS ALIADAS EN MI CIUDAD */}
      {alliedAmbulancesModalCityId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs">
          <div className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                  <Siren className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-extrabold uppercase text-rose-600">
                    Derivación Rápida desde Domicilio
                  </span>
                  <h2 className="text-lg font-extrabold text-ink">
                    Ambulancias Aliadas en tu Ciudad
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAlliedAmbulancesModalCityId(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F8FF] text-ink"
                aria-label="Cerrar ambulancias aliadas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {ambulances
                .filter(
                  (a) =>
                    a.is_active &&
                    a.verification_status === 'approved' &&
                    (a.cityId === alliedAmbulancesModalCityId ||
                      !ambulances.some(
                        (x) =>
                          x.cityId === alliedAmbulancesModalCityId &&
                          x.verification_status === 'approved'
                      ))
                )
                .map((amb) => (
                  <div
                    key={amb.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/40 p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {amb.is_available_now && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Disponible ahora
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-slate">
                          {amb.city}
                        </span>
                      </div>
                      <h3 className="mt-1 text-sm font-extrabold text-ink">
                        {amb.company_name}
                      </h3>
                      <p className="text-xs text-slate">
                        {amb.unit_types.slice(0, 2).join(' · ')}
                      </p>
                      <p className="mt-0.5 text-[11px] font-bold text-ink">
                        {amb.base_rate_reference}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setAlliedAmbulancesModalCityId(null);
                        triggerEntityDirectCall({
                          entityType: 'ambulance',
                          entityId: amb.id,
                          entityName: amb.company_name,
                          phoneNumber: amb.phone_emergency_direct,
                          zone: 'Derivación médica',
                          bypassModalForUrgency: true,
                        });
                      }}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-rose-700"
                    >
                      <PhoneCall className="h-4 w-4" />
                      <span>Llamar ({amb.phone_emergency_direct})</span>
                    </button>
                  </div>
                ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setAlliedAmbulancesModalCityId(null);
                openAmbulancesDirectory();
              }}
              className="mt-4 w-full rounded-full border border-azure/25 bg-[#F4F8FF] py-2.5 text-xs font-extrabold text-azure"
            >
              Ver directorio completo de ambulancias →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
