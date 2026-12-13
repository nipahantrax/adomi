import { useState } from 'react';
import {
  Power,
  TrendingUp,
  Calendar,
  FileText,
  Mic,
  Send,
  Download,
  Plus,
  MessageCircle,
  RefreshCw,
  CreditCard,
  Rocket,
  Share2,
  Home,
  User,
  Award,
  BadgeCheck,
  Sparkles,
  UserPlus,
  Siren,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import {
  SUBSCRIPTION_PLANS,
  PLATFORM_WHATSAPP_NUMBER,
} from '../../data/platformData';
import {
  downloadClinicalPrescriptionPDF,
  downloadSubscriptionReceipt,
} from '../../utils/pdfGenerator';

export function DoctorPortal() {
  const {
    doctors,
    activeDoctorAccountId,
    setActiveDoctorAccountId,
    doctorTab,
    setDoctorTab,
    setDoctorViewMode,
    activeCountry,
    whatsappLeads,
    appointments,
    toggleDoctorMasterSwitch,
    emitClinicalPrescription,
    updateAppointmentStatus,
    blockDoctorSlot,
    upgradeDoctorPlan,
    setQrPaymentModal,
    openDoctorProfile,
    setAlliedAmbulancesModalCityId,
    showToast,
  } = usePlatform();

  const doctor =
    doctors.find((d) => d.id === activeDoctorAccountId) || doctors[0];

  const [showLeadDetails, setShowLeadDetails] = useState(false);
  const [blockSlotTime, setBlockSlotTime] = useState('14:00');

  // Estado del Emisor Veloz de Recetas PDF + Dictado IA
  const [rxPatientName, setRxPatientName] = useState('Mariana Quiroga');
  const [rxRawVoiceNote, setRxRawVoiceNote] = useState('');
  const [rxDiagnosis, setRxDiagnosis] = useState(
    'Infección respiratoria alta / Faringitis aguda'
  );
  const [rxMedications, setRxMedications] = useState(
    '1. Amoxicilina 500 mg — 1 cápsula vía oral cada 8 horas por 7 días.\n2. Ibuprofeno 400 mg — 1 comprimido cada 8 horas después de alimentos por 3 días.\n3. Abundantes líquidos tibios y control de temperatura.'
  );
  const [rxAlarmSigns, setRxAlarmSigns] = useState(
    'Acudir a emergencias (160) si presenta falta de aire, fiebre persistente > 39°C o intolerancia oral.'
  );
  const [isListeningVoice, setIsListeningVoice] = useState(false);

  // Cálculos reales del Termómetro de Retorno frente a los 1.000 Bs anuales
  const doctorLeads = whatsappLeads.filter((l) => l.doctorId === doctor.id);
  const doctorAppointments = appointments.filter((a) => a.doctorId === doctor.id);
  const monthlyWaCount = Math.max(doctor.monthlyWhatsappClicks || 0, doctorLeads.length);
  const monthlyBookCount = Math.max(
    doctor.monthlyBookings || 0,
    doctorAppointments.filter((a) => a.status !== 'blocked').length
  );
  const avgTicket = doctor.prices.domicilio || doctor.prices.consultorio || 220;
  const estimatedMonthlyRevenue = Math.round(
    (monthlyWaCount * 0.45 + monthlyBookCount) * avgTicket
  );
  const annualPlanCost = activeCountry.founderAnnualPrice || 1000;
  const roiPercent = Math.min(100, Math.round((estimatedMonthlyRevenue / annualPlanCost) * 100));

  const currentPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === doctor.planId) || SUBSCRIPTION_PLANS[1];

  // Simulador / Reconocimiento real de dictado por voz + estructuración IA
  const handleAiVoiceDictation = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (SpeechRecognition && !isListeningVoice) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'es-BO';
        setIsListeningVoice(true);
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setRxRawVoiceNote(transcript);
          setRxDiagnosis(`Impresión clínica dictada: ${transcript.slice(0, 70)}`);
          setIsListeningVoice(false);
          showToast('Dictado por voz procesado por Asistente IA');
        };
        recognition.onerror = () => setIsListeningVoice(false);
        recognition.onend = () => setIsListeningVoice(false);
        recognition.start();
        return;
      } catch {
        setIsListeningVoice(false);
      }
    }

    // Fallback instantáneo asistido por IA para demostración rápida en 1 toque
    const sampleNote =
      rxRawVoiceNote.trim() ||
      'Paciente adulto con crisis hipertensiva leve 150/95, indicar Losartán 50mg cada 12 horas, dieta hiposódica y control diario de presión por 5 días';
    setRxRawVoiceNote(sampleNote);
    setRxDiagnosis('Hipertensión arterial sistémica en ajuste terapéutico');
    setRxMedications(
      '1. Losartán potásico 50 mg — Tomar 1 comprimido cada 12 horas.\n2. Dieta baja en sal e hidratación adecuada.\n3. Registro de presión arterial mañana y noche durante 5 días.'
    );
    setRxAlarmSigns(
      'Llamar al 160 o acudir a emergencias si presenta dolor opresivo en pecho, cefalea intensa súbita o presión > 180/110 mmHg.'
    );
    showToast('Asistente IA ordenó diagnóstico, indicaciones y signos de alarma');
  };

  const handleCreateAndSendPrescription = (sendViaWhatsApp) => {
    const created = emitClinicalPrescription({
      doctor,
      patientName: rxPatientName,
      diagnosis: rxDiagnosis,
      medications: rxMedications,
      alarmSigns: rxAlarmSigns,
    });

    if (sendViaWhatsApp) {
      const msg = `Hola ${created.patientName}, soy ${doctor.name} (${doctor.licenseNumber}). Te envío tus indicaciones médicas Adomi (${created.id}):\n\nDiagnóstico: ${created.diagnosis}\n\nIndicaciones:\n${created.medications}\n\nTambién podés descargar el PDF firmado desde "Mi Carpeta de Salud" en Adomi.`;
      window.open(
        `https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      downloadClinicalPrescriptionPDF(created);
    }
  };

  return (
    <div className="mx-auto max-w-[1140px] space-y-6 px-4 pb-28 pt-6 sm:px-6">
      {/* Barra superior del Escritorio Médico + Selector de cuenta médica activa */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex items-center gap-3">
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="h-12 w-12 rounded-2xl object-cover object-top"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-azure">
                Escritorio Diario del Médico
              </span>
              {doctor.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10.5px] font-bold text-azure">
                  <BadgeCheck className="h-3 w-3" />
                  Verificado
                </span>
              )}
            </div>
            <select
              value={doctor.id}
              onChange={(e) => setActiveDoctorAccountId(e.target.value)}
              aria-label="Cambiar perfil médico activo"
              className="mt-0.5 rounded-lg border border-ink/10 bg-[#F8FAFF] px-2 py-1 text-sm font-extrabold text-ink"
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.specialty})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAlliedAmbulancesModalCityId(doctor.cityId)}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-extrabold text-rose-700 transition hover:bg-rose-100"
          >
            <Siren className="h-3.5 w-3.5" />
            <span>Ambulancias Aliadas en mi Ciudad</span>
          </button>
          <button
            type="button"
            onClick={() => openDoctorProfile(doctor.id)}
            className="rounded-full border border-azure/25 bg-[#F4F8FF] px-3.5 py-2 text-xs font-extrabold text-azure"
          >
            Ver mi perfil público
          </button>
          <button
            type="button"
            onClick={() => setDoctorViewMode('onboarding')}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink"
          >
            <UserPlus className="h-3.5 w-3.5 text-azure" />
            <span>Registrar otro médico</span>
          </button>
        </div>
      </div>

      {/* PESTAÑA 1: INICIO (Los 4 Bloques de Alto Valor de Pantalla 2.2) */}
      {doctorTab === 'inicio' && (
        <div className="space-y-6">
          {/* BLOQUE 1: INTERRUPTOR MAESTRO DE DISPONIBILIDAD EN VIVO */}
          <section
            className={`rounded-[2rem] border-2 p-6 transition sm:p-7 ${
              doctor.availableNow
                ? 'border-emerald-500 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                : 'border-ink/15 bg-white text-ink shadow-2xs'
            }`}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                    doctor.availableNow
                      ? 'bg-white/20 text-white'
                      : 'bg-slate/10 text-slate'
                  }`}
                >
                  <Power className="h-3.5 w-3.5" />
                  {doctor.availableNow
                    ? `ACTIVO EN PORTADA (${doctor.availableBlock})`
                    : 'FUERA DEL CARRUSEL EN VIVO'}
                </span>
                <h2 className="display text-2xl sm:text-3xl">
                  Disponible para Domicilio AHORA
                </h2>
                <p
                  className={`text-xs sm:text-sm ${
                    doctor.availableNow ? 'text-white/90' : 'text-slate'
                  }`}
                >
                  Al activarlo, tu tarjeta sube inmediatamente al primer carrusel que
                  ven los pacientes de tu ciudad.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['2 h', '4 h', 'Todo el día'].map((blk) => (
                  <button
                    key={blk}
                    type="button"
                    onClick={() => toggleDoctorMasterSwitch(doctor.id, true, blk)}
                    className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-extrabold transition ${
                      doctor.availableNow && doctor.availableBlock === blk
                        ? 'bg-white text-emerald-800 shadow-sm'
                        : doctor.availableNow
                          ? 'bg-white/15 text-white hover:bg-white/25'
                          : 'border border-ink/15 bg-[#F8FAFF] text-ink hover:border-emerald-500'
                    }`}
                  >
                    {blk}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    toggleDoctorMasterSwitch(
                      doctor.id,
                      !doctor.availableNow,
                      doctor.availableBlock || '4 h'
                    )
                  }
                  className={`min-h-[48px] rounded-full px-6 py-2.5 text-xs font-extrabold shadow-md transition ${
                    doctor.availableNow
                      ? 'bg-ink text-white hover:bg-ink-soft'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {doctor.availableNow ? 'Pausar Ahora' : 'Activar Ahora'}
                </button>
              </div>
            </div>
          </section>

          {/* BLOQUE 2: TERMÓMETRO DE RETORNO (ROI frente a 1.000 Bs anuales) */}
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Termómetro de Retorno · Clave de Renovación
                </span>
                <h2 className="display mt-2 text-xl text-ink sm:text-2xl">
                  Este mes recibiste {monthlyWaCount} solicitudes de WhatsApp y{' '}
                  {monthlyBookCount} reservas.
                </h2>
                <p className="mt-1 text-sm text-slate">
                  Retorno mensual estimado:{' '}
                  <strong className="text-emerald-700 tabular-nums">
                    ~{activeCountry.currencySymbol} {estimatedMonthlyRevenue}
                  </strong>{' '}
                  frente a tu suscripción anual de{' '}
                  <strong className="text-ink tabular-nums">
                    {activeCountry.currencySymbol} {annualPlanCost}
                  </strong>
                  :{' '}
                  <strong className="text-azure">
                    {estimatedMonthlyRevenue >= annualPlanCost
                      ? '¡Suscripción anual 100% recuperada!'
                      : `${roiPercent}% recuperado en un solo mes`}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowLeadDetails((s) => !s)}
                className="min-h-[42px] rounded-full border border-azure/25 bg-[#F4F8FF] px-4 py-2 text-xs font-extrabold text-azure hover:bg-[#E4EDFD]"
              >
                {showLeadDetails ? 'Ocultar detalle' : 'Ver detalle de pacientes'}
              </button>
            </div>

            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#E4EDFD]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-azure to-emerald-500 transition-all duration-500"
                style={{ width: `${roiPercent}%` }}
              />
            </div>

            {showLeadDetails && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-ink/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8FAFF] font-extrabold text-slate">
                    <tr>
                      <th className="px-3.5 py-2.5">Ref.</th>
                      <th className="px-3.5 py-2.5">Paciente</th>
                      <th className="px-3.5 py-2.5">Modalidad</th>
                      <th className="px-3.5 py-2.5">Zona</th>
                      <th className="px-3.5 py-2.5">Motivo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/8">
                    {doctorLeads.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-3.5 py-3 text-slate">
                          Los nuevos clics al botón verde de WhatsApp en tu perfil se
                          registran aquí en tiempo real.
                        </td>
                      </tr>
                    ) : (
                      doctorLeads.map((l) => (
                        <tr key={l.id}>
                          <td className="px-3.5 py-2.5 font-bold text-azure">{l.id}</td>
                          <td className="px-3.5 py-2.5 font-bold text-ink">
                            {l.patientName}
                          </td>
                          <td className="px-3.5 py-2.5">{l.modalityLabel}</td>
                          <td className="px-3.5 py-2.5">{l.zone}</td>
                          <td className="px-3.5 py-2.5 text-slate">{l.symptom}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* BLOQUE 3: AGENDA INTELIGENTE + BLOQUE 4: HERRAMIENTA CLÍNICA RÁPIDA (PDF + IA) */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Agenda Inteligente */}
            <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-azure">
                    Doble vía con Google Calendar
                  </span>
                  <h2 className="display text-xl text-ink">Agenda Inteligente</h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="time"
                    value={blockSlotTime}
                    onChange={(e) => setBlockSlotTime(e.target.value)}
                    aria-label="Hora a bloquear"
                    className="rounded-xl border border-ink/15 px-2 py-1 text-xs font-bold tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => blockDoctorSlot(doctor, blockSlotTime)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-3 py-1.5 text-xs font-extrabold text-azure"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Bloquear horario</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {doctorAppointments.length === 0 ? (
                  <p className="rounded-2xl bg-[#F8FAFF] p-4 text-xs text-slate">
                    No tenés turnos programados para hoy.
                  </p>
                ) : (
                  doctorAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="rounded-2xl border border-ink/10 bg-[#F8FAFF] p-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-azure tabular-nums">
                          {apt.dateLabel} · {apt.time} ({apt.modalityLabel})
                        </span>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-bold text-ink">
                          {apt.status === 'blocked'
                            ? 'Bloqueado'
                            : apt.status === 'confirmed'
                              ? 'Confirmada'
                              : 'Pendiente'}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-ink">
                        {apt.patientName}
                      </p>
                      <p className="text-xs text-slate">{apt.zone}</p>

                      {apt.status !== 'blocked' && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              updateAppointmentStatus(apt.id, 'confirmed');
                              window.open(
                                `https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                                  `Hola ${apt.patientName}, soy ${doctor.name} desde Adomi. Confirmo nuestra atención (${apt.modalityLabel}) para ${apt.dateLabel} a las ${apt.time}.`
                                )}`,
                                '_blank',
                                'noopener,noreferrer'
                              );
                            }}
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-extrabold text-white"
                          >
                            <MessageCircle className="h-3 w-3" />
                            <span>Confirmar por WhatsApp</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateAppointmentStatus(
                                apt.id,
                                'confirmed',
                                apt.time === '18:30' ? '19:30' : '18:30'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-[11px] font-bold text-ink"
                          >
                            <RefreshCw className="h-3 w-3 text-azure" />
                            <span>Reprogramar</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Herramienta Clínica Rápida (Emisor de Receta PDF + Dictado IA) */}
            <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-azure">
                    <Sparkles className="h-3.5 w-3.5" />
                    Herramienta Clínica Rápida + IA
                  </span>
                  <h2 className="display text-xl text-ink">
                    Crear Receta / Indicaciones PDF
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleAiVoiceDictation}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                    isListeningVoice
                      ? 'bg-rose-600 text-white'
                      : 'border border-azure/30 bg-[#EEF4FF] text-azure hover:bg-[#DCE8FD]'
                  }`}
                >
                  <Mic className="h-3.5 w-3.5" />
                  <span>
                    {isListeningVoice ? 'Escuchando voz...' : 'Dictado por voz con IA'}
                  </span>
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-ink">
                      Nombre del paciente
                    </label>
                    <input
                      type="text"
                      value={rxPatientName}
                      onChange={(e) => setRxPatientName(e.target.value)}
                      className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm font-semibold text-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-ink">
                      Diagnóstico / Impresión clínica
                    </label>
                    <input
                      type="text"
                      value={rxDiagnosis}
                      onChange={(e) => setRxDiagnosis(e.target.value)}
                      className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm font-semibold text-ink"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Rp. / Medicación e indicaciones claras
                  </label>
                  <textarea
                    rows={4}
                    value={rxMedications}
                    onChange={(e) => setRxMedications(e.target.value)}
                    className="w-full rounded-2xl border border-ink/15 p-3 text-xs leading-relaxed text-ink"
                  />
                </div>

                <p className="text-[11px] text-slate">
                  Firma estampada automáticamente: <strong>{doctor.name}</strong> ·{' '}
                  {doctor.licenseNumber}
                </p>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleCreateAndSendPrescription(true)}
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700"
                  >
                    <Send className="h-4 w-4" />
                    <span>Enviar PDF por WhatsApp al paciente</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCreateAndSendPrescription(false)}
                    className="btn-app-blue inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Descargar PDF</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* PESTAÑA 2: AGENDA COMPLETA */}
      {doctorTab === 'agenda' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="display text-2xl text-ink">
            Agenda Sincronizada ({doctorAppointments.length} bloques)
          </h2>
          <p className="mt-1 text-xs text-slate">
            Sincronización activa en doble vía con Google Calendar.
          </p>
          <div className="mt-4 space-y-3">
            {doctorAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4"
              >
                <div>
                  <p className="text-xs font-extrabold text-azure">
                    {apt.dateLabel} · {apt.time} — {apt.modalityLabel}
                  </p>
                  <p className="text-sm font-extrabold text-ink">{apt.patientName}</p>
                  <p className="text-xs text-slate">{apt.zone}</p>
                </div>
                {apt.status !== 'blocked' && (
                  <button
                    type="button"
                    onClick={() => updateAppointmentStatus(apt.id, 'confirmed')}
                    className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white"
                  >
                    Confirmado
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PESTAÑA 3: MI PERFIL */}
      {doctorTab === 'perfil' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="display text-2xl text-ink">Resumen de tu Perfil Público</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#F8FAFF] p-4">
              <p className="text-xs font-bold text-slate">Profesional y Matrícula</p>
              <p className="mt-1 text-base font-extrabold text-ink">{doctor.name}</p>
              <p className="text-xs font-bold text-azure">{doctor.licenseNumber}</p>
              <p className="mt-2 text-xs text-slate">
                Zonas activas: {doctor.zones.join(', ')}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8FAFF] p-4">
              <p className="text-xs font-bold text-slate">Tarifas publicadas</p>
              <p className="mt-1 text-sm font-bold text-ink">
                Domicilio: {activeCountry.currencySymbol} {doctor.prices.domicilio} ·
                Telemedicina: {activeCountry.currencySymbol}{' '}
                {doctor.prices.telemedicina} · Consultorio:{' '}
                {activeCountry.currencySymbol} {doctor.prices.consultorio}
              </p>
              <button
                type="button"
                onClick={() => openDoctorProfile(doctor.id)}
                className="btn-app-blue mt-3 rounded-full px-4 py-2 text-xs font-extrabold text-white"
              >
                Abrir vista como paciente
              </button>
            </div>
          </div>
        </section>
      )}

      {/* PESTAÑA 4: PANTALLA 2.3 — SUSCRIPCIÓN, PAGOS Y CRECIMIENTO */}
      {doctorTab === 'suscripcion' && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Estado de Membresía */}
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
              <Award className="h-3.5 w-3.5" />
              Estado de Membresía Anual
            </span>
            <h2 className="display mt-2 text-2xl text-ink">{currentPlan.name}</h2>
            <p className="mt-1 text-sm text-slate">
              Vence el <strong>{doctor.planExpiresAt || '13/12/2027'}</strong> · Ahorro
              anual activo sin comisiones por consulta.
            </p>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  setQrPaymentModal({
                    title: `Renovación Anual — ${currentPlan.name}`,
                    amount:
                      doctor.planId === 'elite'
                        ? activeCountry.eliteAnnualPrice
                        : activeCountry.founderAnnualPrice,
                    currency: activeCountry.currencySymbol,
                    rail: activeCountry.paymentRail,
                    onSuccess: () => upgradeDoctorPlan(doctor.id, doctor.planId),
                  })
                }
                className="btn-app-blue flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold text-white"
              >
                <CreditCard className="h-4 w-4" />
                <span>Renovar con {activeCountry.paymentRail}</span>
              </button>

              {doctor.planId !== 'elite' && (
                <button
                  type="button"
                  onClick={() =>
                    setQrPaymentModal({
                      title: 'Upgrade a Plan Élite / Clínica',
                      amount: activeCountry.eliteAnnualPrice,
                      currency: activeCountry.currencySymbol,
                      rail: activeCountry.paymentRail,
                      onSuccess: () => upgradeDoctorPlan(doctor.id, 'elite'),
                    })
                  }
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-azure bg-[#EEF4FF] px-5 py-3 text-xs font-extrabold text-azure"
                >
                  <Rocket className="h-4 w-4" />
                  <span>Subir a Plan Élite</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  downloadSubscriptionReceipt(
                    doctor,
                    currentPlan,
                    activeCountry.currencySymbol
                  )
                }
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-xs font-bold text-ink"
              >
                <Download className="h-4 w-4 text-azure" />
                <span>Descargar Comprobante</span>
              </button>
            </div>
          </section>

          {/* Programa de Referidos */}
          <section className="bg-app-blue flex flex-col justify-between rounded-[2rem] p-6 text-white shadow-[var(--shadow-lift)]">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                Crecimiento entre colegas
              </span>
              <h2 className="display mt-2.5 text-2xl text-white">
                Por cada colega que se suscriba, sumás 1 mes gratis
              </h2>
              <p className="mt-2 text-sm text-white/85">
                Compartí tu enlace único de referido con colegas verificados. Llevás{' '}
                <strong>{doctor.referralsCount || 0} meses bonificados</strong>.
              </p>

              <div className="mt-4 rounded-2xl bg-white/15 p-3 font-mono text-xs text-white">
                {typeof window !== 'undefined' ? window.location.origin : 'https://adomi-app.vercel.app'}/?ref={doctor.referralCode}
              </div>
            </div>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Colega, te invito a sumarte a la red médica Adomi — Médicos a Domicilio para recibir pacientes a domicilio y teleconsulta directo en tu WhatsApp. Usá mi código ${doctor.referralCode} para activar 1 mes adicional gratis: ${typeof window !== 'undefined' ? window.location.origin : 'https://adomi-app.vercel.app'}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-extrabold text-azure shadow-md hover:bg-[#F2F6FF]"
            >
              <Share2 className="h-4 w-4" />
              <span>Invitar Colega por WhatsApp</span>
            </a>
          </section>
        </div>
      )}

      {/* MENÚ INFERIOR FIJO DEL MÉDICO (4 Pestañas de App Moderna) */}
      <nav
        aria-label="Menú inferior del panel médico"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-azure/20 bg-white/95 px-4 py-2 shadow-[0_-10px_28px_-12px_rgba(19,34,56,0.2)] backdrop-blur-xl"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4 gap-2">
          {[
            { id: 'inicio', label: 'Inicio', icon: Home },
            { id: 'agenda', label: 'Agenda', icon: Calendar },
            { id: 'perfil', label: 'Mi Perfil', icon: User },
            { id: 'suscripcion', label: 'Suscripción', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const active = doctorTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDoctorTab(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center rounded-2xl py-1.5 text-[11px] font-extrabold transition ${
                  active ? 'bg-[#EEF4FF] text-azure' : 'text-slate hover:text-ink'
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
