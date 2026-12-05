// Centralized mapping of verified local raster & SVG visual assets in apps/web/public/images/

const DEPARTMENT_JPG_SLUGS = new Set([
  'restorative-dentistry',
  'orthodontics',
  'oral-maxillofacial-surgery',
  'periodontics',
  'endodontics',
  'prosthodontics',
]);

const PROCEDURE_JPG_SLUGS = new Set([
  'root-canal-treatment',
  'dental-crowns',
  'single-dental-implant',
]);

const KNOWN_PROCEDURE_SVG_SLUGS = new Set([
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

const CATEGORY_JPG_MAP: Record<string, string> = {
  'pain-and-sensitivity': '/images/departments/endodontics.jpg',
  'broken-or-chipped-teeth': '/images/departments/restorative-dentistry.jpg',
  'gums-and-bleeding': '/images/departments/periodontics.jpg',
  'missing-teeth': '/images/departments/prosthodontics.jpg',
  'tooth-alignment': '/images/departments/orthodontics.jpg',
  'dental-appearance': '/images/procedures/dental-crowns.jpg',
};

export function getDepartmentImageSrc(slug: string): string {
  if (DEPARTMENT_JPG_SLUGS.has(slug)) {
    return `/images/departments/${slug}.jpg`;
  }
  return `/images/departments/${slug}.svg`;
}

export function getCategoryImageSrc(slug: string): string {
  return CATEGORY_JPG_MAP[slug] || `/images/categories/${slug}.svg`;
}

export function getProcedureImageSrc(slug: string): string {
  if (PROCEDURE_JPG_SLUGS.has(slug)) {
    return `/images/procedures/${slug}.jpg`;
  }
  if (KNOWN_PROCEDURE_SVG_SLUGS.has(slug)) {
    return `/images/procedures/${slug}.svg`;
  }
  return '/images/procedures/default-procedure.svg';
}
