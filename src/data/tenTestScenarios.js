export const TEN_TEST_SCENARIOS = [
  {
    id: "legal-paternity",
    order: 1,
    title: "Legal Paternity & Kinship DNA",
    shortSubtitle: "Court-admissible buccal swabs with ID, photo & tamper seals",
    route: "/members/scenarios/vip-penthouse-paternity",
    badge: "Scenario 1 • Legal DNA",
    hookTitle: "The Penthouse NDA & The Alleged Stand-In",
    resultBanner: {
      severity: "success",
      headline: "Chain-of-Custody Verified — Impostor Attempt Rejected at Check-In",
      detail:
        "An alleged father tried to send his roommate with a forged note. Collector ID checks and donor photography stopped the swap before a swab ever touched a cheek.",
    },
    background:
      "After a tabloid rumor linked a tech founder to a newborn, both sides agreed to court-admissible paternity testing. Fear of a media leak—and a panicked attempt to substitute a lookalike—made strict chain-of-custody non-negotiable.",
    calmFearTakeaway:
      "You don't have to trust the other party's honesty; verified ID, photos, and sealed envelopes protect innocent test-takers from framing or swaps.",
  },
  {
    id: "nipp",
    order: 2,
    title: "Non-Invasive Prenatal Paternity (NIPP)",
    shortSubtitle: "Maternal blood cffDNA + alleged father swab (as early as 7–9 weeks)",
    route: "/members/scenarios/virginia-nipp-exclusion",
    badge: "Scenario 2 • NIPP Exclusion",
    hookTitle: "Virginia's 9-Week Ex-Boyfriend Exclusion",
    resultBanner: {
      severity: "error",
      headline: "Laboratory Result: NEGATIVE — EXCLUDED (0.00%)",
      detail:
        "Cell-free fetal DNA from Virginia's blood draw excluded the ex-boyfriend before delivery—no amniocentesis required.",
    },
    background:
      "Virginia is 9 weeks pregnant and her ex-boyfriend denies paternity. Ambient Streck tubes and witnessed buccal swabs deliver answers early without invasive risk.",
    calmFearTakeaway:
      "Prenatal answers don't require risky procedures—and a clean exclusion can end months of dread.",
  },
  {
    id: "indirect-kinship",
    order: 3,
    title: "Indirect Kinship & Survivor Benefits DNA",
    shortSubtitle: "Grandparentage, sibship, avuncular & Y-STR without a direct sample",
    route: "/members/scenarios/benefits-in-danger",
    badge: "Scenario 3 • Indirect Kinship",
    hookTitle: "Benefits in Danger: Four Kids, One Rig, Three Mothers",
    resultBanner: {
      severity: "info",
      headline: "Indirect Kinship Strategy — Grandparentage + Sibship + Y-STR",
      detail:
        "When no direct sample survives, pairing mothers with living paternal relatives isolates obligate paternal markers.",
    },
    background:
      "After an offshore rig blowout, four children across three mothers need survivor verification using living grandparents, a half-brother, and Y-STR.",
    calmFearTakeaway:
      "A missing person or unpreserved sample doesn't automatically end a family's legal options.",
  },
  {
    id: "immigration-dna",
    order: 4,
    title: "Immigration DNA Testing",
    shortSubtitle: "Embassy-controlled collections & AABB-accredited lab transfers",
    route: "/members/scenarios/fiance-visa-embassy-swab",
    badge: "Scenario 4 • Immigration",
    hookTitle: "The Embassy Swab That Saved a Fiancé Visa",
    resultBanner: {
      severity: "warning",
      headline: "Paperwork Mismatch Flagged — Controlled Swabs Cleared the File",
      detail:
        "A clerical typo threatened a petition until accredited dual-site collection confirmed biological kinship.",
    },
    background:
      "When consular officers question family ties, home kits are worthless. Split domestic/consular collections keep both sides aligned.",
    calmFearTakeaway:
      "Bureaucratic delays feel terrifying, but accredited testing gives adjudicators objective proof.",
  },
  {
    id: "post-mortem-dna",
    order: 5,
    title: "Post-Mortem & Forensic DNA",
    shortSubtitle: "Preserved specimens, tissue cards & estate chain-of-custody",
    route: "/members/scenarios/funeral-home-lockbox",
    badge: "Scenario 5 • Post-Mortem",
    hookTitle: "The Funeral Home Lockbox & The Contested Will",
    resultBanner: {
      severity: "info",
      headline: "Tamper Seals Intact — Specimen Accepted for Probate Review",
      detail: "Documented storage logs defeated claims that a relative altered a retained sample.",
    },
    background:
      "Heirs clash over an estate while opposing counsel challenges whether a stored specimen actually belongs to the decedent.",
    calmFearTakeaway: "Clear custody logs turn courtroom mudslinging into verifiable lab evidence.",
  },
  {
    id: "dot-collection",
    order: 6,
    title: "DOT Collection (49 CFR Part 40)",
    shortSubtitle: "Federal urine, BAT, saliva ASD, CCFs & shy-bladder rules",
    route: "/members/scenarios/tour-bus-shy-bladder",
    badge: "Scenario 6 • DOT 49 CFR Part 40",
    hookTitle: "The Vegas Tour Bus, Shy Bladder & Observed Split",
    resultBanner: {
      severity: "warning",
      headline: "Procedural Compliance — Medical Evaluation & Split-Sample Rights",
      detail:
        "A nervous driver feared an automatic refusal until Part 40 hydration/medical review rules were explained.",
    },
    background:
      "Before a high-profile charter run, a driver can't produce volume on the first try and panics over 'refusal to test' rumors.",
    calmFearTakeaway:
      "Knowing the exact federal rules prevents accidental refusals and protects rights on both sides.",
  },
  {
    id: "non-dot-multipanel",
    order: 7,
    title: "Non-DOT Multi-Panel & POCT",
    shortSubtitle: "Instant screens, lab confirmation & MRO review",
    route: "/members/scenarios/wellness-clinic-poppy-gate",
    badge: "Scenario 7 • Non-DOT Panel",
    hookTitle: "Poppy-Gate at the Executive Retreat",
    resultBanner: {
      severity: "success",
      headline: "Confirmatory LC-MS/MS — Non-Negative Instant Cleared",
      detail:
        "A bakery spread sparked rumors before lab confirmation separated dietary noise from substance use.",
    },
    background:
      "An instant screen flags a non-negative result right before a promotion review, turning the office rumor mill into a crisis.",
    calmFearTakeaway:
      "A screening flag is not a final verdict—confirmatory lab testing and medical review exist for a reason.",
  },
  {
    id: "hair-nail-tox",
    order: 8,
    title: "Hair & Nail Follicle Toxicology",
    shortSubtitle: "Extended detection windows & cosmetic/environmental caveats",
    route: "/members/scenarios/bleached-balayage-alibi",
    badge: "Scenario 8 • Hair & Nail",
    hookTitle: "Bleached Balayage, Nail Extensions & The 90-Day Alibi",
    resultBanner: {
      severity: "warning",
      headline: "Matrix Reality Check — Dye & Polish Don't Guarantee a Pass",
      detail:
        "Clients often worry salon treatments ruin tests or expect hair dye to hide history; labs evaluate wash/extraction controls.",
    },
    background:
      "A contractor asks whether salon bleach invalidates hair testing while a co-worker insists nail keratin is an impenetrable vault.",
    calmFearTakeaway:
      "Understanding window limits and wash protocols sets realistic expectations before you book.",
  },
  {
    id: "alcohol-biomarkers",
    order: 9,
    title: "Alcohol Biomarkers (EtG & PEth)",
    shortSubtitle: "Short- vs. multi-week alcohol markers & incidental exposure",
    route: "/members/scenarios/kombucha-brunch-blood-test",
    badge: "Scenario 9 • EtG & PEth",
    hookTitle: "Kombucha Brunch vs. The Monday Compliance Screen",
    resultBanner: {
      severity: "info",
      headline: "Context Matters — Interpreting Metabolites Without Guesswork",
      detail:
        "Social-media myths overstate how often everyday products cross confirmatory thresholds, yet disclosure still matters.",
    },
    background:
      "Someone spirals after drinking fermented tea and using sanitizer before a program check-in.",
    calmFearTakeaway:
      "Disclosing medications, OTCs, and diet upfront—paired with validated lab cutoffs—reduces misinterpretation.",
  },
  {
    id: "court-custody-monitoring",
    order: 10,
    title: "Court, Custody & Monitoring",
    shortSubtitle: "SCRAM, Soberlink, attested collections & parenting-time logs",
    route: "/members/scenarios/custody-exchange-breathalyzer",
    badge: "Scenario 10 • Court & Custody",
    hookTitle: "The Custody Exchange Blow-By-Blow",
    resultBanner: {
      severity: "success",
      headline: "Objective Records — Lowering Conflict in High-Stress Cases",
      detail:
        "Scheduled, verified check-ins replace parking-lot arguments with verifiable timelines.",
    },
    background:
      "In a contested parenting case, both parents dread false accusations during weekend exchanges.",
    calmFearTakeaway:
      "Structured monitoring often calms courts—and protects parents who are genuinely staying compliant.",
  },
];
