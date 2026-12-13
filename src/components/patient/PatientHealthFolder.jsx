import { useState } from 'react';
import {
  FolderHeart,
  MessageCircle,
  Star,
  FileText,
  Download,
  Pill,
  Heart,
  Calendar,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { downloadClinicalPrescriptionPDF } from '../../utils/pdfGenerator';

export function PatientHealthFolder() {
  const {
    currentUser,
    setPatientScreen,
    whatsappLeads,
    appointments,
    prescriptions,
    favoriteDoctorIds,
    doctors,
    openDoctorProfile,
    initiateTrackedWhatsApp,
    submitVerifiedReview,
    setPharmacyOrderRx,
  } = usePlatform();

  const [activeTab, setActiveTab] = useState('consultas'); // 'consultas' | 'recetas' | 'favoritos'
  const [ratingTargetLead, setRatingTargetLead] = useState(null);
  const [ratingScore, setRatingScore] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

  const favoriteDoctors = doctors.filter((d) => favoriteDoctorIds.includes(d.id));

  return (
    <div className="mx-auto max-w-[1100px] space-y-6 px-4 py-6 sm:px-6">
      {/* Cabecera de Mi Carpeta de Salud */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3.5">
          <span className="btn-app-blue flex h-12 w-12 items-center justify-center rounded-2xl text-white">
            <FolderHeart className="h-6 w-6" />
          </span>
          <div>
            <span className="text-xs font-extrabold text-azure">
              Panel del Paciente · Vinculado con Google
            </span>
            <h1 className="display text-2xl text-ink sm:text-3xl">
              Mi Carpeta de Salud
            </h1>
            <p className="text-xs text-slate">
              Titular: <strong>{currentUser?.name || 'Paciente Adomi'}</strong> (
              {currentUser?.email || 'cuenta@gmail.com'})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPatientScreen('home')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F2F6FF] px-4 py-2 text-xs font-extrabold text-azure hover:bg-[#E4EDFD]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Buscar otro médico</span>
        </button>
      </div>

      {/* Pestañas de la carpeta */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            id: 'consultas',
            label: `Mis Consultas y Contactos (${whatsappLeads.length + appointments.length})`,
          },
          {
            id: 'recetas',
            label: `Mis Recetas e Indicaciones PDF (${prescriptions.length})`,
          },
          {
            id: 'favoritos',
            label: `Mis Médicos Favoritos (${favoriteDoctors.length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[44px] rounded-full px-5 py-2.5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === tab.id
                ? 'btn-app-blue text-white'
                : 'border border-ink/12 bg-white text-ink hover:border-azure'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SECCIÓN 1: MIS CONSULTAS Y CONTACTOS */}
      {activeTab === 'consultas' && (
        <div className="space-y-4">
          {whatsappLeads.map((lead) => {
            const doc = doctors.find((d) => d.id === lead.doctorId) || doctors[0];
            return (
              <article
                key={lead.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={lead.doctorPhoto || doc.photo}
                    alt={lead.doctorName}
                    className="h-14 w-14 rounded-2xl object-cover"
                  />
                  <div>
                    <span className="rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[10.5px] font-bold text-azure">
                      WhatsApp Rastreado #{lead.id} · {lead.modalityLabel}
                    </span>
                    <h2 className="mt-1 text-base font-extrabold text-ink">
                      {lead.doctorName}
                    </h2>
                    <p className="text-xs text-slate">
                      {lead.doctorSpecialty} · Zona {lead.zone} ({lead.dateLabel})
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => initiateTrackedWhatsApp(doc, lead.modality, lead.zone)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Volver a escribir</span>
                  </button>

                  {lead.rated ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      Atención calificada
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setRatingTargetLead(lead);
                        setRatingScore(5);
                        setRatingComment('');
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2 text-xs font-extrabold text-azure hover:bg-[#E4EDFD]"
                    >
                      <Star className="h-3.5 w-3.5" />
                      <span>Calificar atención</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}

          {appointments
            .filter((a) => a.status !== 'blocked')
            .map((apt) => {
              const doc = doctors.find((d) => d.id === apt.doctorId) || doctors[0];
              return (
                <article
                  key={apt.id}
                  className="flex flex-col justify-between gap-4 rounded-3xl border border-ink/10 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-azure">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-700">
                        Reserva Agenda #{apt.id} · {apt.dateLabel} {apt.time}
                      </span>
                      <h3 className="mt-1 text-base font-extrabold text-ink">
                        {apt.doctorName}
                      </h3>
                      <p className="text-xs text-slate">
                        {apt.modalityLabel} · {apt.zone}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => initiateTrackedWhatsApp(doc, apt.modality)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-800"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Escribir al médico</span>
                  </button>
                </article>
              );
            })}
        </div>
      )}

      {/* SECCIÓN 2: MIS RECETAS E INDICACIONES PDF */}
      {activeTab === 'recetas' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-2xl border border-azure/20 bg-[#EEF4FF] px-4 py-3 text-xs text-ink">
            <ShieldCheck className="h-4 w-4 shrink-0 text-azure" />
            <span>
              <strong>Higiene de datos clínicos:</strong> Tus recetas se entregan
              directamente entre el médico verificado y tu dispositivo, listas para
              descargar o pedir en farmacias aliadas con envío a domicilio.
            </span>
          </div>

          {prescriptions.map((rx) => (
            <article
              key={rx.id}
              className="rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-xs font-extrabold text-azure">
                      <FileText className="h-3.5 w-3.5" />
                      Documento {rx.id}
                    </span>
                    <span className="text-xs font-semibold text-slate">
                      {rx.dateDisplay}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-ink">{rx.diagnosis}</h2>
                  <p className="text-xs font-bold text-azure">
                    Emitido por {rx.doctorName} ({rx.doctorLicense})
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap rounded-2xl bg-[#F8FAFF] p-3.5 font-sans text-xs leading-relaxed text-ink-soft">
                    {rx.medications}
                  </pre>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:w-56">
                  <button
                    type="button"
                    onClick={() => downloadClinicalPrescriptionPDF(rx)}
                    className="btn-app-blue inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Descargar PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPharmacyOrderRx(rx)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                  >
                    <Pill className="h-4 w-4" />
                    <span>Pedir a Farmacia Aliada</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* SECCIÓN 3: MIS MÉDICOS FAVORITOS */}
      {activeTab === 'favoritos' && (
        <div className="grid gap-4 md:grid-cols-2">
          {favoriteDoctors.length === 0 ? (
            <div className="col-span-full rounded-3xl bg-white p-8 text-center">
              <Heart className="mx-auto h-8 w-8 text-slate" />
              <p className="mt-2 text-sm font-extrabold text-ink">
                Todavía no guardaste médicos favoritos
              </p>
              <p className="text-xs text-slate">
                Guardá al pediatra o médico de cabecera de tu familia para tenerlo a
                un toque.
              </p>
            </div>
          ) : (
            favoriteDoctors.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    className="h-16 w-16 rounded-2xl object-cover"
                  />
                  <div>
                    <h2 className="text-base font-extrabold text-ink">{doc.name}</h2>
                    <p className="text-xs font-bold text-azure">{doc.specialty}</p>
                    <p className="text-[11px] text-slate">{doc.statusText}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openDoctorProfile(doc.id)}
                    className="min-h-[42px] rounded-full border border-azure/25 bg-[#F4F8FF] text-xs font-extrabold text-azure"
                  >
                    Ver Perfil
                  </button>
                  <button
                    type="button"
                    onClick={() => initiateTrackedWhatsApp(doc, 'domicilio')}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-emerald-600 text-xs font-extrabold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Contactar ahora</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* Modal de calificación verificada */}
      {ratingTargetLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-extrabold text-ink">
              Calificar atención de {ratingTargetLead.doctorName}
            </h2>
            <p className="mt-1 text-xs text-slate">
              Habilitado tras contacto verificado #{ratingTargetLead.id}. Tu opinión
              ayuda a otras familias bolivianas.
            </p>

            <div className="mt-4 flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRatingScore(n)}
                  className="p-1"
                  aria-label={`${n} estrellas`}
                >
                  <Star
                    className={`h-8 w-8 ${
                      n <= ratingScore
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate/35'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={ratingComment}
              onChange={(e) => setRatingComment(e.target.value)}
              placeholder="Contanos si llegó puntual, la calidez del trato y si respetó la tarifa publicada..."
              className="mt-4 w-full rounded-2xl border border-ink/15 p-3 text-sm text-ink focus:border-azure focus:outline-none"
            />

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setRatingTargetLead(null)}
                className="flex-1 rounded-full border border-ink/15 py-2.5 text-xs font-bold text-ink"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  submitVerifiedReview({
                    leadId: ratingTargetLead.id,
                    doctorId: ratingTargetLead.doctorId,
                    rating: ratingScore,
                    comment:
                      ratingComment.trim() ||
                      'Excelente atención médica y puntualidad verificada.',
                    modalityLabel: `${ratingTargetLead.modalityLabel} · ${ratingTargetLead.zone}`,
                  });
                  setRatingTargetLead(null);
                }}
                className="btn-app-blue flex-1 rounded-full py-2.5 text-xs font-extrabold text-white"
              >
                Publicar reseña
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
