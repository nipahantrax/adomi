/**
 * Generadores locales de documentos clínicos y comprobantes (Higiene de Datos Clínicos — Módulo 4):
 * - Los documentos PDF / imprimibles se generan directamente en el navegador del usuario
 *   sin almacenar historiales médicos sensibles en servidores centrales.
 */

export function downloadClinicalPrescriptionPDF(rx) {
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Receta e Indicaciones — ${rx.id}</title>
  <style>
    * { box-sizing: border-box; font-family: "Segoe UI", system-ui, sans-serif; }
    body { margin: 0; padding: 32px; background: #f4f8ff; color: #132238; }
    .sheet { max-width: 720px; margin: 0 auto; background: #ffffff; border: 2px solid #2e6cf6; border-radius: 18px; padding: 32px; }
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #dce8fd; padding-bottom: 18px; }
    .brand { color: #2e6cf6; font-weight: 800; font-size: 20px; margin: 0; }
    .sub { color: #5b7a93; font-size: 12px; margin: 4px 0 0; }
    .badge { background: #eef4ff; color: #2e6cf6; font-weight: 700; font-size: 12px; padding: 6px 12px; border-radius: 999px; }
    .meta { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; background: #f8faff; border-radius: 12px; padding: 14px 16px; margin-top: 18px; font-size: 13px; }
    h3 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; color: #2e6cf6; margin: 22px 0 8px; }
    .box { background: #ffffff; border: 1px solid #dce8fd; border-radius: 12px; padding: 14px 16px; white-space: pre-line; line-height: 1.6; font-size: 14px; }
    .alarm { background: #fff8eb; border: 1px solid #fcd34d; border-radius: 12px; padding: 12px 16px; font-size: 13px; line-height: 1.5; margin-top: 16px; }
    .sig { margin-top: 28px; padding-top: 18px; border-top: 1px dashed #cbd5e1; display: flex; justify-content: space-between; align-items: flex-end; font-size: 12px; color: #5b7a93; }
    .sig-line { text-align: right; color: #132238; font-weight: 700; }
    @media print { body { background: #fff; padding: 0; } .sheet { border: 1px solid #94a3b8; } }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="hdr">
      <div>
        <p class="brand">Adomi · Receta e Indicaciones Médicas</p>
        <p class="sub">${rx.doctorName} · ${rx.doctorSpecialty}</p>
        <p class="sub">Matrícula Profesional Verificada: <strong>${rx.doctorLicense}</strong></p>
      </div>
      <span class="badge">Folio ${rx.id}</span>
    </div>
    <div class="meta">
      <div><strong>Paciente:</strong> ${rx.patientName}</div>
      <div><strong>Fecha de emisión:</strong> ${rx.dateDisplay}</div>
    </div>
    <h3>Diagnóstico / Impresión clínica</h3>
    <div class="box">${rx.diagnosis}</div>
    <h3>Rp. / Indicaciones y esquema terapéutico</h3>
    <div class="box">${rx.medications}</div>
    <div class="alarm">
      <strong>Signos de alarma / Emergencias:</strong> ${rx.alarmSigns || 'Ante cualquier signo de complicación o emergencia vital, comuníquese al 160 / 911 o acuda al servicio de emergencias más cercano.'}
    </div>
    <div class="sig">
      <div style="max-width: 58%;">
        Documento emitido digitalmente de profesional a paciente bajo consentimiento expreso. Adomi no almacena expedientes clínicos sensibles en servidores centrales.
      </div>
      <div class="sig-line">
        Firmado digitalmente:<br/>
        ${rx.doctorName}<br/>
        <span style="font-weight: 500; color: #2e6cf6;">${rx.doctorLicense}</span>
      </div>
    </div>
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) {
    const a = document.createElement('a');
    a.href = url;
    a.download = `receta-${rx.id}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

export function downloadSubscriptionReceipt(doctor, plan, currencySymbol = 'Bs.') {
  const receiptText = [
    '====================================================',
    '     ADOMI — COMPROBANTE DE SUSCRIPCIÓN ANUAL       ',
    '====================================================',
    `Fecha de emisión: ${new Date().toLocaleDateString('es-BO')}`,
    `Profesional:      ${doctor.name}`,
    `Matrícula:        ${doctor.licenseNumber}`,
    `Plan activo:      ${plan.name}`,
    `Monto abonado:    ${currencySymbol} ${plan.priceBs}`,
    `Válido hasta:     ${doctor.planExpiresAt || '13/12/2027'}`,
    'Método de pago:   QR Simple / Verificado',
    'Estado:           ACTIVO',
    '====================================================',
    'Soporte médico Adomi (Lextech Global): WhatsApp +591 76264631',
  ].join('\r\n');

  const blob = new Blob([receiptText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `comprobante-adomi-${doctor.id}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildGoogleCalendarUrl({ doctorName, modalityLabel, dateIso, time, zone }) {
  const cleanDate = (dateIso || '2026-12-15').replace(/-/g, '');
  const [hh = '10', mm = '00'] = (time || '10:00').split(':');
  const start = `${cleanDate}T${hh}${mm}00`;
  const endHour = String((Number(hh) + 1) % 24).padStart(2, '0');
  const end = `${cleanDate}T${endHour}${mm}00`;
  const title = encodeURIComponent(`Consulta ${modalityLabel} — ${doctorName} (Adomi)`);
  const details = encodeURIComponent(
    `Reserva realizada desde Adomi — Médicos a Domicilio. Zona/Ubicación: ${zone}. Contacto central WhatsApp: +591 76264631.`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}`;
}
