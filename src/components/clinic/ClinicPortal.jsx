import { useState } from 'react';
import {
  Building2,
  Home,
  Users,
  CreditCard,
  BadgeCheck,
  MessageCircle,
  Phone,
  Eye,
  MapPin,
  Plus,
  Trash2,
  Share2,
  Clock,
  Rocket,
  Download,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { CLINIC_SERVICE_TAGS } from '../../data/clinicsAmbulancesData';
import { computeEntityMetrics } from '../../services/expansionActions';
import { downloadSubscriptionReceipt } from '../../utils/pdfGenerator';

export function ClinicPortal() {
  const {
    clinics,
    clinicDoctors,
    doctors,
    activeClinicAccountId,
    setActiveClinicAccountId,
    clinicTab,
    setClinicTab,
    setClinicViewMode,
    contactEvents,
    entityPlans,
    activeCountry,
    openClinicProfile,
    linkDoctorToClinic,
    unlinkDoctorFromClinic,
    updateClinicDetails,
    setQrPaymentModal,
    showToast,
  } = usePlatform();

  const clinic =
    clinics.find((c) => c.id === activeClinicAccountId) || clinics[0];

  const metrics = computeEntityMetrics(contactEvents, 'clinic', clinic.id, {
    whatsapp: 12,
    calls: 7,
    views: 84,
    maps: 9,
  });

  const activeTeamLinks = clinicDoctors.filter(
    (cd) => cd.clinic_id === clinic.id && cd.status === 'active'
  );
  const linkedDoctorIds = new Set(activeTeamLinks.map((cd) => cd.doctor_id));
  const availableDoctorsToAdd = doctors.filter((d) => !linkedDoctorIds.has(d.id));

  const [inviteDoctorId, setInviteDoctorId] = useState(
    availableDoctorsToAdd[0]?.id || ''
  );
  const [inviteRole, setInviteRole] = useState('Especialista de Planta');
  const [inviteEmail, setInviteEmail] = useState('');

  const [editAddress, setEditAddress] = useState(clinic.address);
  const [editHours, setEditHours] = useState(
    clinic.opening_hours?.weekdays || 'Lun a Vie · 07:30 – 20:30'
  );

  const clinicPlans = entityPlans.filter((p) => p.target_role === 'clinic');
  const currentPlan =
    clinicPlans.find((p) => p.id === clinic.subscription_plan_id) || clinicPlans[0];

  const inviteLink = `https://adomi-app.vercel.app/?vincular_clinica=${clinic.id}`;

  return (
    <div className="mx-auto max-w-[1140px] space-y-6 px-4 pb-28 pt-6 sm:px-6">
      {/* Cabecera del Dashboard de Clínica */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex items-center gap-3">
          <img
            src={clinic.logo_url || '/images/adomi-logo.jpg'}
            alt={clinic.name}
            className="h-12 w-12 rounded-2xl border border-azure/15 object-contain p-1"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#0097DB]">
                Panel de Clínica (`/panel-clinica`)
              </span>
              {clinic.verification_status === 'approved' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10.5px] font-bold text-azure">
                  <BadgeCheck className="h-3 w-3" />
                  Centro Verificado
                </span>
              )}
            </div>
            <select
              value={clinic.id}
              onChange={(e) => setActiveClinicAccountId(e.target.value)}
              aria-label="Cambiar clínica activa"
              className="mt-0.5 rounded-lg border border-ink/10 bg-[#F8FAFF] px-2 py-1 text-sm font-extrabold text-ink"
            >
              {clinics.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openClinicProfile(clinic.id)}
            className="rounded-full border border-azure/25 bg-[#F4F8FF] px-3.5 py-2 text-xs font-extrabold text-azure"
          >
            Ver perfil público de clínica
          </button>
          <button
            type="button"
            onClick={() => setClinicViewMode('onboarding')}
            className="rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink"
          >
            + Registrar otra clínica
          </button>
        </div>
      </div>

      {/* PESTAÑA 1: INICIO (Métricas + Disponibilidad rápida) */}
      {clinicTab === 'inicio' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <MessageCircle className="h-4 w-4" />
                Clics WhatsApp Recepción
              </span>
              <p className="mt-2 text-3xl font-extrabold text-ink tabular-nums">
                {metrics.whatsappClicks}
              </p>
              <p className="mt-0.5 text-[11px] text-slate">Pacientes derivados este mes</p>
            </div>

            <div className="rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-azure">
                <Phone className="h-4 w-4" />
                Llamadas a Recepción
              </span>
              <p className="mt-2 text-3xl font-extrabold text-ink tabular-nums">
                {metrics.phoneCallClicks}
              </p>
              <p className="mt-0.5 text-[11px] text-slate">Toques en botón llamar</p>
            </div>

            <div className="rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0097DB]">
                <Eye className="h-4 w-4" />
                Vistas del Perfil
              </span>
              <p className="mt-2 text-3xl font-extrabold text-ink tabular-nums">
                {metrics.profileViews}
              </p>
              <p className="mt-0.5 text-[11px] text-slate">
                +{metrics.mapsClicks} toques en Cómo Llegar
              </p>
            </div>

            <div className="rounded-3xl border border-azure/15 bg-white p-5 shadow-2xs">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
                <Users className="h-4 w-4 text-azure" />
                Visitas hacia Médicos
              </span>
              <p className="mt-2 text-3xl font-extrabold text-ink tabular-nums">
                {activeTeamLinks.length * 14 + metrics.profileViews}
              </p>
              <p className="mt-0.5 text-[11px] text-slate">
                {activeTeamLinks.length} de {clinic.max_doctors_allowed} médicos activos
              </p>
            </div>
          </div>

          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="display text-xl text-ink">
                  Estado Rápido de Recepción y Horarios
                </h2>
                <p className="text-xs text-slate">
                  Mostrá si tu clínica está atendiendo ahora o en guardia 24 horas.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateClinicDetails(clinic.id, {
                      opening_hours: {
                        ...clinic.opening_hours,
                        isOpenNow: !clinic.opening_hours?.isOpenNow,
                      },
                    })
                  }
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-extrabold ${
                    clinic.opening_hours?.isOpenNow
                      ? 'bg-emerald-600 text-white'
                      : 'border border-ink/15 bg-[#F8FAFF] text-ink'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  <span>
                    {clinic.opening_hours?.isOpenNow
                      ? 'Abierta ahora (Activa)'
                      : 'Marcar como Abierta'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateClinicDetails(clinic.id, { is_24h: !clinic.is_24h })
                  }
                  className={`min-h-[44px] rounded-full px-4 text-xs font-extrabold ${
                    clinic.is_24h
                      ? 'bg-azure text-white'
                      : 'border border-ink/15 bg-white text-ink'
                  }`}
                >
                  Guardia 24h: {clinic.is_24h ? 'SÍ' : 'NO'}
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* PESTAÑA 2: MI EQUIPO (Control estricto de max_doctors_allowed) */}
      {clinicTab === 'equipo' && (
        <div className="space-y-6">
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase text-azure">
                  Tabla `clinic_doctors` · Control de Cupos
                </span>
                <h2 className="display mt-1 text-2xl text-ink">
                  Mi Equipo ({activeTeamLinks.length} de {clinic.max_doctors_allowed}{' '}
                  cupos usados)
                </h2>
              </div>
              <div className="h-3 w-48 overflow-hidden rounded-full bg-[#E4EDFD]">
                <div
                  className="h-full rounded-full bg-azure transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (activeTeamLinks.length / clinic.max_doctors_allowed) * 100
                      )
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Invitar / Vincular Médico */}
            <div className="mt-5 grid gap-3 rounded-2xl border border-azure/20 bg-[#F8FAFF] p-4 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <label className="mb-1 block text-xs font-bold text-ink">
                  Seleccionar médico verificado de Adomi para vincular
                </label>
                <select
                  value={inviteDoctorId}
                  onChange={(e) => setInviteDoctorId(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-ink/15 bg-white px-3 text-xs font-bold"
                >
                  {availableDoctorsToAdd.length === 0 ? (
                    <option value="">Todos los médicos actuales ya vinculados</option>
                  ) : (
                    availableDoctorsToAdd.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.specialty})
                      </option>
                    ))
                  )}
                </select>
              </div>
              <div className="lg:col-span-4">
                <label className="mb-1 block text-xs font-bold text-ink">
                  Cargo / Rol en la clínica
                </label>
                <input
                  type="text"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-ink/15 bg-white px-3 text-xs"
                />
              </div>
              <div className="flex items-end lg:col-span-3">
                <button
                  type="button"
                  disabled={!inviteDoctorId}
                  onClick={() => linkDoctorToClinic(clinic.id, inviteDoctorId, inviteRole)}
                  className="btn-app-blue flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-extrabold text-white disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" />
                  <span>Vincular al Equipo</span>
                </button>
              </div>
            </div>

            {/* Invitar Médico por Correo / WhatsApp (Enlace de vinculación) */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white p-4">
              <div className="flex-1">
                <p className="text-xs font-extrabold text-ink">
                  Invitar Médico por Correo / WhatsApp (Enlace de vinculación)
                </p>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="correo.colega@gmail.com (opcional)"
                  className="mt-1.5 min-h-[38px] w-full max-w-md rounded-xl border border-ink/15 px-3 text-xs"
                />
              </div>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Hola colega, te invitamos a sumarte al plantel médico de ${clinic.name} en Adomi. Tocá este enlace para vincularte: ${inviteLink}`
                )}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  navigator.clipboard?.writeText(inviteLink).catch(() => {});
                  showToast('Enlace de vinculación copiado y listo para WhatsApp');
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Invitar Médico por WhatsApp / Correo</span>
              </a>
            </div>

            {/* Lista de especialistas vinculados */}
            <div className="mt-5 space-y-3">
              {activeTeamLinks.map((cd) => {
                const doc = doctors.find((d) => d.id === cd.doctor_id);
                if (!doc) return null;
                return (
                  <div
                    key={cd.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={doc.photo}
                        alt={doc.name}
                        className="h-12 w-12 rounded-2xl object-cover"
                      />
                      <div>
                        <span className="rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[10.5px] font-extrabold text-azure">
                          {cd.role_label}
                        </span>
                        <h3 className="mt-0.5 text-sm font-extrabold text-ink">
                          {doc.name}
                        </h3>
                        <p className="text-xs text-slate">
                          {doc.specialty} · {doc.licenseNumber}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => unlinkDoctorFromClinic(clinic.id, doc.id)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Desvincular</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* PESTAÑA 3: MI CLÍNICA */}
      {clinicTab === 'clinica' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="display text-2xl text-ink">
            Editar Servicios, Horarios y Ubicación
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold text-ink">
                Servicios activos en tu perfil
              </label>
              <div className="flex flex-wrap gap-2">
                {CLINIC_SERVICE_TAGS.map((tag) => {
                  const active = clinic.services_offered.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        const next = active
                          ? clinic.services_offered.filter((t) => t !== tag)
                          : [...clinic.services_offered, tag];
                        if (next.length > 0) {
                          updateClinicDetails(clinic.id, { services_offered: next });
                        }
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                        active
                          ? 'bg-azure text-white'
                          : 'border border-ink/15 bg-[#F8FAFF] text-ink'
                      }`}
                    >
                      {active ? `✓ ${tag}` : tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Dirección pública
                </label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-extrabold text-ink">
                  Horario entre semana
                </label>
                <input
                  type="text"
                  value={editHours}
                  onChange={(e) => setEditHours(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                updateClinicDetails(clinic.id, {
                  address: editAddress,
                  opening_hours: { ...clinic.opening_hours, weekdays: editHours },
                })
              }
              className="btn-app-blue inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 text-xs font-extrabold text-white"
            >
              <MapPin className="h-4 w-4" />
              <span>Guardar Cambios de Clínica</span>
            </button>
          </div>
        </section>
      )}

      {/* PESTAÑA 4: SUSCRIPCIÓN DE CLÍNICA */}
      {clinicTab === 'suscripcion' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-extrabold text-azure">
            Suscripción Anual Institucional
          </span>
          <h2 className="display mt-2 text-2xl text-ink">{currentPlan?.name}</h2>
          <p className="mt-1 text-sm text-slate">
            Cupo actual: <strong>{clinic.max_doctors_allowed} médicos</strong> ·
            Vence el <strong>{clinic.subscription_expires_at || '2027-12-13'}</strong>
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                setQrPaymentModal({
                  title: `Renovar / Ampliar a Plan Clínica (10 médicos)`,
                  amount:
                    clinicPlans.find((p) => p.id === 'bo-clinic-full')?.annual_price ||
                    5000,
                  currency: activeCountry.currencySymbol,
                  rail: activeCountry.paymentRail,
                  onSuccess: () =>
                    updateClinicDetails(clinic.id, {
                      subscription_plan_id: 'bo-clinic-full',
                      max_doctors_allowed: 10,
                      subscription_status: 'active',
                      subscription_expires_at: '2028-12-13',
                    }),
                })
              }
              className="btn-app-blue flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 text-xs font-extrabold text-white"
            >
              <Rocket className="h-4 w-4" />
              <span>Renovar / Ampliar Cupos con QR</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadSubscriptionReceipt(
                  {
                    id: clinic.id,
                    name: clinic.name,
                    licenseNumber: clinic.health_license_doc_url,
                    planExpiresAt: clinic.subscription_expires_at,
                  },
                  {
                    name: currentPlan?.name || 'Plan Clínica',
                    priceBs: currentPlan?.annual_price || 3000,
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

      {/* 4 Pestañas Inferiores Fijas */}
      <nav
        aria-label="Menú inferior de clínica"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-azure/20 bg-white/95 px-4 py-2 backdrop-blur-xl"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4 gap-2">
          {[
            { id: 'inicio', label: 'Inicio', icon: Home },
            { id: 'equipo', label: 'Mi Equipo', icon: Users },
            { id: 'clinica', label: 'Mi Clínica', icon: Building2 },
            { id: 'suscripcion', label: 'Suscripción', icon: CreditCard },
          ].map((item) => {
            const Icon = item.icon;
            const active = clinicTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setClinicTab(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center rounded-2xl py-1 text-[11px] font-extrabold ${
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
