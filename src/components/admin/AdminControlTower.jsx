import { useState } from 'react';
import {
  ShieldCheck,
  Eye,
  CheckCircle2,
  XCircle,
  CreditCard,
  Bell,
  PauseCircle,
  Globe2,
  Plus,
  Building,
  AlertOctagon,
  BadgeCheck,
  BarChart3,
  Ambulance,
  FileText,
  Save,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { PLATFORM_WHATSAPP_NUMBER } from '../../data/platformData';

export function AdminControlTower() {
  const {
    doctors,
    clinics,
    ambulances,
    entityPlans,
    legalConfig,
    subscriptionPayments,
    geoCatalog,
    b2bAllies,
    familyPacks,
    supportTickets,
    whatsappLeads,
    adminVerifyDoctor,
    adminVerifyEntity,
    adminSaveEntityPlan,
    adminUpdateLegalConfig,
    adminHandleSubscription,
    adminAddCityOrCountry,
    adminAddB2bAlly,
    adminAddFamilyPack,
    adminModerateTicket,
    showToast,
  } = usePlatform();

  const [section, setSection] = useState('auditoria'); // 'auditoria' | 'cobros' | 'expansion' | 'b2b' | 'soporte'
  const [auditTab, setAuditTab] = useState('doctors'); // 'doctors' | 'clinics' | 'ambulances'
  const [inspectingDoctor, setInspectingDoctor] = useState(null);
  const [inspectingEntity, setInspectingEntity] = useState(null); // { type: 'clinic'|'ambulance', data }
  const [rejectionNote, setRejectionNote] = useState(
    'Resolución sanitaria ilegible o vencida. Subir copia nítida vigente.'
  );
  const [showCommissionReport, setShowCommissionReport] = useState(false);

  // Editor de Planes por País y Rol
  const [planTargetRole, setPlanTargetRole] = useState('clinic');
  const [planCountryCode, setPlanCountryCode] = useState('BO');
  const [planCurrency, setPlanCurrency] = useState('Bs');
  const [planNameInput, setPlanNameInput] = useState('');
  const [planPriceInput, setPlanPriceInput] = useState('3000');
  const [planSlotsInput, setPlanSlotsInput] = useState('5');

  // Textos legales editables (sincronizados con INITIAL_LEGAL_CONFIG)
  const [emergencyTextInput, setEmergencyTextInput] = useState(
    legalConfig?.ambulanceEmergencyBannerText || ''
  );
  const [disclaimerTextInput, setDisclaimerTextInput] = useState(
    legalConfig?.entityIntermediaryModalText || ''
  );
  const [clinicContractInput, setClinicContractInput] = useState(
    legalConfig?.clinicContractDeclaration || ''
  );
  const [ambulanceContractInput, setAmbulanceContractInput] = useState(
    legalConfig?.ambulanceContractDeclaration || ''
  );

  // Formularios rápidos Torre de Control
  const [newCountry, setNewCountry] = useState('Perú');
  const [newCurrency, setNewCurrency] = useState('PEN');
  const [newRail, setNewRail] = useState('Stripe / Yape QR');
  const [newFounderPrice, setNewFounderPrice] = useState('520');
  const [newCity, setNewCity] = useState('Lima');
  const [newZones, setNewZones] = useState('Miraflores, San Isidro, Barranco, Surco');

  const [allyType, setAllyType] = useState('Farmacia');
  const [allyName, setAllyName] = useState('');
  const [allyCity, setAllyCity] = useState('Cochabamba');
  const [allyEta, setAllyEta] = useState('Delivery en 30 min');

  const [packName, setPackName] = useState('');
  const [packVisits, setPackVisits] = useState('5');
  const [packPrice, setPackPrice] = useState('950');

  const totalValidatedRevenueBs = subscriptionPayments
    .filter((p) => p.status === 'validated')
    .reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="mx-auto max-w-[1300px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Cabecera ejecutiva */}
      <div className="rounded-[2rem] border border-azure/15 bg-ink p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-baby">
              <ShieldCheck className="h-3.5 w-3.5" />
              Módulo 3 · Centro de Mando Regional (Bolivia → LatAm)
            </span>
            <h1 className="display mt-2 text-2xl text-white sm:text-3xl">
              Torre de Control Adomi
            </h1>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              Auditoría anti-intrusismo, validación de pagos QR Simple, motor
              geográfico multipaís, alianzas B2B y soporte.
            </p>
          </div>

          <div className="grid w-full grid-cols-3 gap-2 text-center sm:w-auto sm:gap-2.5">
            <div className="rounded-2xl bg-white/10 px-2.5 py-2.5 sm:px-4">
              <p className="text-base font-extrabold text-white tabular-nums sm:text-lg">
                {doctors.filter((d) => d.verified).length}/{doctors.length}
              </p>
              <p className="text-[10.5px] leading-tight text-white/75 sm:text-[11px]">
                Médicos verificados
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-2.5 py-2.5 sm:px-4">
              <p className="text-base font-extrabold text-emerald-300 tabular-nums sm:text-lg">
                Bs. {totalValidatedRevenueBs}
              </p>
              <p className="text-[10.5px] leading-tight text-white/75 sm:text-[11px]">
                Suscripciones
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-2.5 py-2.5 sm:px-4">
              <p className="text-base font-extrabold text-baby tabular-nums sm:text-lg">
                {whatsappLeads.length + 119}
              </p>
              <p className="text-[10.5px] leading-tight text-white/75 sm:text-[11px]">
                Leads WhatsApp
              </p>
            </div>
          </div>
        </div>

        {/* Sub-navegación 3.1 a 3.5 */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: 'auditoria', label: '3.1 Auditoría Médica' },
            { id: 'cobros', label: '3.2 Suscripciones y QR' },
            { id: 'expansion', label: '3.3 Expansión Ciudades/Países' },
            { id: 'b2b', label: '3.4 Ecosistema B2B y Packs' },
            { id: 'soporte', label: '3.5 Soporte y Moderación' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`min-h-[42px] rounded-full px-4 py-2 text-xs font-extrabold transition ${
                section === tab.id
                  ? 'bg-azure text-white'
                  : 'bg-white/10 text-white/85 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3.1 AUDITORÍA Y VERIFICACIÓN MULTIPERFIL */}
      {section === 'auditoria' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="display text-xl text-ink sm:text-2xl">
                3.1 Bandeja de Verificación: Médicos, Clínicas y Ambulancias
              </h2>
              <p className="mt-1 text-xs text-slate">
                Revisá matrículas médicas, resoluciones SEDES y habilitaciones sanitarias
                antes de otorgar la insignia verificada.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                {
                  id: 'doctors',
                  label: `Médicos (${doctors.length})`,
                  pending: doctors.filter((d) => !d.verified).length,
                },
                {
                  id: 'clinics',
                  label: `Clínicas (${clinics.length})`,
                  pending: clinics.filter((c) => c.verification_status === 'pending').length,
                },
                {
                  id: 'ambulances',
                  label: `Ambulancias (${ambulances.length})`,
                  pending: ambulances.filter((a) => a.verification_status === 'pending').length,
                },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAuditTab(t.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                    auditTab === t.id
                      ? 'bg-azure text-white'
                      : 'border border-ink/15 bg-[#F8FAFF] text-ink hover:bg-baby/30'
                  }`}
                >
                  <span>{t.label}</span>
                  {t.pending > 0 && (
                    <span className="rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold text-ink">
                      {t.pending}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {auditTab === 'doctors' && (
            <div className="mt-5 space-y-3">
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4 md:flex-row md:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="h-14 w-14 rounded-2xl object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-ink">{doc.name}</h3>
                        {doc.verified ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[11px] font-bold text-azure">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            Aprobado
                          </span>
                        ) : (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                            Pendiente de auditoría
                          </span>
                        )}
                        {doc.suspended && (
                          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-800">
                            Suspendido
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-azure">
                        {doc.specialty} · {doc.licenseNumber}
                      </p>
                      <p className="text-xs text-slate">
                        Zonas: {doc.zones.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectingDoctor(doc)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink"
                    >
                      <Eye className="h-3.5 w-3.5 text-azure" />
                      <span>Revisar Credenciales</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => adminVerifyDoctor(doc.id, true)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Aprobar y Otorgar Insignia</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        adminVerifyDoctor(
                          doc.id,
                          false,
                          'Foto de matrícula borrosa o requiere sello vigente'
                        );
                        window.open(
                          `https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            `Hola ${doc.name}, desde Auditoría Adomi te solicitamos reenviar una foto más nítida de tu Matrícula Profesional (${doc.licenseNumber}) para activar tu insignia azul.`
                          )}`,
                          '_blank',
                          'noopener,noreferrer'
                        );
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Solicitar Corrección</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {auditTab === 'clinics' && (
            <div className="mt-5 space-y-3">
              {clinics.map((cl) => (
                <div
                  key={cl.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4 md:flex-row md:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={cl.logo_url}
                      alt={cl.name}
                      className="h-14 w-14 rounded-2xl border border-ink/10 bg-white object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-ink">{cl.name}</h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            cl.verification_status === 'approved'
                              ? 'bg-[#EEF4FF] text-azure'
                              : cl.verification_status === 'rejected'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          <Building className="h-3 w-3" />
                          {cl.verification_status === 'approved'
                            ? 'Centro Verificado'
                            : cl.verification_status === 'rejected'
                              ? 'Observada'
                              : 'Pendiente SEDES'}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-azure">
                        {cl.clinic_type} · {cl.city} · Zona {cl.zone} · Hasta {cl.max_doctors_allowed} médicos
                      </p>
                      <p className="text-xs text-slate">
                        Doc SEDES: {cl.health_license_doc_url || 'Adjunto'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectingEntity({ type: 'clinic', data: cl })}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink"
                    >
                      <Eye className="h-3.5 w-3.5 text-azure" />
                      <span>Ver Habilitación SEDES</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        adminVerifyEntity({
                          entityType: 'clinic',
                          entityId: cl.id,
                          approved: true,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Aprobar Centro</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        adminVerifyEntity({
                          entityType: 'clinic',
                          entityId: cl.id,
                          approved: false,
                          reason: rejectionNote,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Rechazar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {auditTab === 'ambulances' && (
            <div className="mt-5 space-y-3">
              {ambulances.map((amb) => (
                <div
                  key={amb.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4 md:flex-row md:items-center"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={amb.logo_url}
                      alt={amb.company_name}
                      className="h-14 w-14 rounded-2xl border border-ink/10 bg-white object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-ink">
                          {amb.company_name}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            amb.verification_status === 'approved'
                              ? 'bg-[#EEF4FF] text-azure'
                              : amb.verification_status === 'rejected'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          <Ambulance className="h-3 w-3" />
                          {amb.verification_status === 'approved'
                            ? 'Habilitación Verificada'
                            : amb.verification_status === 'rejected'
                              ? 'Observada'
                              : 'Pendiente Auditoría'}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-azure">
                        {amb.city} · Tel: {amb.phone_emergency_direct} ·{' '}
                        {amb.unit_types.join(', ')}
                      </p>
                      <p className="text-xs text-slate">
                        Resolución: {amb.health_license_doc_url || 'Adjunta'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectingEntity({ type: 'ambulance', data: amb })}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink"
                    >
                      <Eye className="h-3.5 w-3.5 text-azure" />
                      <span>Revisar Permiso</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        adminVerifyEntity({
                          entityType: 'ambulance',
                          entityId: amb.id,
                          approved: true,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Aprobar Unidad</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        adminVerifyEntity({
                          entityType: 'ambulance',
                          entityId: amb.id,
                          approved: false,
                          reason: rejectionNote,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Rechazar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 3.2 GESTIÓN DE SUSCRIPCIONES Y COBROS */}
      {section === 'cobros' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="display text-xl text-ink sm:text-2xl">
            3.2 Control de Suscripciones, Pagos QR Simple y Vencimientos
          </h2>
          <p className="mt-1 text-xs text-slate">
            Validá transferencias QR, enviá alertas a 30/15/3 días y bajá perfiles
            vencidos automáticamente al plan gratuito.
          </p>

          <div className="mt-5 space-y-3">
            {subscriptionPayments.map((pay) => (
              <div
                key={pay.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4 md:flex-row md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-azure ring-1 ring-azure/20">
                      {pay.id} · {pay.method}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        pay.status === 'validated'
                          ? 'bg-emerald-50 text-emerald-700'
                          : pay.status === 'paused_free'
                            ? 'bg-slate/15 text-slate'
                            : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {pay.status === 'validated'
                        ? 'Pago validado'
                        : pay.status === 'paused_free'
                          ? 'Bajado a Plan Gratis'
                          : pay.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-ink">
                    {pay.doctorName}
                  </h3>
                  <p className="text-xs text-slate">
                    {pay.planName} ·{' '}
                    <strong className="text-ink tabular-nums">
                      {pay.currency} {pay.amount}
                    </strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adminHandleSubscription(pay.id, 'validate')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-extrabold text-white"
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>Validar Pago QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => adminHandleSubscription(pay.id, 'remind')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-azure/25 bg-white px-3.5 py-2 text-xs font-bold text-azure"
                  >
                    <Bell className="h-3.5 w-3.5" />
                    <span>Enviar Recordatorio</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => adminHandleSubscription(pay.id, 'pause')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900"
                  >
                    <PauseCircle className="h-3.5 w-3.5" />
                    <span>Pausar Perfil Vencido</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3.3 MOTOR DE EXPANSIÓN (CIUDADES Y PAÍSES) */}
      {section === 'expansion' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-7">
            <h2 className="display text-xl text-ink">
              3.3 Países, Ciudades, Zonas y Precios Locales Activos
            </h2>
            <div className="mt-4 space-y-3">
              {geoCatalog.map((country) => (
                <div
                  key={country.id}
                  className="rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-base font-extrabold text-ink">
                      <Globe2 className="h-4 w-4 text-azure" />
                      {country.country} ({country.currency})
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-azure">
                      Plan Fundador: {country.currencySymbol}{' '}
                      {country.founderAnnualPrice}/año · {country.paymentRail}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {country.cities.map((ct) => (
                      <div
                        key={ct.id}
                        className="rounded-xl bg-white p-3 text-xs ring-1 ring-ink/8"
                      >
                        <strong className="text-ink">{ct.name}:</strong>{' '}
                        <span className="text-slate">{ct.zones.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-5">
            <h2 className="display text-xl text-ink">
              Agregar Ciudad / País y Configurar Tarifa
            </h2>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">País</label>
                  <input
                    type="text"
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Moneda (Bs, PEN, CLP, USD)
                  </label>
                  <input
                    type="text"
                    value={newCurrency}
                    onChange={(e) => setNewCurrency(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Pasarela de cobro
                  </label>
                  <input
                    type="text"
                    value={newRail}
                    onChange={(e) => setNewRail(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-ink">
                    Suscripción anual local
                  </label>
                  <input
                    type="number"
                    value={newFounderPrice}
                    onChange={(e) => setNewFounderPrice(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Ciudad a habilitar
                </label>
                <input
                  type="text"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-ink/15 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Zonas / Barrios de cobertura (separados por coma)
                </label>
                <textarea
                  rows={2}
                  value={newZones}
                  onChange={(e) => setNewZones(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 p-3 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!newCity.trim() || !newCountry.trim()) return;
                  adminAddCityOrCountry({
                    countryName: newCountry,
                    currency: newCurrency,
                    paymentRail: newRail,
                    founderPrice: newFounderPrice,
                    cityName: newCity,
                    zonesCsv: newZones,
                  });
                }}
                className="btn-app-blue flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Agregar Ciudad / País al Sistema</span>
              </button>
            </div>
          </section>

          {/* Gestor de Planes por País y Rol (Clínicas y Ambulancias) */}
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-7">
            <h2 className="display text-xl text-ink">
              Gestor de Planes y Cupos (Clínicas, Ambulancias y Médicos)
            </h2>
            <p className="mt-1 text-xs text-slate">
              Ajustá precios anuales y límites de médicos vinculados por país sin tocar
              código.
            </p>
            <div className="mt-4 space-y-2.5">
              {entityPlans.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-azure ring-1 ring-azure/20">
                        {plan.target_role === 'clinic'
                          ? 'Clínica'
                          : plan.target_role === 'ambulance'
                            ? 'Ambulancia'
                            : 'Médico'}{' '}
                        · {plan.country_code}
                      </span>
                      <p className="text-sm font-extrabold text-ink">{plan.name}</p>
                    </div>
                    <p className="mt-0.5 text-xs text-slate">
                      Cupos de médicos:{' '}
                      {plan.doctor_slots_limit != null
                        ? `${plan.doctor_slots_limit} médicos`
                        : 'Individual / Unidad móvil'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-ink tabular-nums">
                      {plan.currency} {plan.annual_price}/año
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        adminSaveEntityPlan({
                          ...plan,
                          annual_price: plan.annual_price + 250,
                        })
                      }
                      className="rounded-full border border-azure/25 bg-white px-2.5 py-1 text-[11px] font-bold text-azure hover:bg-baby/20"
                    >
                      +250 {plan.currency}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-2.5 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4 sm:grid-cols-3">
              <select
                value={planTargetRole}
                onChange={(e) => setPlanTargetRole(e.target.value)}
                className="min-h-[40px] rounded-xl border border-ink/15 bg-white px-3 text-xs font-bold"
              >
                <option value="clinic">Rol: Clínica</option>
                <option value="ambulance">Rol: Ambulancia</option>
                <option value="doctor">Rol: Médico</option>
              </select>
              <input
                type="text"
                value={planCountryCode}
                onChange={(e) => setPlanCountryCode(e.target.value)}
                placeholder="País (BO, PE, CL)"
                className="min-h-[40px] rounded-xl border border-ink/15 bg-white px-3 text-xs"
              />
              <input
                type="text"
                value={planCurrency}
                onChange={(e) => setPlanCurrency(e.target.value)}
                placeholder="Moneda (Bs, USD)"
                className="min-h-[40px] rounded-xl border border-ink/15 bg-white px-3 text-xs"
              />
              <input
                type="text"
                value={planNameInput}
                onChange={(e) => setPlanNameInput(e.target.value)}
                placeholder="Nombre del plan (ej. Plan Red Regional)"
                className="min-h-[40px] rounded-xl border border-ink/15 bg-white px-3 text-xs sm:col-span-2"
              />
              <input
                type="number"
                value={planPriceInput}
                onChange={(e) => setPlanPriceInput(e.target.value)}
                placeholder="Precio anual"
                className="min-h-[40px] rounded-xl border border-ink/15 bg-white px-3 text-xs tabular-nums"
              />
              <input
                type="number"
                value={planSlotsInput}
                onChange={(e) => setPlanSlotsInput(e.target.value)}
                placeholder="Cupo médicos"
                className="min-h-[40px] rounded-xl border border-ink/15 bg-white px-3 text-xs tabular-nums"
              />
              <button
                type="button"
                onClick={() => {
                  if (!planNameInput.trim()) return;
                  adminSaveEntityPlan({
                    target_role: planTargetRole,
                    country_code: planCountryCode.toUpperCase(),
                    currency: planCurrency,
                    name: planNameInput.trim(),
                    annual_price: Number(planPriceInput) || 2000,
                    doctor_slots_limit:
                      planTargetRole === 'clinic' ? Number(planSlotsInput) || 5 : null,
                  });
                  setPlanNameInput('');
                }}
                className="btn-app-blue flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-4 text-xs font-extrabold text-white sm:col-span-2"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Guardar / Crear Plan Local</span>
              </button>
            </div>
          </section>

          {/* Textos Legales Editables */}
          <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)] lg:col-span-5">
            <h2 className="display flex items-center gap-2 text-xl text-ink">
              <FileText className="h-5 w-5 text-azure" />
              <span>Cláusulas Legales Editables</span>
            </h2>
            <p className="mt-1 text-xs text-slate">
              Editable para validación jurídica final por país sin modificar código.
            </p>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Banner Permanente Ambulancias
                </label>
                <textarea
                  rows={2}
                  value={emergencyTextInput}
                  onChange={(e) => setEmergencyTextInput(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Deslinde Paciente 1-Toque (Clínicas y Ambulancias)
                </label>
                <textarea
                  rows={3}
                  value={disclaimerTextInput}
                  onChange={(e) => setDisclaimerTextInput(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Contrato Electrónico Paso 3 · Clínicas
                </label>
                <textarea
                  rows={2}
                  value={clinicContractInput}
                  onChange={(e) => setClinicContractInput(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-ink">
                  Contrato Electrónico Paso 3 · Ambulancias
                </label>
                <textarea
                  rows={2}
                  value={ambulanceContractInput}
                  onChange={(e) => setAmbulanceContractInput(e.target.value)}
                  className="w-full rounded-xl border border-ink/15 p-2.5 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  adminUpdateLegalConfig({
                    ambulanceEmergencyBannerText: emergencyTextInput,
                    entityIntermediaryModalText: disclaimerTextInput,
                    clinicContractDeclaration: clinicContractInput,
                    ambulanceContractDeclaration: ambulanceContractInput,
                  })
                }
                className="btn-app-blue flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 text-xs font-extrabold text-white"
              >
                <Save className="h-4 w-4" />
                <span>Guardar Textos Legales</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* 3.4 ECOSISTEMA B2B (FARMACIAS, LABS Y PAQUETES FAMILIARES) */}
      {section === 'b2b' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-azure/15 bg-white p-5">
            <div>
              <h2 className="display text-xl text-ink">
                3.4 Aliados B2B (Farmacias Delivery, Labs en Casa y Packs)
              </h2>
              <p className="text-xs text-slate">
                Conectados directamente con el botón "Pedir a Farmacia Aliada" en la
                Carpeta del Paciente.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCommissionReport((s) => !s)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#EEF4FF] px-4 py-2 text-xs font-extrabold text-azure"
            >
              <BarChart3 className="h-4 w-4" />
              <span>
                {showCommissionReport
                  ? 'Ocultar Comisiones'
                  : 'Ver Reporte de Comisiones'}
              </span>
            </button>
          </div>

          {showCommissionReport && (
            <div className="grid gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold text-emerald-800">
                  Órdenes derivadas este mes
                </p>
                <p className="text-2xl font-extrabold text-ink tabular-nums">
                  {b2bAllies.reduce((acc, a) => acc + (a.activeOrders || 0), 0)} pedidos
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-800">
                  Comisión promedio B2B
                </p>
                <p className="text-2xl font-extrabold text-ink tabular-nums">10.0%</p>
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-800">
                  Packs familiares activos
                </p>
                <p className="text-2xl font-extrabold text-ink tabular-nums">
                  {familyPacks.length} planes publicados
                </p>
              </div>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Registrar Aliado Farmacia / Lab */}
            <section className="rounded-[2rem] border border-azure/15 bg-white p-6">
              <h3 className="text-base font-extrabold text-ink">
                Registrar Aliado (Farmacia / Laboratorio)
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <select
                  value={allyType}
                  onChange={(e) => setAllyType(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs font-bold"
                >
                  <option value="Farmacia">Farmacia con Delivery</option>
                  <option value="Laboratorio">Laboratorio a Domicilio</option>
                </select>
                <input
                  type="text"
                  value={allyCity}
                  onChange={(e) => setAllyCity(e.target.value)}
                  placeholder="Ciudad"
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs"
                />
                <input
                  type="text"
                  value={allyName}
                  onChange={(e) => setAllyName(e.target.value)}
                  placeholder="Nombre comercial (ej. Farmacia Santa María)"
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs sm:col-span-2"
                />
                <input
                  type="text"
                  value={allyEta}
                  onChange={(e) => setAllyEta(e.target.value)}
                  placeholder="Promesa de entrega"
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs sm:col-span-2"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!allyName.trim()) return;
                  adminAddB2bAlly({
                    type: allyType,
                    name: allyName.trim(),
                    cityName: allyCity,
                    deliveryEta: allyEta,
                    commissionPct: 10,
                  });
                  setAllyName('');
                }}
                className="btn-app-blue mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold text-white"
              >
                <Building className="h-3.5 w-3.5" />
                <span>Registrar Aliado</span>
              </button>

              <div className="mt-4 space-y-2">
                {b2bAllies.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-xl bg-[#F8FAFF] p-3 text-xs"
                  >
                    <span>
                      <strong>{a.name}</strong> ({a.type} · {a.cityName})
                    </span>
                    <span className="font-bold text-azure">{a.commissionPct}% B2B</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Crear Paquete Familiar */}
            <section className="rounded-[2rem] border border-azure/15 bg-white p-6">
              <h3 className="text-base font-extrabold text-ink">
                Crear Paquete Familiar / Corporativo
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={packName}
                  onChange={(e) => setPackName(e.target.value)}
                  placeholder="Ej. Pack Maternidad y Pediatría (5 visitas)"
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs sm:col-span-2"
                />
                <input
                  type="number"
                  value={packVisits}
                  onChange={(e) => setPackVisits(e.target.value)}
                  placeholder="Nº atenciones"
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs"
                />
                <input
                  type="number"
                  value={packPrice}
                  onChange={(e) => setPackPrice(e.target.value)}
                  placeholder="Precio Bs."
                  className="min-h-[42px] rounded-xl border border-ink/15 px-3 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!packName.trim()) return;
                  adminAddFamilyPack({
                    name: packName.trim(),
                    visitsCount: packVisits,
                    priceBs: packPrice,
                    regularPriceBs: Math.round(Number(packPrice) * 1.3),
                  });
                  setPackName('');
                }}
                className="btn-app-blue mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Crear Paquete Familiar</span>
              </button>

              <div className="mt-4 space-y-2">
                {familyPacks.map((pk) => (
                  <div
                    key={pk.id}
                    className="flex items-center justify-between rounded-xl bg-[#F8FAFF] p-3 text-xs"
                  >
                    <strong>{pk.name}</strong>
                    <span className="font-extrabold text-azure tabular-nums">
                      Bs. {pk.priceBs}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* 3.5 SOPORTE Y MODERACIÓN */}
      {section === 'soporte' && (
        <section className="rounded-[2rem] border border-azure/15 bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="display text-xl text-ink sm:text-2xl">
            3.5 Soporte al Paciente, Discrepancia de Tarifas y Moderación
          </h2>
          <div className="mt-5 space-y-3">
            {supportTickets.map((tk) => (
              <div
                key={tk.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/10 bg-[#F8FAFF] p-4 md:flex-row md:items-center"
              >
                <div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-azure">
                    {tk.id} · {tk.type} ({tk.status})
                  </span>
                  <h3 className="mt-1 text-sm font-extrabold text-ink">
                    Paciente: {tk.patientName} → Profesional: {tk.doctorName}
                  </h3>
                  <p className="text-xs text-slate">{tk.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      adminModerateTicket(tk.id, 'investigating');
                      showToast(`Investigando ticket ${tk.id}`);
                    }}
                    className="min-h-[38px] rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-bold text-ink"
                  >
                    Investigar Reporte
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      adminModerateTicket(tk.id, 'suspended', tk.doctorId)
                    }
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-rose-600 px-3.5 py-1.5 text-xs font-extrabold text-white"
                  >
                    <AlertOctagon className="h-3.5 w-3.5" />
                    <span>Suspender Cuenta</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => adminModerateTicket(tk.id, 'resolved')}
                    className="min-h-[38px] rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-extrabold text-white"
                  >
                    Resolver Ticket
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Modal de inspección de credenciales médicas */}
      {inspectingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-extrabold text-ink">
              Expediente de Verificación Profesional
            </h3>
            <div className="mt-3 space-y-2 rounded-2xl bg-[#F8FAFF] p-4 text-xs">
              <p>
                <strong>Profesional:</strong> {inspectingDoctor.name}
              </p>
              <p>
                <strong>Especialidad:</strong> {inspectingDoctor.specialty} (
                {inspectingDoctor.subspecialty})
              </p>
              <p>
                <strong>Matrícula Declarada:</strong>{' '}
                {inspectingDoctor.licenseNumber}
              </p>
              <p>
                <strong>Años de experiencia:</strong>{' '}
                {inspectingDoctor.experienceYears} años
              </p>
              <p>
                <strong>Declaración Jurada Firmada:</strong> Sí (Contrato
                Electrónico de Intermediación Adomi)
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setInspectingDoctor(null)}
                className="flex-1 rounded-full border border-ink/15 py-2.5 text-xs font-bold"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  adminVerifyDoctor(inspectingDoctor.id, true);
                  setInspectingDoctor(null);
                }}
                className="btn-app-blue flex-1 rounded-full py-2.5 text-xs font-extrabold text-white"
              >
                Aprobar Matrícula
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de inspección de Habilitación Sanitaria (Clínica / Ambulancia) */}
      {inspectingEntity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-extrabold text-ink">
              Auditoría Sanitaria ·{' '}
              {inspectingEntity.type === 'clinic'
                ? inspectingEntity.data.name
                : inspectingEntity.data.company_name}
            </h3>
            <div className="mt-3 space-y-2 rounded-2xl bg-[#F8FAFF] p-4 text-xs text-ink">
              <p>
                <strong>Tipo:</strong>{' '}
                {inspectingEntity.type === 'clinic'
                  ? inspectingEntity.data.clinic_type
                  : inspectingEntity.data.unit_types.join(' · ')}
              </p>
              <p>
                <strong>Ciudad / Cobertura:</strong> {inspectingEntity.data.city}{' '}
                {inspectingEntity.type === 'clinic'
                  ? `· Zona ${inspectingEntity.data.zone}`
                  : `· ${inspectingEntity.data.coverage_zones.join(', ')}`}
              </p>
              <p>
                <strong>Documento Sanitario (SEDES / Habilitación):</strong>{' '}
                <span className="font-bold text-azure">
                  {inspectingEntity.data.health_license_doc_url}
                </span>
              </p>
              {inspectingEntity.data.legal_rep_doc_url && (
                <p>
                  <strong>Respaldo Representación Legal:</strong>{' '}
                  {inspectingEntity.data.legal_rep_doc_url}
                </p>
              )}
              {inspectingEntity.data.contract_audit && (
                <p className="text-[11px] text-slate">
                  <strong>Sello Contrato Electrónico:</strong>{' '}
                  {inspectingEntity.data.contract_audit.accepted_at} · IP{' '}
                  {inspectingEntity.data.contract_audit.ip_address}
                </p>
              )}
              <div className="pt-2">
                <label className="mb-1 block font-bold text-ink">
                  Motivo en caso de rechazo / observación
                </label>
                <input
                  type="text"
                  value={rejectionNote}
                  onChange={(e) => setRejectionNote(e.target.value)}
                  className="min-h-[38px] w-full rounded-xl border border-ink/15 bg-white px-3 text-xs"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInspectingEntity(null)}
                className="flex-1 rounded-full border border-ink/15 py-2.5 text-xs font-bold"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  adminVerifyEntity({
                    entityType: inspectingEntity.type,
                    entityId: inspectingEntity.data.id,
                    approved: false,
                    reason: rejectionNote,
                  });
                  setInspectingEntity(null);
                }}
                className="flex-1 rounded-full border border-rose-200 bg-rose-50 py-2.5 text-xs font-extrabold text-rose-700"
              >
                Rechazar con Motivo
              </button>
              <button
                type="button"
                onClick={() => {
                  adminVerifyEntity({
                    entityType: inspectingEntity.type,
                    entityId: inspectingEntity.data.id,
                    approved: true,
                  });
                  setInspectingEntity(null);
                }}
                className="btn-app-blue flex-1 rounded-full py-2.5 text-xs font-extrabold text-white"
              >
                Aprobar y Verificar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
