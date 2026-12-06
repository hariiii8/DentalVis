// Centralized mapping of verified local raster dental imagery across apps/web/public/images/
// Phase G: 100% coverage for all 15 specialties, 6 care topics, and 48 procedures.

const DEPARTMENT_JPG_SLUGS = new Set([
  'preventive-dentistry',
  'restorative-dentistry',
  'endodontics',
  'periodontics',
  'oral-maxillofacial-surgery',
  'dental-implantology',
  'prosthodontics',
  'orthodontics',
  'pediatric-dentistry',
  'cosmetic-dentistry',
  'dental-trauma-emergency',
  'sedation-anesthesia',
  'oral-medicine',
  'tmj-orofacial-pain',
  'sleep-airway-dentistry',
]);

const CARE_TOPIC_JPG_SLUGS = new Set([
  'pain-and-sensitivity',
  'broken-or-chipped-teeth',
  'gums-and-bleeding',
  'missing-teeth',
  'tooth-alignment',
  'dental-appearance',
]);

const PROCEDURE_JPG_SLUGS = new Set([
  'root-canal-treatment',
  'dental-crowns',
  'deep-cleaning-scaling',
  'single-dental-implant',
  'composite-dental-fillings',
  'routine-dental-cleaning-polishing',
  'routine-tooth-extraction',
  'wisdom-tooth-extraction',
  'fixed-orthodontic-braces',
  'professional-teeth-whitening',
  'dental-sealants',
  'topical-fluoride-treatment',
  'custom-night-guard-bruxism',
  'sports-mouthguard-trauma-prevention',
  'inlays-and-onlays',
  'direct-composite-bonding',
  'pulp-capping',
  'endodontic-retreatment',
  'apicoectomy',
  'internal-tooth-bleaching',
  'gingival-flap-surgery',
  'gum-grafting',
  'crown-lengthening',
  'frenectomy',
  'socket-preservation-bone-graft',
  'alveolar-ridge-augmentation',
  'sinus-lift',
  'dental-abscess-management',
  'implant-supported-bridge',
  'full-arch-implant-restoration',
  'complete-removable-dentures',
  'removable-partial-dentures',
  'full-mouth-rehabilitation',
  'clear-aligners',
  'palatal-expander',
  'orthodontic-retainers',
  'pediatric-pulpotomy',
  'pediatric-stainless-steel-crowns',
  'pediatric-space-maintainers',
  'porcelain-veneers',
  'gingival-recontouring',
  'knocked-out-tooth-avulsion',
  'emergency-broken-tooth-repair',
  'recement-dislodged-crown-bridge',
  'nitrous-oxide-inhalation-sedation',
  'oral-sedation',
  'intravenous-dental-sedation',
  'recurrent-aphthous-ulcer-care',
]);

export function getDepartmentImageSrc(slug: string): string {
  if (DEPARTMENT_JPG_SLUGS.has(slug)) {
    return `/images/departments/${slug}.jpg`;
  }
  return `/images/departments/${slug}.svg`;
}

export function getCategoryImageSrc(slug: string): string {
  if (CARE_TOPIC_JPG_SLUGS.has(slug)) {
    return `/images/categories/${slug}.jpg`;
  }
  return `/images/categories/${slug}.svg`;
}

export function getProcedureImageSrc(slug: string): string {
  if (PROCEDURE_JPG_SLUGS.has(slug)) {
    return `/images/procedures/${slug}.jpg`;
  }
  return '/images/procedures/root-canal-treatment.jpg';
}
