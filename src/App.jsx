import { MotionConfig } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PlatformProvider } from './context/PlatformContext';
import { usePlatform } from './context/usePlatform';
import { TopHeader, EmergencyBanner } from './components/layout/TopHeader';
import { PlatformFooter } from './components/layout/PlatformFooter';
import { GlobalModals } from './components/modals/GlobalModals';
import { PatientHome } from './components/patient/PatientHome';
import { SpecialistRadar } from './components/patient/SpecialistRadar';
import { DoctorProfileView } from './components/patient/DoctorProfileView';
import { PatientHealthFolder } from './components/patient/PatientHealthFolder';
import { DoctorOnboardingWizard } from './components/doctor/DoctorOnboardingWizard';
import { DoctorPortal } from './components/doctor/DoctorPortal';
import { AdminControlTower } from './components/admin/AdminControlTower';

function MainShell() {
  const {
    activeModule,
    patientScreen,
    doctorViewMode,
    toastMessage,
  } = usePlatform();

  return (
    <div className="flex min-h-screen flex-col bg-[#EEF2FA] text-ink">
      {/* Banner Permanente de Alerta Legal de Emergencias (Módulo 4 + Portada/Resultados) */}
      <EmergencyBanner />

      {/* Barra Superior con Selector de Ciudad GPS, Google 1 Clic y Accesos */}
      <TopHeader />

      {/* Contenido Principal por Módulo */}
      <main id="contenido" className="flex-1">
        {activeModule === 'patient' && (
          <>
            {patientScreen === 'home' && <PatientHome />}
            {patientScreen === 'radar' && <SpecialistRadar />}
            {patientScreen === 'profile' && <DoctorProfileView />}
            {patientScreen === 'folder' && <PatientHealthFolder />}
          </>
        )}

        {activeModule === 'doctor' && (
          <>
            {doctorViewMode === 'onboarding' ? (
              <DoctorOnboardingWizard />
            ) : (
              <DoctorPortal />
            )}
          </>
        )}

        {activeModule === 'admin' && <AdminControlTower />}
      </main>

      <PlatformFooter />
      <GlobalModals />

      {/* Notificación flotante accesible */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-4 z-50 flex max-w-sm items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-xs font-extrabold text-white shadow-2xl ring-1 ring-white/15"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PlatformProvider>
        <MainShell />
      </PlatformProvider>
    </MotionConfig>
  );
}
