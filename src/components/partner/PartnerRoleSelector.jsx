import {
  Stethoscope,
  Building2,
  Siren,
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
} from 'lucide-react';
import { usePlatform } from '../../context/usePlatform';

export function PartnerRoleSelector() {
  const {
    activeCountry,
    entityPlans,
    setActiveModule,
    setDoctorViewMode,
    setClinicViewMode,
    setAmbulanceViewMode,
    pushRouteSilently,
  } = usePlatform();

  const clinicCentroPlan = entityPlans.find((p) => p.id === 'bo-clinic-centro');
  const ambulancePlan = entityPlans.find((p) => p.target_role === 'ambulance');

  const cards = [
    {
      id: 'doctor',
      title: 'Médico o Profesional Independiente',
      badge: `Desde 0 ${activeCountry.currency} · Plan Fundador ${activeCountry.founderAnnualPrice} ${activeCountry.currency}/año`,
      description:
        'Atendé visitas a domicilio, telemedicina o consultorio recibiendo pacientes verificados directo en tu WhatsApp.',
      bullets: [
        'Interruptor en vivo "Disponible a Domicilio AHORA"',
        'Emisor veloz de Recetas PDF con dictado IA',
        'Termómetro mensual de retorno y 0% comisión por consulta',
      ],
      icon: Stethoscope,
      accent: 'border-azure/25 bg-white hover:border-azure',
      iconBg: 'bg-[#EEF4FF] text-azure',
      onRegister: () => {
        setActiveModule('doctor');
        setDoctorViewMode('onboarding');
        pushRouteSilently('/');
      },
      onDashboard: () => {
        setActiveModule('doctor');
        setDoctorViewMode('dashboard');
        pushRouteSilently('/');
      },
    },
    {
      id: 'clinic',
      title: 'Clínica Privada o Centro Médico',
      badge: `Desde ${clinicCentroPlan?.annual_price || 3000} ${activeCountry.currency}/año · Hasta 5 o 10 médicos`,
      description:
        'Posicioná tu policlínico, clínica 24h o centro de diagnóstico con recepción conectada a WhatsApp y equipo médico vinculado.',
      bullets: [
        'Sello institucional "Centro Verificado SEDES"',
        'Vinculación de especialistas de planta con tráfico cruzado',
        'Filtros destacados: Laboratorio, Rayos X, Ecografía, Guardia 24h',
      ],
      icon: Building2,
      accent: 'border-sky/35 bg-white hover:border-[#0097DB]',
      iconBg: 'bg-sky/15 text-[#0097DB]',
      onRegister: () => {
        setActiveModule('clinic');
        setClinicViewMode('onboarding');
        pushRouteSilently('/panel-clinica');
      },
      onDashboard: () => {
        setActiveModule('clinic');
        setClinicViewMode('dashboard');
        pushRouteSilently('/panel-clinica');
      },
    },
    {
      id: 'ambulance',
      title: 'Empresa de Ambulancias Privadas',
      badge: `${ambulancePlan?.annual_price || 2000} ${activeCountry.currency}/año · Llamada directa 1 toque`,
      description:
        'Recibí llamadas inmediatas para unidades SVB / UTI Móvil, traslados programados y derivaciones directas de médicos a domicilio.',
      bullets: [
        'Botón primario de Llamada Directa sin demoras por chat',
        'Interruptor en vivo "Unidad Disponible AHORA" en tu ciudad',
        'Integración directa en "Ambulancias Aliadas" del Panel Médico',
      ],
      icon: Siren,
      accent: 'border-rose-300 bg-white hover:border-rose-600',
      iconBg: 'bg-rose-50 text-rose-600',
      onRegister: () => {
        setActiveModule('ambulance');
        setAmbulanceViewMode('onboarding');
        pushRouteSilently('/panel-ambulancia');
      },
      onDashboard: () => {
        setActiveModule('ambulance');
        setAmbulanceViewMode('dashboard');
        pushRouteSilently('/panel-ambulancia');
      },
    },
  ];

  return (
    <div className="mx-auto max-w-[1240px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-azure/15 bg-white p-6 text-center shadow-[var(--shadow-card)] sm:p-8">
        <span className="inline-block rounded-full bg-[#EEF4FF] px-3.5 py-1 text-xs font-extrabold text-azure">
          Ecosistema de Salud Verificado Adomi · Acceso en 1 clic con Google
        </span>
        <h1 className="display mt-2.5 text-2xl text-ink sm:text-4xl">
          ¿Cómo querés sumarte hoy a Adomi?
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate sm:text-base">
          Elegí tu perfil para iniciar el alta guiada en 3 pasos o ingresar a tu panel
          operativo. Sin comisiones por paciente atendido.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.id}
              className={`flex flex-col justify-between rounded-[2rem] border-2 p-6 shadow-[var(--shadow-card)] transition ${card.accent}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-[#F4F8FF] px-3 py-1 text-[11px] font-extrabold text-ink">
                    {card.badge}
                  </span>
                </div>

                <h2 className="display mt-4 text-xl text-ink">{card.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate sm:text-sm">
                  {card.description}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-ink-soft">
                  {card.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2 border-t border-ink/8 pt-4">
                <button
                  type="button"
                  onClick={card.onRegister}
                  className="btn-app-blue flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold text-white sm:text-sm"
                >
                  <span>Registrar con Google (3 pasos)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={card.onDashboard}
                  className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-ink/12 bg-[#F8FAFF] px-4 py-2 text-xs font-extrabold text-ink transition hover:bg-[#EEF4FF]"
                >
                  <LayoutDashboard className="h-3.5 w-3.5 text-azure" />
                  <span>Ya tengo cuenta → Abrir Panel</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
