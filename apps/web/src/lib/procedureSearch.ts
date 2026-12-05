import { ProcedureDetail } from '@dentalvis/common';

// Bilingual clinical aliases & everyday patient keywords to improve discoverability
const PROCEDURE_KEYWORDS: Record<string, string[]> = {
  'root-canal-treatment': ['rct', 'nerve', 'pulp', 'toothache', 'endodontic', 'canal', 'வேர்', 'நரம்பு', 'வலி'],
  'dental-crowns': ['cap', 'caps', 'ceramic', 'zirconia', 'cover', 'crown', 'தொப்பி', 'கிரவுன்', 'உறை'],
  'deep-cleaning-scaling': ['tartar', 'calculus', 'plaque', 'bleeding gums', 'gingivitis', 'periodontitis', 'scaling', 'root planing', 'காரை', 'ஈறு'],
  'single-dental-implant': ['implant', 'titanium', 'screw', 'missing tooth', 'artificial root', 'இம்ப்ளான்ட்', 'உள்வைப்பு'],
  'composite-dental-fillings': ['cavity', 'cavities', 'caries', 'decay', 'hole', 'filling', 'resin', 'tooth colored', 'சொத்தை', 'அடைப்பு'],
  'routine-dental-cleaning-polishing': ['prophylaxis', 'polishing', 'stain removal', 'checkup', 'hygiene', 'cleaning', 'சுத்தம்', 'பாலிஷ்'],
  'routine-tooth-extraction': ['pull tooth', 'remove tooth', 'extraction', 'பல் அகற்றுதல்', 'பிடுங்குதல்'],
  'wisdom-tooth-extraction': ['wisdom tooth', 'third molar', 'impacted', 'impaction', 'jaw pain', 'ஞானப்பல்', 'அறிவுப்பல்'],
  'fixed-orthodontic-braces': ['braces', 'brackets', 'wires', 'crooked teeth', 'malocclusion', 'clip', 'orthodontic', 'கம்பி', 'கிளிப்', 'சீரமைப்பு'],
  'professional-teeth-whitening': ['bleaching', 'white teeth', 'yellow teeth', 'stains', 'brightening', 'whitening', 'வெளுப்பாக்குதல்', 'நிறம்'],
  'dental-sealants': ['pit and fissure', 'cavity prevention', 'kids molar', 'sealant'],
  'topical-fluoride-treatment': ['fluoride varnish', 'enamel', 'sensitivity prevention', 'remineralization'],
  'custom-night-guard-bruxism': ['bruxism', 'teeth grinding', 'clenching', 'tmj', 'splint', 'jaw pain', 'nightguard'],
  'sports-mouthguard-trauma-prevention': ['sports guard', 'athletic mouthguard', 'trauma prevention'],
  'inlays-and-onlays': ['indirect filling', 'ceramic onlay', 'porcelain inlay'],
  'direct-composite-bonding': ['chip repair', 'gap closure', 'diastema', 'cosmetic bonding', 'composite'],
  'pulp-capping': ['vital pulp', 'deep cavity', 'mta', 'calcium hydroxide'],
  'endodontic-retreatment': ['redo root canal', 'failed root canal', 'retreatment'],
  'apicoectomy': ['root end surgery', 'apical cyst', 'periapical'],
  'internal-tooth-bleaching': ['discolored tooth', 'walking bleach', 'dark tooth after root canal'],
  'gingival-flap-surgery': ['periodontal surgery', 'gum pocket', 'gum disease'],
  'gum-grafting': ['receding gums', 'gum recession', 'root coverage'],
  'crown-lengthening': ['gummy smile', 'short tooth', 'gingivectomy'],
  'frenectomy': ['tongue tie', 'lip tie', 'ankyloglossia', 'gap'],
  'socket-preservation-bone-graft': ['bone graft', 'extraction graft', 'ridge preservation'],
  'alveolar-ridge-augmentation': ['jawbone graft', 'bone loss', 'implant preparation'],
  'sinus-lift': ['maxillary sinus', 'sinus augmentation', 'upper jaw implant'],
  'dental-abscess-management': ['pus', 'swelling', 'infection', 'boil', 'incision and drainage', 'சீழ்', 'வீக்கம்', 'தொற்று'],
  'implant-supported-bridge': ['multiple missing teeth', 'implant bridge'],
  'full-arch-implant-restoration': ['all on 4', 'all-on-4', 'full mouth implants', 'fixed dentures'],
  'complete-removable-dentures': ['false teeth', 'full denture', 'edentulous', 'செயற்கைப் பல்', 'செட்'],
  'removable-partial-dentures': ['rpd', 'partial denture', 'cast partial'],
  'full-mouth-rehabilitation': ['bite reconstruction', 'worn teeth', 'occlusal rehab'],
  'clear-aligners': ['aligners', 'invisible braces', 'clear trays', 'invisalign', 'அலைனர்'],
  'palatal-expander': ['narrow palate', 'crossbite', 'arch expansion'],
  'orthodontic-retainers': ['after braces', 'prevent relapse', 'hawley', 'essix'],
  'pediatric-pulpotomy': ['baby tooth root canal', 'child toothache', 'milk tooth', 'பால் பல்'],
  'pediatric-stainless-steel-crowns': ['kids silver crown', 'baby tooth cap', 'ssc'],
  'pediatric-space-maintainers': ['early tooth loss', 'kids spacer', 'space maintainer'],
  'porcelain-veneers': ['hollywood smile', 'laminates', 'ceramic veneers', 'smile design', 'வெனீர்'],
  'gingival-recontouring': ['laser gum lift', 'gummy smile', 'gum sculpting'],
  'knocked-out-tooth-avulsion': ['avulsed tooth', 'knocked out', 'emergency tooth', 'milk storage', 'trauma', 'அடிபட்ட பல்'],
  'emergency-broken-tooth-repair': ['broken tooth', 'chipped tooth', 'fractured tooth', 'emergency', 'உடைந்த பல்'],
  'recement-dislodged-crown-bridge': ['crown fell off', 'loose crown', 'recement', 'cap came off'],
  'nitrous-oxide-inhalation-sedation': ['laughing gas', 'dental anxiety', 'sedation', 'fear'],
  'oral-sedation': ['sedation pill', 'conscious sedation', 'anxiety'],
  'intravenous-dental-sedation': ['iv sedation', 'sleep dentistry', 'twilight sedation'],
  'recurrent-aphthous-ulcer-care': ['canker sore', 'mouth ulcer', 'oral ulcer', 'வாய் புண்'],
};

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function normalizeSearchQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function matchesProcedureQuery(procedure: ProcedureDetail, rawQuery: string): boolean {
  const normalizedQuery = normalizeSearchQuery(rawQuery);
  if (!normalizedQuery) return true;

  const keywords = PROCEDURE_KEYWORDS[procedure.slug] || [];
  const haystack = [
    procedure.titleEn,
    procedure.titleTa,
    procedure.summaryEn,
    procedure.summaryTa,
    stripHtml(procedure.overviewHtmlEn || ''),
    stripHtml(procedure.overviewHtmlTa || ''),
    procedure.primaryDepartmentName,
    procedure.primaryDepartmentCode || '',
    ...(procedure.secondaryDepartmentCodes || []),
    procedure.slug.replace(/-/g, ' '),
    procedure.code,
    ...(procedure.exploreCategorySlugs || []).map((s) => s.replace(/-/g, ' ')),
    ...keywords,
  ]
    .join(' ')
    .toLowerCase();

  if (haystack.includes(normalizedQuery)) {
    return true;
  }

  // Multi-word token matching so queries like "wisdom tooth" or "gum bleeding" match reliably
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length > 1) {
    return tokens.every((token) => haystack.includes(token));
  }

  return false;
}

export function searchProcedures(procedures: ProcedureDetail[], rawQuery: string): ProcedureDetail[] {
  const normalized = normalizeSearchQuery(rawQuery);
  if (!normalized) return procedures;
  return procedures.filter((proc) => matchesProcedureQuery(proc, normalized));
}
