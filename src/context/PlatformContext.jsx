import { useState, useEffect, useMemo, useCallback } from 'react';
import { PlatformContext } from './usePlatform';
import {
  INITIAL_GEO_CATALOG,
  INITIAL_DOCTORS,
  INITIAL_FAMILY_PACKS,
  INITIAL_B2B_ALLIES,
  INITIAL_PRESCRIPTIONS,
  INITIAL_SUBSCRIPTION_PAYMENTS,
  INITIAL_SUPPORT_TICKETS,
  PLATFORM_WHATSAPP_NUMBER,
  MODALITIES,
} from '../data/platformData';

const STORAGE_KEY = 'adomi_master_system_v3';

const DEFAULT_WHATSAPP_LEADS = [
  {
    id: 'WA-882',
    doctorId: 'dra-valeria-mendoza',
    doctorName: 'Dra. Valeria Mendoza Quispe',
    doctorSpecialty: 'Medicina General',
    doctorPhoto: '/images/doctora-valeria.jpg',
    patientName: 'Mariana Quiroga',
    modality: 'domicilio',
    modalityLabel: 'A Domicilio',
    cityName: 'Cochabamba',
    zone: 'Zona Norte',
    symptom: 'Fiebre y dolor de garganta',
    createdAt: '2026-12-12T20:10:00Z',
    dateLabel: 'Ayer · 20:10',
    canRate: true,
    rated: false,
  },
];

const DEFAULT_APPOINTMENTS = [
  {
    id: 'APT-501',
    doctorId: 'dra-valeria-mendoza',
    doctorName: 'Dra. Valeria Mendoza Quispe',
    doctorSpecialty: 'Medicina General',
    patientName: 'Carlos Villarroel',
    patientPhone: '76264631',
    modality: 'domicilio',
    modalityLabel: 'A Domicilio',
    zone: 'Cala Cala · Av. América #482',
    dateIso: '2026-12-13',
    dateLabel: 'Hoy',
    time: '16:30',
    price: 250,
    status: 'confirmed',
  },
  {
    id: 'APT-502',
    doctorId: 'dra-valeria-mendoza',
    doctorName: 'Dra. Valeria Mendoza Quispe',
    doctorSpecialty: 'Medicina General',
    patientName: 'Elena Morales',
    patientPhone: '76264631',
    modality: 'telemedicina',
    modalityLabel: 'Telemedicina',
    zone: 'Videoconsulta Google Meet',
    dateIso: '2026-12-13',
    dateLabel: 'Hoy',
    time: '18:30',
    price: 110,
    status: 'pending',
  },
];

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function PlatformProvider({ children }) {
  const saved = useMemo(() => loadPersistedState(), []);

  // Rol / Módulo activo: 'patient' | 'doctor' | 'admin'
  const [activeModule, setActiveModule] = useState(saved?.activeModule || 'patient');

  // Navegación Módulo 1 (Paciente): 'home' | 'radar' | 'profile' | 'folder'
  const [patientScreen, setPatientScreen] = useState('home');
  const [selectedDoctorId, setSelectedDoctorId] = useState(
    saved?.selectedDoctorId || INITIAL_DOCTORS[0].id
  );

  // Navegación Módulo 2 (Médico): 'dashboard' | 'onboarding'
  const [doctorViewMode, setDoctorViewMode] = useState('dashboard');
  const [doctorTab, setDoctorTab] = useState('inicio'); // 'inicio' | 'agenda' | 'perfil' | 'suscripcion'
  const [activeDoctorAccountId, setActiveDoctorAccountId] = useState(
    saved?.activeDoctorAccountId || INITIAL_DOCTORS[0].id
  );

  // Geografía activa País > Ciudad > Zona
  const [geoCatalog, setGeoCatalog] = useState(saved?.geoCatalog || INITIAL_GEO_CATALOG);
  const [activeCountryId, setActiveCountryId] = useState(saved?.activeCountryId || 'bo');
  const [activeCityId, setActiveCityId] = useState(saved?.activeCityId || 'cbba');
  const [activeZone, setActiveZone] = useState(saved?.activeZone || 'Todas las zonas');

  // Filtros del Buscador / Radar
  const [searchModality, setSearchModality] = useState('domicilio');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialtyFilter, setSelectedSpecialtyFilter] = useState('');
  const [radarFilters, setRadarFilters] = useState({
    availableToday: false,
    comesToMyZone: false,
    verifiedOnly: false,
    sortBy: 'closest', // 'closest' | 'rating' | 'price'
    viewMode: 'list', // 'list' | 'map'
  });

  // Usuario autenticado 1 clic Google
  const [currentUser, setCurrentUser] = useState(saved?.currentUser || null);
  const [legalIntermediaryAccepted, setLegalIntermediaryAccepted] = useState(
    saved?.legalIntermediaryAccepted || false
  );
  const [favoriteDoctorIds, setFavoriteDoctorIds] = useState(
    saved?.favoriteDoctorIds || ['dra-valeria-mendoza', 'dra-camila-arce']
  );

  // Datos vivos del ecosistema
  const [doctors, setDoctors] = useState(saved?.doctors || INITIAL_DOCTORS);
  const [familyPacks, setFamilyPacks] = useState(saved?.familyPacks || INITIAL_FAMILY_PACKS);
  const [b2bAllies, setB2bAllies] = useState(saved?.b2bAllies || INITIAL_B2B_ALLIES);
  const [prescriptions, setPrescriptions] = useState(
    saved?.prescriptions || INITIAL_PRESCRIPTIONS
  );
  const [subscriptionPayments, setSubscriptionPayments] = useState(
    saved?.subscriptionPayments || INITIAL_SUBSCRIPTION_PAYMENTS
  );
  const [supportTickets, setSupportTickets] = useState(
    saved?.supportTickets || INITIAL_SUPPORT_TICKETS
  );

  // Historial de contactos WhatsApp rastreados y reservas
  const [whatsappLeads, setWhatsappLeads] = useState(
    saved?.whatsappLeads || DEFAULT_WHATSAPP_LEADS
  );

  const [appointments, setAppointments] = useState(
    saved?.appointments || DEFAULT_APPOINTMENTS
  );

  // Modales globales
  const [authModalState, setAuthModalState] = useState({
    open: false,
    reason: '',
    suggestedRole: 'patient',
  });
  const [pendingPostAuthAction, setPendingPostAuthAction] = useState(null);
  const [whatsappDispatchModal, setWhatsappDispatchModal] = useState(null);
  const [bookingModalDoctor, setBookingModalDoctor] = useState(null);
  const [familyPacksModalOpen, setFamilyPacksModalOpen] = useState(false);
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [qrPaymentModal, setQrPaymentModal] = useState(null);
  const [pharmacyOrderRx, setPharmacyOrderRx] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = useCallback((text) => {
    setToastMessage(text);
    setTimeout(() => {
      setToastMessage((curr) => (curr === text ? null : curr));
    }, 3600);
  }, []);

  // Persistencia automática en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activeModule,
          selectedDoctorId,
          activeDoctorAccountId,
          geoCatalog,
          activeCountryId,
          activeCityId,
          activeZone,
          currentUser,
          legalIntermediaryAccepted,
          favoriteDoctorIds,
          doctors,
          familyPacks,
          b2bAllies,
          prescriptions,
          subscriptionPayments,
          supportTickets,
          whatsappLeads,
          appointments,
        })
      );
    } catch {
      // Ignorar límites de almacenamiento
    }
  }, [
    activeModule,
    selectedDoctorId,
    activeDoctorAccountId,
    geoCatalog,
    activeCountryId,
    activeCityId,
    activeZone,
    currentUser,
    legalIntermediaryAccepted,
    favoriteDoctorIds,
    doctors,
    familyPacks,
    b2bAllies,
    prescriptions,
    subscriptionPayments,
    supportTickets,
    whatsappLeads,
    appointments,
  ]);

  const activeCountry = useMemo(
    () => geoCatalog.find((c) => c.id === activeCountryId) || geoCatalog[0],
    [geoCatalog, activeCountryId]
  );

  const activeCity = useMemo(
    () =>
      activeCountry.cities.find((ct) => ct.id === activeCityId) ||
      activeCountry.cities[0],
    [activeCountry, activeCityId]
  );

  const selectCountryAndCity = useCallback((countryId, cityId) => {
    setActiveCountryId(countryId);
    setActiveCityId(cityId);
    setActiveZone('Todas las zonas');
  }, []);

  const detectGpsCity = useCallback(() => {
    setActiveCountryId('bo');
    setActiveCityId('cbba');
    setActiveZone('Cala Cala');
    showToast('Ubicación GPS detectada: Cochabamba · Cala Cala');
  }, [showToast]);

  // Autenticación Google en 1 clic
  const requireGoogleAuth = useCallback(
    (reason, actionAfterLogin, suggestedRole = 'patient') => {
      if (currentUser) {
        actionAfterLogin?.(currentUser);
        return;
      }
      setPendingPostAuthAction(() => actionAfterLogin || null);
      setAuthModalState({ open: true, reason, suggestedRole });
    },
    [currentUser]
  );

  const completeGoogleLogin = useCallback(
    (profile) => {
      const userObj = {
        id: profile.id || `usr-${Date.now()}`,
        name: profile.name,
        email: profile.email,
        photo: profile.photo || '/images/doctora-valeria.jpg',
        role: profile.role || 'patient',
      };
      setCurrentUser(userObj);
      setAuthModalState({ open: false, reason: '', suggestedRole: 'patient' });
      showToast(`Sesión iniciada con Google como ${userObj.name}`);

      if (pendingPostAuthAction) {
        const fn = pendingPostAuthAction;
        setPendingPostAuthAction(null);
        setTimeout(() => fn(userObj), 60);
      }
    },
    [pendingPostAuthAction, showToast]
  );

  const signOutGoogle = useCallback(() => {
    setCurrentUser(null);
    showToast('Sesión cerrada correctamente');
  }, [showToast]);

  // Navegación del Portal Paciente
  const openDoctorProfile = useCallback((doctorId) => {
    setSelectedDoctorId(doctorId);
    setActiveModule('patient');
    setPatientScreen('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const runGuidedSearch = useCallback(
    ({ modality, query, zone, specialty } = {}) => {
      if (modality) setSearchModality(modality);
      if (query !== undefined) setSearchQuery(query);
      if (zone !== undefined) setActiveZone(zone);
      if (specialty !== undefined) setSelectedSpecialtyFilter(specialty);
      setActiveModule('patient');
      setPatientScreen('radar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const openHealthFolder = useCallback(() => {
    requireGoogleAuth(
      'Ingresá con Google en 1 clic para ver tus médicos contactados, favoritos y recetas PDF.',
      () => {
        setActiveModule('patient');
        setPatientScreen('folder');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      'patient'
    );
  }, [requireGoogleAuth]);

  const toggleFavoriteDoctor = useCallback(
    (doctorId) => {
      requireGoogleAuth(
        'Iniciá sesión con Google en 1 clic para guardar a tus médicos de confianza.',
        () => {
          setFavoriteDoctorIds((prev) => {
            const exists = prev.includes(doctorId);
            showToast(
              exists
                ? 'Médico quitado de tus favoritos'
                : 'Médico guardado en tu Carpeta de Salud'
            );
            return exists ? prev.filter((id) => id !== doctorId) : [...prev, doctorId];
          });
        },
        'patient'
      );
    },
    [requireGoogleAuth, showToast]
  );

  // Motor de WhatsApp Rastreado + Blindaje Jurídico (Principio 1.5 & Módulo 4)
  const initiateTrackedWhatsApp = useCallback(
    (doctor, customModality, customZone) => {
      const chosenModality =
        customModality ||
        (doctor.modalities.includes(searchModality)
          ? searchModality
          : doctor.modalities[0] || 'domicilio');
      const chosenZone =
        customZone && customZone !== 'Todas las zonas'
          ? customZone
          : activeZone !== 'Todas las zonas'
            ? activeZone
            : doctor.zones[0] || activeCity.name;

      requireGoogleAuth(
        'Continuá con Google en 1 clic para registrar tu solicitud y abrir el WhatsApp verificado del profesional.',
        (loggedUser) => {
          setWhatsappDispatchModal({
            doctor,
            modality: chosenModality,
            zone: chosenZone,
            cityName: activeCity.name,
            userName: loggedUser?.name || currentUser?.name || 'Paciente',
          });
        },
        'patient'
      );
    },
    [searchModality, activeZone, activeCity, requireGoogleAuth, currentUser]
  );

  const confirmAndLaunchWhatsApp = useCallback(
    ({ doctor, modality, zone, cityName, symptomNote }) => {
      setLegalIntermediaryAccepted(true);

      const modalityObj = MODALITIES.find((m) => m.id === modality) || MODALITIES[0];
      const leadId = `WA-${Math.floor(1000 + Math.random() * 9000)}`;
      const newLead = {
        id: leadId,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        doctorPhoto: doctor.photo,
        patientName: currentUser?.name || 'Paciente Google',
        modality,
        modalityLabel: modalityObj.label,
        cityName,
        zone,
        symptom: symptomNote || searchQuery || doctor.specialty,
        createdAt: new Date().toISOString(),
        dateLabel: 'Hoy · Recién contactado',
        canRate: true,
        rated: false,
      };

      setWhatsappLeads((prev) => [newLead, ...prev]);
      setDoctors((prev) =>
        prev.map((d) =>
          d.id === doctor.id
            ? { ...d, monthlyWhatsappClicks: (d.monthlyWhatsappClicks || 0) + 1 }
            : d
        )
      );

      const textMsg = `Hola ${doctor.name}, le escribo desde Adomi (Ref. ${leadId}). Necesito atención ${modalityObj.label} en la zona ${zone}, ${cityName}.${
        symptomNote ? ` Motivo: ${symptomNote}.` : ''
      }`;
      const waUrl = `https://wa.me/${PLATFORM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
        textMsg
      )}`;

      setWhatsappDispatchModal(null);
      showToast(`Contacto ${leadId} registrado · Abriendo WhatsApp...`);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    },
    [currentUser, searchQuery, showToast]
  );

  // Reserva sincronizada en Agenda Inteligente
  const createAppointmentBooking = useCallback(
    ({ doctor, modality, zone, dateIso, dateLabel, time, price }) => {
      const modalityObj = MODALITIES.find((m) => m.id === modality) || MODALITIES[0];
      const apt = {
        id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        doctorPhoto: doctor.photo,
        patientName: currentUser?.name || 'Paciente Adomi',
        patientPhone: '76264631',
        modality,
        modalityLabel: modalityObj.label,
        zone,
        dateIso,
        dateLabel,
        time,
        price,
        status: 'confirmed',
      };
      setAppointments((prev) => [apt, ...prev]);
      setDoctors((prev) =>
        prev.map((d) =>
          d.id === doctor.id
            ? { ...d, monthlyBookings: (d.monthlyBookings || 0) + 1 }
            : d
        )
      );
      showToast(`Horario reservado con ${doctor.name} (${dateLabel} · ${time})`);
      return apt;
    },
    [currentUser, showToast]
  );

  // Calificación post-atención verificada (Pantalla 1.4 -> Pantalla 1.3)
  const submitVerifiedReview = useCallback(
    ({ leadId, doctorId, rating, comment, modalityLabel }) => {
      const reviewObj = {
        id: `rv-${Date.now()}`,
        patientName: currentUser?.name || 'Paciente Verificado',
        date: 'Hoy · Atención verificada',
        modality: modalityLabel || 'A Domicilio',
        rating,
        comment,
      };
      setDoctors((prev) =>
        prev.map((d) => {
          if (d.id !== doctorId) return d;
          const nextCount = (d.reviewsCount || 0) + 1;
          const nextRating = Number(
            (((d.rating || 4.9) * (d.reviewsCount || 1) + rating) / nextCount).toFixed(1)
          );
          return {
            ...d,
            rating: nextRating,
            reviewsCount: nextCount,
            reviews: [reviewObj, ...(d.reviews || [])],
          };
        })
      );
      setWhatsappLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, rated: true } : l))
      );
      showToast('Gracias. Tu reseña verificada ya es pública en el perfil del médico.');
    },
    [currentUser, showToast]
  );

  // Acciones del Módulo 2: Panel del Médico
  const toggleDoctorMasterSwitch = useCallback(
    (doctorId, availableNow, availableBlock = '4 h') => {
      setDoctors((prev) =>
        prev.map((d) =>
          d.id === doctorId
            ? {
                ...d,
                availableNow,
                availableBlock,
                statusText: availableNow
                  ? `Disponible a domicilio AHORA (bloque ${availableBlock})`
                  : 'Agenda abierta para reservas programadas',
              }
            : d
        )
      );
      showToast(
        availableNow
          ? `Interruptor activo: ya aparecés en "Disponibles a Domicilio Ahora" (${availableBlock})`
          : 'Disponibilidad inmediata pausada'
      );
    },
    [showToast]
  );

  const registerNewDoctorOnboarding = useCallback(
    (newDocPayload) => {
      const id = `dr-${Date.now()}`;
      const createdDoctor = {
        id,
        name: newDocPayload.name,
        specialty: newDocPayload.specialty,
        subspecialty: newDocPayload.subspecialty || 'Atención Médica Integral',
        licenseNumber: newDocPayload.licenseNumber || 'MP-40192 · En auditoría',
        ministryVerified: false,
        verified: newDocPayload.planId !== 'free',
        pendingAudit: true,
        suspended: false,
        planId: newDocPayload.planId || 'founder',
        planExpiresAt: '2027-12-13',
        experienceYears: Number(newDocPayload.experienceYears) || 8,
        rating: 5.0,
        reviewsCount: 1,
        countryId: newDocPayload.countryId || activeCountryId,
        cityId: newDocPayload.cityId || activeCityId,
        zones:
          newDocPayload.zones?.length > 0
            ? newDocPayload.zones
            : [activeCity.zones[0] || 'Centro'],
        modalities:
          newDocPayload.modalities?.length > 0 ? newDocPayload.modalities : ['domicilio'],
        prices: {
          domicilio: Number(newDocPayload.priceDomicilio) || 240,
          telemedicina: Number(newDocPayload.priceTelemedicina) || 110,
          consultorio: Number(newDocPayload.priceConsultorio) || 180,
        },
        availableNow: true,
        availableBlock: '4 h',
        statusText: 'Disponible a domicilio hoy',
        etaMinutes: 30,
        mapCoords: { x: 50, y: 45 },
        photo: newDocPayload.photo || '/images/doctor-mateo.jpg',
        whatsapp: PLATFORM_WHATSAPP_NUMBER,
        officeAddress: newDocPayload.officeAddress || `Consultorio en ${activeCity.name}`,
        paymentMethods: activeCountry.paymentMethods,
        videoPresentation: {
          durationSec: 30,
          headline: `Presentación profesional de ${newDocPayload.name}`,
          transcript:
            newDocPayload.videoTranscript ||
            `Hola, soy ${newDocPayload.name}, especialista en ${newDocPayload.specialty}. Atiendo a domicilio y teleconsulta a través de Adomi.`,
        },
        symptomTags: [newDocPayload.specialty.toLowerCase(), 'domicilio'],
        monthlyWhatsappClicks: 1,
        monthlyBookings: 0,
        calendarConnected: Boolean(newDocPayload.calendarConnected),
        referralCode: `${newDocPayload.name.split(' ')[1]?.toUpperCase() || 'MED'}-BO`,
        referralsCount: 0,
        reviews: [],
      };

      setDoctors((prev) => [createdDoctor, ...prev]);
      setActiveDoctorAccountId(id);
      setDoctorViewMode('dashboard');
      setDoctorTab('inicio');

      if (newDocPayload.planId !== 'free') {
        setSubscriptionPayments((prev) => [
          {
            id: `PAY-${Math.floor(100 + Math.random() * 900)}`,
            doctorId: id,
            doctorName: createdDoctor.name,
            planName:
              newDocPayload.planId === 'elite'
                ? 'Plan Élite / Clínica'
                : 'Plan Profesional Fundador',
            amount:
              newDocPayload.planId === 'elite'
                ? activeCountry.eliteAnnualPrice
                : activeCountry.founderAnnualPrice,
            currency: activeCountry.currency,
            method: activeCountry.paymentRail,
            status: 'pending_qr',
            daysToExpire: 365,
            date: 'Recién registrado · En validación',
          },
          ...prev,
        ]);
      }

      showToast('Perfil profesional activado y enviado a Torre de Control');
      return createdDoctor;
    },
    [activeCountryId, activeCityId, activeCity, activeCountry, showToast]
  );

  const emitClinicalPrescription = useCallback(
    ({ doctor, patientName, diagnosis, medications, alarmSigns }) => {
      const rx = {
        id: `RX-2026-${Math.floor(100 + Math.random() * 900)}`,
        createdAt: new Date().toISOString(),
        dateDisplay: 'Hoy · Emitida digitalmente',
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        doctorLicense: doctor.licenseNumber,
        patientName: patientName || currentUser?.name || 'Paciente Adomi',
        diagnosis,
        medications,
        alarmSigns,
      };
      setPrescriptions((prev) => [rx, ...prev]);
      showToast(`Receta ${rx.id} generada y disponible en la Carpeta del Paciente`);
      return rx;
    },
    [currentUser, showToast]
  );

  const updateAppointmentStatus = useCallback(
    (aptId, nextStatus, newTime) => {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === aptId
            ? { ...a, status: nextStatus, ...(newTime ? { time: newTime } : {}) }
            : a
        )
      );
      showToast(
        newTime
          ? `Cita reprogramada a las ${newTime} · Aviso listo para el paciente`
          : 'Estado de agenda actualizado'
      );
    },
    [showToast]
  );

  const blockDoctorSlot = useCallback(
    (doctor, timeLabel) => {
      const blocked = {
        id: `BLK-${Date.now()}`,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        patientName: 'Horario bloqueado por el médico',
        patientPhone: '-',
        modality: 'consultorio',
        modalityLabel: 'Bloqueo personal',
        zone: 'Sincronizado con Google Calendar',
        dateIso: new Date().toISOString().split('T')[0],
        dateLabel: 'Hoy',
        time: timeLabel,
        price: 0,
        status: 'blocked',
      };
      setAppointments((prev) => [blocked, ...prev]);
      showToast(`Horario ${timeLabel} bloqueado en tu Agenda Inteligente`);
    },
    [showToast]
  );

  // Acciones del Módulo 3: Torre de Control (Admin)
  const adminVerifyDoctor = useCallback(
    (doctorId, approved, note = '') => {
      setDoctors((prev) =>
        prev.map((d) =>
          d.id === doctorId
            ? {
                ...d,
                verified: approved,
                ministryVerified: approved,
                pendingAudit: false,
                auditNote: note,
              }
            : d
        )
      );
      showToast(
        approved
          ? 'Credenciales aprobadas · Insignia azul otorgada'
          : 'Solicitud de corrección enviada al profesional por WhatsApp'
      );
    },
    [showToast]
  );

  const adminHandleSubscription = useCallback(
    (paymentId, action) => {
      setSubscriptionPayments((prev) =>
        prev.map((p) => {
          if (p.id !== paymentId) return p;
          if (action === 'validate') return { ...p, status: 'validated', daysToExpire: 365 };
          if (action === 'remind') return { ...p, reminded: true };
          if (action === 'pause') return { ...p, status: 'paused_free', daysToExpire: 0 };
          return p;
        })
      );

      if (action === 'pause') {
        const target = subscriptionPayments.find((p) => p.id === paymentId);
        if (target) {
          setDoctors((prev) =>
            prev.map((d) =>
              d.id === target.doctorId ? { ...d, planId: 'free', availableNow: false } : d
            )
          );
        }
        showToast('Perfil vencido bajado automáticamente al Plan Inicio gratuito');
      } else if (action === 'validate') {
        showToast('Pago QR validado · Membresía anual activa');
      } else {
        showToast('Recordatorio de renovación enviado por WhatsApp');
      }
    },
    [subscriptionPayments, showToast]
  );

  const adminAddCityOrCountry = useCallback(
    ({ countryName, currency, paymentRail, founderPrice, cityName, zonesCsv }) => {
      const zones = zonesCsv
        .split(',')
        .map((z) => z.trim())
        .filter(Boolean);
      setGeoCatalog((prev) => {
        const existingCountry = prev.find(
          (c) => c.country.toLowerCase() === countryName.trim().toLowerCase()
        );
        if (existingCountry) {
          const newCityId = `${cityName.slice(0, 4).toLowerCase()}-${Date.now().toString().slice(-3)}`;
          return prev.map((c) =>
            c.id === existingCountry.id
              ? {
                  ...c,
                  founderAnnualPrice: Number(founderPrice) || c.founderAnnualPrice,
                  cities: [
                    ...c.cities,
                    {
                      id: newCityId,
                      name: cityName.trim(),
                      zones: zones.length ? zones : ['Centro', 'Zona Norte'],
                    },
                  ],
                }
              : c
          );
        }
        const newCountryId = countryName.slice(0, 2).toLowerCase() + Date.now().toString().slice(-2);
        const newCityId = cityName.slice(0, 3).toLowerCase() + Date.now().toString().slice(-2);
        return [
          ...prev,
          {
            id: newCountryId,
            country: countryName.trim(),
            currency: currency || 'USD',
            currencySymbol: `${currency || 'USD'} `,
            paymentRail: paymentRail || 'Stripe / Tarjeta',
            paymentMethods: [paymentRail || 'Stripe / Tarjeta', 'Transferencia'],
            emergencyNumbers: '911',
            founderAnnualPrice: Number(founderPrice) || 120,
            eliteAnnualPrice: (Number(founderPrice) || 120) * 2,
            cities: [
              {
                id: newCityId,
                name: cityName.trim(),
                zones: zones.length ? zones : ['Centro', 'Norte'],
              },
            ],
          },
        ];
      });
      showToast(`Expansión activada: ${cityName}, ${countryName} ya disponible en el buscador`);
    },
    [showToast]
  );

  const adminAddB2bAlly = useCallback(
    ({ type, name, cityName, deliveryEta, commissionPct, discountLabel }) => {
      const ally = {
        id: `ally-${Date.now()}`,
        type,
        name,
        cityName,
        deliveryEta,
        commissionPct: Number(commissionPct) || 10,
        activeOrders: 1,
        discountLabel: discountLabel || 'Beneficio exclusivo Adomi',
      };
      setB2bAllies((prev) => [ally, ...prev]);
      showToast(`${type} "${name}" integrada al ecosistema B2B`);
    },
    [showToast]
  );

  const adminAddFamilyPack = useCallback(
    ({ name, visitsCount, priceBs, regularPriceBs }) => {
      const pack = {
        id: `pack-${Date.now()}`,
        name,
        tag: `Pack ${visitsCount} atenciones`,
        visitsCount: Number(visitsCount) || 5,
        priceBs: Number(priceBs) || 950,
        regularPriceBs: Number(regularPriceBs) || 1250,
        validity: 'Válido por 12 meses · Canjeable por WhatsApp',
        features: [
          `${visitsCount} atenciones médicas a domicilio o telemedicina`,
          'Uso compartido para todo el grupo familiar o empresa',
          'Activación inmediata con QR Simple',
        ],
      };
      setFamilyPacks((prev) => [pack, ...prev]);
      showToast(`Paquete "${name}" publicado en la portada de pacientes`);
    },
    [showToast]
  );

  const adminModerateTicket = useCallback(
    (ticketId, action, doctorId) => {
      setSupportTickets((prev) =>
        prev.map((tk) => (tk.id === ticketId ? { ...tk, status: action } : tk))
      );
      if (action === 'suspended' && doctorId) {
        setDoctors((prev) =>
          prev.map((d) =>
            d.id === doctorId ? { ...d, suspended: true, availableNow: false } : d
          )
        );
        showToast('Cuenta médica suspendida preventivamente del buscador público');
      } else {
        showToast('Ticket actualizado en Soporte y Moderación');
      }
    },
    [showToast]
  );

  const upgradeDoctorPlan = useCallback(
    (doctorId, nextPlanId) => {
      setDoctors((prev) =>
        prev.map((d) =>
          d.id === doctorId
            ? { ...d, planId: nextPlanId, verified: true, planExpiresAt: '2027-12-31' }
            : d
        )
      );
      showToast('Suscripción actualizada con éxito');
    },
    [showToast]
  );

  const value = {
    activeModule,
    setActiveModule,
    patientScreen,
    setPatientScreen,
    selectedDoctorId,
    setSelectedDoctorId,
    openDoctorProfile,
    doctorViewMode,
    setDoctorViewMode,
    doctorTab,
    setDoctorTab,
    activeDoctorAccountId,
    setActiveDoctorAccountId,
    geoCatalog,
    activeCountry,
    activeCountryId,
    activeCity,
    activeCityId,
    activeZone,
    setActiveZone,
    selectCountryAndCity,
    detectGpsCity,
    searchModality,
    setSearchModality,
    searchQuery,
    setSearchQuery,
    selectedSpecialtyFilter,
    setSelectedSpecialtyFilter,
    radarFilters,
    setRadarFilters,
    runGuidedSearch,
    currentUser,
    requireGoogleAuth,
    completeGoogleLogin,
    signOutGoogle,
    legalIntermediaryAccepted,
    setLegalIntermediaryAccepted,
    favoriteDoctorIds,
    toggleFavoriteDoctor,
    openHealthFolder,
    doctors,
    familyPacks,
    b2bAllies,
    prescriptions,
    subscriptionPayments,
    supportTickets,
    whatsappLeads,
    appointments,
    initiateTrackedWhatsApp,
    confirmAndLaunchWhatsApp,
    createAppointmentBooking,
    submitVerifiedReview,
    toggleDoctorMasterSwitch,
    registerNewDoctorOnboarding,
    emitClinicalPrescription,
    updateAppointmentStatus,
    blockDoctorSlot,
    upgradeDoctorPlan,
    adminVerifyDoctor,
    adminHandleSubscription,
    adminAddCityOrCountry,
    adminAddB2bAlly,
    adminAddFamilyPack,
    adminModerateTicket,
    authModalState,
    setAuthModalState,
    whatsappDispatchModal,
    setWhatsappDispatchModal,
    bookingModalDoctor,
    setBookingModalDoctor,
    familyPacksModalOpen,
    setFamilyPacksModalOpen,
    cityModalOpen,
    setCityModalOpen,
    qrPaymentModal,
    setQrPaymentModal,
    pharmacyOrderRx,
    setPharmacyOrderRx,
    toastMessage,
    showToast,
  };

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}
