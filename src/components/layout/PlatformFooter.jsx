import { ShieldCheck, Globe2, MessageCircle } from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';
import {
  PLATFORM_PHONE_DISPLAY,
  PLATFORM_WHATSAPP_NUMBER,
} from '../../data/platformData';
import { AdomiLogo } from '../brand/AdomiLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function PlatformFooter() {
  const {
    activeCountry,
    activeCity,
    setActiveModule,
    setPatientScreen,
    setDoctorViewMode,
    setClinicViewMode,
    setAmbulanceViewMode,
    openClinicsDirectory,
    openAmbulancesDirectory,
  } = usePlatform();

  return (
    <footer className="mt-12 border-t border-azure/15 bg-[#0B2846] text-white">
      <div className="mx-auto max-w-[1340px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <AdomiLogo dark idSuffix="footer" />
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-sky">
              Telemedicina & Atención Directa · {activeCountry.country}
            </p>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-white/75">
              Potencia tecnológica por dentro, simplicidad nivel WhatsApp por fuera.
              Conectamos pacientes con médicos verificados a domicilio, telemedicina y
              consultorio en {activeCity.name} y Latinoamérica.
            </p>
            <a
              href={`https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hola Adomi, necesito asistencia en la plataforma.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Mesa Central WhatsApp: {PLATFORM_PHONE_DISPLAY}</span>
            </a>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-baby">
              Módulos de Adomi
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModule('patient');
                    setPatientScreen('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Portal del Paciente (Buscador 3 toques)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModule('doctor');
                    setDoctorViewMode('onboarding');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Registro de Médicos (1.000 Bs/año QR Simple)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModule('doctor');
                    setDoctorViewMode('dashboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Escritorio del Médico + Recetas IA PDF
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    openClinicsDirectory();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Clínicas Privadas Verificadas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    openAmbulancesDirectory();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Ambulancias Privadas (Llamada 1 toque)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModule('clinic');
                    setClinicViewMode('dashboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Panel de Clínica (Equipo y Cupos)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModule('ambulance');
                    setAmbulanceViewMode('dashboard');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Panel de Ambulancia (Switch en vivo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModule('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white hover:underline"
                >
                  Torre de Control (Auditoría y Expansión)
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-baby">
              <ShieldCheck className="h-4 w-4" />
              Blindaje Jurídico e Higiene Clínica
            </h2>
            <p className="mt-3 text-[11.5px] leading-relaxed text-white/70">
              Adomi opera exclusivamente como plataforma tecnológica de
              intermediación y directorio verificado. No constituye un servicio de
              ambulancias ni atención de emergencias vitales (llame al{' '}
              {activeCountry.emergencyNumbers}). Los actos médicos, recetas y
              honorarios son responsabilidad exclusiva de cada profesional matriculado.
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-baby/90">
              <Globe2 className="h-3.5 w-3.5" />
              <span>
                PWA instalable · Moneda activa: {activeCountry.currency} (
                {activeCountry.paymentRail})
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-[11px] text-white/60 sm:flex-row">
          <p>© {CURRENT_YEAR} Adomi · Médicos a Domicilio · Telemedicina & Atención Directa</p>
          <p className="font-extrabold uppercase tracking-[0.14em] text-white/80">
            Desarrollado por Lextech Global
          </p>
        </div>
      </div>
    </footer>
  );
}
