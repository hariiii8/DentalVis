import { CANONICAL_DEPARTMENTS } from '@dentalvis/common';

/**
 * Strips trailing parenthetical English annotations such as " (Endodontics)"
 * or " (Oral Surgery)" from bilingual Tamil display strings when Tamil-only
 * UI purity is active, without mutating canonical data definitions.
 */
export function formatTamilDisplayText(text: string): string {
  if (!text) return text;
  // Remove trailing ASCII-only parentheticals e.g. " (Preventive)", " (TMJ)", " (Sleep Dentistry)"
  return text.replace(/\s*\([A-Za-z0-9\s,&/+.-]+\)\s*$/u, '').trim();
}

const DEPARTMENT_NAME_TA_BY_CODE: Record<string, string> = Object.fromEntries(
  CANONICAL_DEPARTMENTS.flatMap((d) => [
    [d.id, formatTamilDisplayText(d.nameTa)],
    [d.code.toLowerCase(), formatTamilDisplayText(d.nameTa)],
    [d.slug.toLowerCase(), formatTamilDisplayText(d.nameTa)],
  ])
);

const DEPARTMENT_NAME_TA_BY_EN: Record<string, string> = Object.fromEntries(
  CANONICAL_DEPARTMENTS.map((d) => [d.nameEn.toLowerCase(), formatTamilDisplayText(d.nameTa)])
);

/**
 * Resolves localized department / specialty display name without altering canonical data.
 */
export function getLocalizedDepartmentName(
  departmentKeyOrNameEn: string | null | undefined,
  isTamil: boolean,
  fallbackEn?: string | null
): string {
  if (!isTamil) {
    return fallbackEn || departmentKeyOrNameEn || '';
  }
  if (departmentKeyOrNameEn) {
    const byKey = DEPARTMENT_NAME_TA_BY_CODE[departmentKeyOrNameEn.toLowerCase()] ?? DEPARTMENT_NAME_TA_BY_CODE[departmentKeyOrNameEn];
    if (byKey) return byKey;

    const byEn = DEPARTMENT_NAME_TA_BY_EN[departmentKeyOrNameEn.toLowerCase()];
    if (byEn) return byEn;
  }

  if (fallbackEn) {
    const byFallbackEn = DEPARTMENT_NAME_TA_BY_EN[fallbackEn.toLowerCase()];
    if (byFallbackEn) return byFallbackEn;
  }

  return departmentKeyOrNameEn || fallbackEn || '';
}

const ANESTHESIA_TYPE_TA_MAP: Record<string, string> = {
  'Local Anesthesia': 'உள்ளூர் மயக்க மருந்து',
  'Topical or Local Numbing': 'மேற்பூச்சு அல்லது உள்ளூர் மரத்துப்போகச் செய்தல்',
  'Local Anesthesia with Sedation Options': 'உள்ளூர் மயக்க மருந்து (தேவைக்கேற்ப அமைதிப்படுத்தும் வசதியுடன்)',
  'Localized Numbing as Needed': 'தேவைக்கேற்ப உள்ளூர் மரத்துப்போகச் செய்தல்',
  'Non-Invasive / Topical Polish': 'ஊசியற்றது / மேற்பரப்பு மெருகூட்டல்',
  'Profound Local Anesthesia': 'ஆழமான உள்ளூர் மயக்க மருந்து',
  'Profound Local Numbing with Sedation Options': 'ஆழமான உள்ளூர் மயக்க மருந்து (அமைதிப்படுத்தும் வசதியுடன்)',
  'Non-Invasive / Painless Placement': 'ஊசியற்றது / வலியற்ற பொருத்தம்',
  'Gingival Barrier Protection / Non-Invasive': 'ஈறு பாதுகாப்பு / ஊசியற்ற சிகிச்சை',
  'Non-Invasive / Completely Painless': 'ஊசியற்றது / முற்றிலும் வலியற்றது',
  'Non-Invasive / Topical Application': 'ஊசியற்றது / மேற்பூச்சு சிகிச்சை',
  'Non-Invasive / Impression Based': 'ஊசியற்றது / பல் அச்சு முறை',
  'Non-Invasive / Comfortable Impression': 'ஊசியற்றது / சௌகரியமான பல் அச்சு',
  'Non-Invasive / Rare Numbing Required': 'ஊசியற்றது / அரிதாகவே மரத்துப்போகச் செய்தல்',
  'Profound Local Anesthesia with Vasoconstrictor': 'ஆழமான உள்ளூர் மயக்க மருந்து',
  'Non-Invasive / Pain-Free (Non-Vital Tooth)': 'ஊசியற்றது / வலியற்ற சிகிச்சை',
  'Local Anesthesia or Topical Numbing': 'உள்ளூர் மயக்க மருந்து அல்லது மேற்பூச்சு மரத்துப்போகச் செய்தல்',
  'Local Anesthesia with Optional Oral/IV Sedation': 'உள்ளூர் மயக்க மருந்து (விருப்பமான வாய் அல்லது நரம்பு வழி அமைதியூட்டலுடன்)',
  'Local Anesthesia with Optional Sedation': 'உள்ளூர் மயக்க மருந்து (விருப்பமான அமைதியூட்டலுடன்)',
  'Local Anesthesia (Targeted Ring / Nerve Block)': 'உள்ளூர் மயக்க மருந்து (குறிப்பிட்ட நரம்புத் தடுப்பு)',
  'Local Anesthesia (Prosthetic Phase: Painless)': 'உள்ளூர் மயக்க மருந்து (செயற்கைப் பல் கட்டம்: வலியற்றது)',
  'Local Anesthesia with Conscious Sedation': 'உள்ளூர் மயக்க மருந்து மற்றும் விழிப்புணர்வு அமைதியூட்டல்',
  'Non-Invasive / Tooth Preparation': 'அறுவையற்றது / மென்மையான பல் தயாரிப்பு',
  'Local Anesthesia as Required': 'தேவைக்கேற்ப உள்ளூர் மயக்க மருந்து',
  'Non-Invasive / Digital Scanning': 'ஊசியற்றது / டிஜிட்டல் ஸ்கேனிங்',
  'Non-Invasive / Band Fitting': 'ஊசியற்றது / வளையப் பொருத்தம்',
  'Non-Invasive / Fitting or Bonding': 'ஊசியற்றது / பொருத்தம் அல்லது பிணைப்பு',
  'Local Infiltration (as indicated) / Enamel Conditioning': 'தேவைக்கேற்ப உள்ளூர் மரத்துப்போகச் செய்தல் / எனாமல் தயாரிப்பு',
  'Local Infiltration / Topical Anesthesia': 'உள்ளூர் ஊடுருவல் / மேற்பூச்சு மயக்க மருந்து',
  'Local Infiltration / Regional Block': 'உள்ளூர் ஊடுருவல் / மண்டல நரம்புத் தடுப்பு',
  'Local Infiltration (as indicated) / Topical Anesthesia': 'தேவைக்கேற்ப உள்ளூர் ஊடுருவல் / மேற்பூச்சு மயக்க மருந்து',
  'Non-Invasive / Local Infiltration (if sensitive)': 'அறுவையற்றது / கூச்சம் இருப்பின் உள்ளூர் மரத்துப்போகச் செய்தல்',
  'Inhalation Anxiolysis / Nitrous Oxide & Oxygen': 'சுவாச வழி அமைதியூட்டல் / நைட்ரஸ் ஆக்சைடு & ஆக்சிஜன்',
  'Oral Sedative Anxiolysis + Local Anesthesia': 'வாய் வழி அமைதி மருந்து + உள்ளூர் மயக்க மருந்து',
  'Specialist-Administered Intravenous Sedation + Local Anesthesia': 'நிபுணர் வழங்கும் நரம்பு வழி அமைதியூட்டல் + உள்ளூர் மயக்க மருந்து',
  'Topical Mucosal Anesthesia / Protective Barrier Paste': 'வாய் சவ்வு மேற்பூச்சு மயக்க மருந்து / பாதுகாப்புப் பூச்சு',
};

/**
 * Returns strict English or Tamil anesthesia label for procedure quick facts and detail views.
 */
export function getLocalizedAnesthesiaType(
  anesthesiaType: string | null | undefined,
  isTamil: boolean
): string {
  const value = anesthesiaType || 'Standard Local Comfort Care';
  if (!isTamil) return value;
  return ANESTHESIA_TYPE_TA_MAP[value] ?? (anesthesiaType || 'தேவைக்கேற்ப உள்ளூர் மயக்க மருந்து');
}
