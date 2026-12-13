import {
  MapPin,
  Stethoscope,
  FolderHeart,
  ShieldAlert,
  LayoutDashboard,
  ChevronDown,
  LogOut,
  UserPlus,
  PhoneCall,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import { AdomiLogo } from '../brand/AdomiLogo';

export function EmergencyBanner() {
  const { activeCountry } = usePlatform();
  const emergencyPhone = activeCountry?.emergencyNumbers || '160 / 911';

  return (
    <div
      role="region"
      aria-label="Aviso legal de emergencias médicas"
      className="border-b border-amber-300/70 bg-amber-50 px-4 py-2 text-ink"
    >
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-2 text-[12px] sm:text-[13px]">
        <p className="flex items-center gap-2 font-semibold text-amber-950">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>¿Emergencia con riesgo de vida?</strong> Llamá al{' '}
            <strong className="underline">{emergencyPhone}</strong> o acudí a emergencias.
            Adomi conecta consultas programadas y a domicilio.
          </span>
        </p>
        <a
          href="tel:160"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-[11.5px] font-bold text-white transition hover:bg-amber-700"
        >
          <PhoneCall className="h-3 w-3" />
          <span>Llamar 160</span>
        </a>
      </div>
    </div>
  );
}

export function TopHeader() {
  const {
    activeModule,
    setActiveModule,
    patientScreen,
    setPatientScreen,
    setDoctorViewMode,
    activeCity,
    activeCountry,
    setCityModalOpen,
    currentUser,
    setAuthModalState,
    signOutGoogle,
    openHealthFolder,
    openPartnerSelector,
    pushRouteSilently,
    prescriptions,
    whatsappLeads,
    doctors,
    clinics,
    ambulances,
  } = usePlatform();

  const pendingAuditsCount =
    doctors.filter((d) => d.pendingAudit).length +
    clinics.filter((c) => c.verification_status === 'pending').length +
    ambulances.filter((a) => a.verification_status === 'pending').length;

  return (
    <header className="sticky top-0 z-40 border-b border-azure/15 bg-white/95 shadow-[0_6px_24px_-16px_rgba(19,34,56,0.2)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1340px] flex-col gap-2 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Fila 1 en móvil: Logo Adomi + Mi Ciudad + Cuenta Google */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={() => {
                setActiveModule('patient');
                setPatientScreen('home');
                pushRouteSilently('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group shrink-0 text-left"
              aria-label="Inicio Adomi — Médicos a Domicilio"
            >
              <AdomiLogo compactMobile idSuffix="header" />
            </button>

            {/* Selector automático / editable de ciudad */}
              <button
              type="button"
              onClick={() => setCityModalOpen(true)}
              className="inline-flex min-h-[38px] shrink items-center gap-1 rounded-full border border-azure/20 bg-[#F2F6FF] px-2.5 py-1.5 text-[12px] font-bold text-ink transition hover:border-azure hover:bg-[#E4EDFD] sm:min-h-[40px] sm:gap-1.5 sm:px-3.5"
              aria-label="Cambiar ciudad o país"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-azure" />
              <span className="whitespace-nowrap">
                {activeCity?.name}
              </span>
              <span className="hidden text-[11px] font-semibold text-slate md:inline">
                · {activeCountry?.currencySymbol}
              </span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate" />
            </button>
          </div>

          {/* Cuenta Google en móvil visible arriba a la derecha */}
          <div className="lg:hidden">
            {currentUser ? (
              <div className="flex items-center gap-1 rounded-full border border-azure/20 bg-[#F4F8FF] py-1 pl-1 pr-2">
                <img
                  src={currentUser.photo}
                  alt={currentUser.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <button
                  type="button"
                  onClick={signOutGoogle}
                  className="flex h-7 w-7 items-center justify-center rounded-full text-slate hover:text-red-600"
                  aria-label="Cerrar sesión"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setAuthModalState({
                    open: true,
                    reason: 'Ingresá en 1 clic con Google sin contraseñas.',
                    suggestedRole: activeModule === 'doctor' ? 'doctor' : 'patient',
                  })
                }
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-[11.5px] font-extrabold text-ink shadow-2xs"
              >
                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.54-5.17 3.54-8.97z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                </svg>
                <span>Entrar</span>
              </button>
            )}
          </div>
        </div>

        {/* Fila 2 en móvil (flex-wrap limpio sin recortes) / Derecha en desktop */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              openHealthFolder();
              pushRouteSilently('/carpeta');
            }}
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition sm:px-3.5 sm:text-[12px] ${
              activeModule === 'patient' && patientScreen === 'folder'
                ? 'bg-azure text-white'
                : 'border border-azure/15 bg-white text-ink hover:bg-[#F2F6FF]'
            }`}
          >
            <FolderHeart
              className="h-4 w-4 shrink-0 text-azure"
              style={
                activeModule === 'patient' && patientScreen === 'folder'
                  ? { color: '#fff' }
                  : undefined
              }
            />
            <span>Mi Carpeta</span>
            <span className="rounded-full bg-[#E4EDFD] px-1.5 py-0.5 text-[10.5px] font-extrabold text-azure tabular-nums">
              {prescriptions.length + whatsappLeads.length}
            </span>
          </button>

          <button
            type="button"
            onClick={openPartnerSelector}
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition sm:px-3.5 sm:text-[12px] ${
              activeModule === 'partner-select' ||
              activeModule === 'doctor' ||
              activeModule === 'clinic' ||
              activeModule === 'ambulance'
                ? 'bg-ink text-white'
                : 'border border-azure/25 bg-[#EEF4FF] text-azure hover:bg-[#DCE8FD]'
            }`}
          >
            <UserPlus className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">Uníte</span>
            <span className="hidden sm:inline">
              ¿Sos médico, clínica o ambulancia? Uníte
            </span>
          </button>

          {activeModule !== 'doctor' && (
            <button
              type="button"
              onClick={() => {
                setActiveModule('doctor');
                setDoctorViewMode('dashboard');
                pushRouteSilently('/panel-medico');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hidden min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3.5 py-1.5 text-[12px] font-bold text-ink-soft transition hover:border-azure hover:text-azure xl:inline-flex"
            >
              <Stethoscope className="h-3.5 w-3.5 text-azure" />
              <span>Panel Médico</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setActiveModule('admin');
              pushRouteSilently('/admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-bold transition sm:px-3 sm:text-[12px] ${
              activeModule === 'admin'
                ? 'bg-ink text-white'
                : 'border border-ink/12 bg-white text-slate hover:border-ink/30 hover:text-ink'
            }`}
            title="Abrir Torre de Control (Administración)"
          >
            <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
            <span>Torre Control</span>
            {pendingAuditsCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-extrabold text-white">
                {pendingAuditsCount}
              </span>
            )}
          </button>

          {/* Entrar con Google (Desktop) */}
          <div className="hidden lg:block">
            {currentUser ? (
              <div className="flex items-center gap-1.5 rounded-full border border-azure/20 bg-[#F4F8FF] py-1 pl-1.5 pr-2.5">
                <img
                  src={currentUser.photo}
                  alt={currentUser.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span className="max-w-[110px] truncate text-[12px] font-bold text-ink">
                  {currentUser.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={signOutGoogle}
                  className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full text-slate transition hover:bg-white hover:text-red-600"
                  aria-label="Cerrar sesión"
                  title="Cerrar sesión"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setAuthModalState({
                    open: true,
                    reason: 'Ingresá en 1 clic sin contraseñas ni formularios largos.',
                    suggestedRole: activeModule === 'doctor' ? 'doctor' : 'patient',
                  })
                }
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-[12.5px] font-extrabold text-ink shadow-2xs transition hover:border-azure hover:bg-[#F8FAFF]"
              >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.54-5.17 3.54-8.97z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
                </svg>
                <span>Entrar con Google</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
