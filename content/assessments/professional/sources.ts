import type { AssessmentRelease, AssessmentRisk } from '@/lib/assessments/types'

export type ProfessionalAssessmentSlug = 'phq-9' | 'gad-7' | 'rses' | 'asrs-6' | 'pbi'

export interface ProfessionalSourceEvidence {
  url: string
  accessedAt: string
  access: 'page' | 'search-index'
  supports: string
}

export interface ProfessionalSourceManifest {
  slug: ProfessionalAssessmentSlug
  originalSourceUrl: string
  chineseSource: { status: 'verified' | 'unverified'; url: string; note: string }
  rightsBasis: string
  scoringReference: string
  requiredCitation: string
  reviewedAt: string
  evidence: readonly ProfessionalSourceEvidence[]
  safety: { status: 'pending' | 'reviewed'; risk: AssessmentRisk; note: string }
  release: AssessmentRelease
  releaseGates: readonly string[]
}

const reviewedAt = '2026-09-19'
const phqHome = 'https://www.phqscreeners.com/'
const pfizerRights = 'https://www.pfizer.com/news/press-release/press-release-detail/pfizer_to_offer_free_public_access_to_mental_health_assessment_tools_to_improve_diagnosis_and_patient_care'
const phqPaper = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1495268/'
const gadPaper = 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/410326'
const chinesePhqGadStudy = 'https://www.jacc.org/doi/10.1016/j.jacc.2014.06.1038'
const rsesHome = 'https://socy.umd.edu/about-us/rosenberg-self-esteem-scale'
const rsesScoring = 'https://socy.umd.edu/about-us/using-rosenberg-self-esteem-scale'
const rsesChineseStudy = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10585735/'
const asrsHome = 'https://www.hcp.med.harvard.edu/ncs/asrs.php'
const asrsChinese = 'https://www.hcp.med.harvard.edu/ncs/ftpdir/adhd/6Q_Chinese%20%28Mandarin%29_final.pdf'
const asrsScoring = 'https://www.hcp.med.harvard.edu/ncs/ftpdir/adhd/ASRS_v1.1_screener%286Q%29_scoring_update.pdf'
const pbiPaper = 'https://bpspsychub.onlinelibrary.wiley.com/doi/10.1111/j.2044-8341.1979.tb02487.x'
const pbiChineseStudy = 'https://www.sciencedirect.com/science/article/pii/S0020748910003664'

const phqFamilyEvidence: readonly ProfessionalSourceEvidence[] = [
  { url: pfizerRights, accessedAt: reviewedAt, access: 'page', supports: 'Pfizer 2010 announcement makes PHQ/GAD tools available without copyright restriction; this does not identify the exact Chinese artifact to publish.' },
  { url: phqHome, accessedAt: reviewedAt, access: 'page', supports: 'Official distribution landing page; the retrieved page did not expose Chinese downloads or their version details.' },
  { url: chinesePhqGadStudy, accessedAt: reviewedAt, access: 'search-index', supports: 'Original Chinese cardiovascular-outpatient validation abstract; not a Chinese wording source or a translation reuse grant.' },
]

// Evidence records only: these are NOT runnable assessment definitions.
// A source/rights finding is not clinical approval. Every unresolved gate blocks release.
// tests/content/professional-sources.test.ts keeps blocked slugs out of the production registry.
export const professionalSources: Readonly<Record<ProfessionalAssessmentSlug, ProfessionalSourceManifest>> = {
  'phq-9': {
    slug: 'phq-9',
    originalSourceUrl: phqPaper,
    chineseSource: { status: 'unverified', url: phqHome, note: 'Official distributor identified, but exact Simplified Chinese wording, version, translation provenance and applicable reuse terms were not retrieved. The Chinese study abstract does not supply that artifact.' },
    rightsBasis: 'Pfizer explicitly announced PHQ and GAD availability without copyright restriction in 2010. This supports original-instrument reuse; do not extend it to an unidentified third-party Chinese translation or copied publisher layout.',
    scoringReference: `${phqPaper} — nine 0–3 items; original severity thresholds 5, 10, 15 and 20. A total is not an independent diagnosis or a suicide-risk clearance.`,
    requiredCitation: 'Kroenke K, Spitzer RL, Williams JBW. The PHQ-9: Validity of a Brief Depression Severity Measure. J Gen Intern Med. 2001;16:606–613. doi:10.1046/j.1525-1497.2001.016009606.x. Retain the selected official form attribution; add its Chinese-version citation once verified.',
    reviewedAt,
    evidence: [...phqFamilyEvidence, { url: phqPaper, accessedAt: reviewedAt, access: 'search-index', supports: 'Original validation and score thresholds; direct full-page access encountered a browser challenge.' }],
    safety: { status: 'pending', risk: 'high', note: 'Product release requirement: review a nonzero self-harm-item response independently of the total, show immediate support before promotion, verify regional resources, and avoid diagnosis or reassurance from a low total. Clinical/content and interaction review are outstanding.' },
    release: 'blocked',
    releaseGates: ['Obtain and verify the exact official Chinese form, provenance and reuse basis.', 'Review score mapping, intended adult audience, two-week recall wording and non-diagnostic result copy against that form.', 'Implement and verify item-level safety handling, localized help and accessible exit before release.'],
  },
  'gad-7': {
    slug: 'gad-7',
    originalSourceUrl: gadPaper,
    chineseSource: { status: 'unverified', url: phqHome, note: 'Chinese validation research exists, but no exact official Simplified Chinese form, version and corresponding translation rights were verified for this product.' },
    rightsBasis: 'The Pfizer 2010 primary announcement covers PHQ/GAD access without copyright restriction. An independently sourced Chinese translation must still be traced to its own distribution and rights evidence.',
    scoringReference: `${gadPaper} — original seven-item 0–3 scoring with thresholds 5, 10 and 15; intended as screening/severity information, with clinical follow-up for interpretation.`,
    requiredCitation: 'Spitzer RL, Kroenke K, Williams JBW, Löwe B. A Brief Measure for Assessing Generalized Anxiety Disorder: The GAD-7. Arch Intern Med. 2006;166:1092–1097. doi:10.1001/archinte.166.10.1092. Add the selected official form attribution and verified Chinese-version citation.',
    reviewedAt,
    evidence: [...phqFamilyEvidence, { url: gadPaper, accessedAt: reviewedAt, access: 'search-index', supports: 'Original validation, scoring and severity cut points.' }],
    safety: { status: 'pending', risk: 'elevated', note: 'Product release requirement: non-diagnostic wording and professional support for persistent distress or impairment; this scale must not be presented as ruling out other disorders or urgent risk.' },
    release: 'blocked',
    releaseGates: ['Verify the exact Chinese form, translation provenance and applicable reuse terms.', 'Review intended audience, two-week recall, score boundaries and Chinese result wording.', 'Verify non-diagnostic limitations, professional-help links and general immediate-help access.'],
  },
  rses: {
    slug: 'rses',
    originalSourceUrl: rsesHome,
    chineseSource: { status: 'unverified', url: rsesChineseStudy, note: 'A 2023 Chinese validation study discusses a modified seven-item form. It is not evidence that an arbitrary ten-item Chinese translation matches the original or shares its scoring. No exact ten-item Chinese form is selected or cleared.' },
    rightsBasis: 'University of Maryland Sociology explicitly states that RSES is public domain and permits translations/adaptations with scholarly attribution. This permits creating a translation, but does not verify its validity or grant rights to another translator’s particular text.',
    scoringReference: `${rsesScoring} — official 10-item scoring uses 0–3 values and five reversed items, total 0–30; item numbering must match the selected form. Do not import internet low/normal/high cutoffs as universal clinical bands.`,
    requiredCitation: 'Rosenberg M. Society and the Adolescent Self-Image. Princeton University Press; 1965. Cite the selected Chinese translation/validation separately once established.',
    reviewedAt,
    evidence: [
      { url: rsesHome, accessedAt: reviewedAt, access: 'search-index', supports: 'Developer institution public-domain and translation/adaptation statement; direct page retrieval timed out.' },
      { url: rsesScoring, accessedAt: reviewedAt, access: 'search-index', supports: 'Official scoring and advice to seek norms suited to the population; direct page retrieval timed out.' },
      { url: rsesChineseStudy, accessedAt: reviewedAt, access: 'search-index', supports: 'Original Chinese longitudinal validation flags version and item-selection issues.' },
      { url: 'https://journals.sagepub.com/doi/10.1177/003151259508100214', accessedAt: reviewedAt, access: 'search-index', supports: 'Original 1995 paper identifies syntax problems affecting Chinese RSES measurement.' },
    ],
    safety: { status: 'pending', risk: 'low', note: 'Product release requirement: describe self-reported self-esteem without diagnoses, worth judgments or unsupported clinical cutoffs. Chinese wording and interpretation review are outstanding.' },
    release: 'blocked',
    releaseGates: ['Select an exact Chinese version and establish its provenance, validity for the audience and text reuse rights.', 'Resolve item direction against that exact version; do not silently mix seven- and ten-item instruments.', 'Review non-stigmatizing interpretation and any population-specific norms before publication.'],
  },
  'asrs-6': {
    slug: 'asrs-6',
    originalSourceUrl: asrsHome,
    chineseSource: { status: 'unverified', url: asrsChinese, note: 'Harvard lists Mandarin and Traditional Chinese v1.1 six-question forms. The Mandarin PDF is indexed, but direct retrieval failed; wording, visual response shading and form attribution were not inspected.' },
    rightsBasis: 'Harvard states ASRS v1.1 six-question use is free without formal permission, requesting citation and copyright notice. Electronic recreation must preserve response choices, scoring and both shading levels. This statement must not be applied to ASRS-5 or the 18-question checklist, which have separate permission routes.',
    scoringReference: `${asrsScoring} — official scoring update located; indexed text describes a 0–24 total and four strata. Full PDF was not retrieved. Review it alongside the original shaded-response algorithm before choosing and documenting one version.`,
    requiredCitation: 'Kessler RC et al. The World Health Organization Adult ADHD Self-Report Scale (ASRS). Psychological Medicine. 2005;35(2):245–256. Copyright © New York University and President and Fellows of Harvard College. All rights reserved. Verify the exact selected form notice before reproduction.',
    reviewedAt,
    evidence: [
      { url: asrsHome, accessedAt: reviewedAt, access: 'search-index', supports: 'Official v1.1 six-question permission conditions, translation listing and distinct ASRS-5/18-question routes; direct page timed out.' },
      { url: asrsChinese, accessedAt: reviewedAt, access: 'search-index', supports: 'Official-host Mandarin PDF indexed; not a successful full-content or visual inspection.' },
      { url: asrsScoring, accessedAt: reviewedAt, access: 'search-index', supports: 'Official scoring-update document located; full-content retrieval failed, so scoring selection remains blocked.' },
    ],
    safety: { status: 'pending', risk: 'elevated', note: 'Product release requirement: adults only, screening rather than ADHD diagnosis; direct users to a qualified assessment and avoid treatment recommendations. Scoring version and compliant electronic presentation need review.' },
    release: 'blocked',
    releaseGates: ['Retrieve and inspect the official Chinese v1.1 six-question PDF and exact attribution.', 'Resolve original versus updated scoring and document the chosen validated procedure without mixing algorithms.', 'Verify electronic reproduction preserves all options and two shading levels, plus non-diagnostic result and help content.'],
  },
  pbi: {
    slug: 'pbi',
    originalSourceUrl: pbiPaper,
    chineseSource: { status: 'unverified', url: pbiChineseStudy, note: 'Liu, Li and Fang (2011) report a Chinese translation and a four-factor result in mothers of kindergarten children. The study does not establish general commercial redistribution rights or a cleared item set and model for this website.' },
    rightsBasis: 'Original publisher identifies British Psychological Society copyright. No primary-source grant covering this commercial website, electronic hosting and the chosen Chinese text was verified. The Chinese study’s reported translation permission is study-specific evidence, not permission for Colorloops.',
    scoringReference: `${pbiPaper} — original care/overprotection model; ${pbiChineseStudy} reports a different Chinese factor structure. Exact item key, parent-specific scoring and population-appropriate interpretation remain unverified; no cutoff or algorithm is approved.`,
    requiredCitation: 'Parker G, Tupling H, Brown LB. A Parental Bonding Instrument. Br J Med Psychol. 1979;52:1–10. doi:10.1111/j.2044-8341.1979.tb02487.x. Chinese research: Liu J, Li L, Fang F. Int J Nurs Stud. 2011;48:582–589. doi:10.1016/j.ijnurstu.2010.10.008. Citation is not a reuse license.',
    reviewedAt,
    evidence: [
      { url: pbiPaper, accessedAt: reviewedAt, access: 'search-index', supports: 'Original publication identity and publisher copyright.' },
      { url: pbiChineseStudy, accessedAt: reviewedAt, access: 'search-index', supports: 'Original Chinese study sample and four-factor finding, distinct from the original two-factor model.' },
      { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3080463/', accessedAt: reviewedAt, access: 'search-index', supports: 'Author manuscript describes translation permission obtained for that study; direct page access encountered a browser challenge.' },
    ],
    safety: { status: 'pending', risk: 'elevated', note: 'Product release requirement: retrospective perceptions must not diagnose parents, assign blame or establish causation. Review distress-sensitive wording, skip/exit access and support resources.' },
    release: 'blocked',
    releaseGates: ['Obtain verifiable permission for commercial electronic use and the exact Chinese text from the relevant rights holders.', 'Select and substantiate the Chinese version, factor model, scoring key and intended population.', 'Review distress-sensitive, non-diagnostic interpretation and accessible stop/help flow.'],
  },
}
