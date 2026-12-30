export const TEN_TEST_SCENARIOS = [
  {
    id: "legal-paternity",
    order: 1,
    track: "DNA",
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
    track: "DNA",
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
    track: "DNA",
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
    track: "DNA",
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
    track: "DNA",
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
    track: "DOT",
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
    track: "Drug and Alcohol",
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
    track: "Drug and Alcohol",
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
    track: "Drug and Alcohol",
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
    track: "Non-Job",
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
  // --- 5 Additional DOT Scenarios (Orders 11-15) ---
  {
    id: "dot-post-accident-clock",
    order: 11,
    track: "DOT",
    title: "DOT Post-Accident Time Windows",
    shortSubtitle: "8-hour alcohol & 32-hour drug testing deadlines under FMCSA rules",
    route: "/members/scenarios/dot-post-accident-clock",
    badge: "Scenario 11 • DOT Post-Accident",
    hookTitle: "The I-80 Midnight Jackknife & The 8-Hour Alcohol Clock",
    resultBanner: {
      severity: "warning",
      headline: "Documented Delay Log — Federal Time Windows Explained",
      detail:
        "When emergency medical care delayed a breath test past 2 hours, documenting the exact reason preserved FMCSA audit compliance.",
    },
    background:
      "After a multi-vehicle highway collision at 1:15 AM, a fleet manager panics about whether a driver receiving ER stitches missed the 2-hour and 8-hour DOT alcohol windows.",
    calmFearTakeaway:
      "Medical care always comes first; clear written reasons for delays past 2 hours (and stopping alcohol attempts at 8 hours / drug attempts at 32 hours) keep fleets compliant.",
  },
  {
    id: "dot-cold-specimen-temp",
    order: 12,
    track: "DOT",
    title: "DOT Out-of-Range Temperature Check",
    shortSubtitle: "90°F–100°F 4-minute window & mandatory immediate observed recollection",
    route: "/members/scenarios/dot-cold-specimen-temp",
    badge: "Scenario 12 • DOT Temperature",
    hookTitle: "The 86°F Cup & The Immediate Observed Recollection",
    resultBanner: {
      severity: "error",
      headline: "Temperature Out of Range — Both Specimens Shipped Under § 40.65",
      detail:
        "The collector retained the initial 86°F specimen and immediately conducted a same-gender directly observed recollection.",
    },
    background:
      "A driver hands over a cup reading 86°F within 4 minutes. Arguments erupt over whether the test should simply be thrown out or repeated under observation.",
    calmFearTakeaway:
      "Never discard an out-of-range specimen—retaining Specimen 1 and collecting Specimen 2 under direct observation protects both federal integrity and due process.",
  },
  {
    id: "dot-bat-mouthwash-wait",
    order: 13,
    track: "DOT",
    title: "DOT Breath Alcohol Confirmation Wait",
    shortSubtitle: "0.02+ BrAC screening & mandatory 15-minute observation period",
    route: "/members/scenarios/dot-bat-mouthwash-wait",
    badge: "Scenario 13 • DOT BAT 15-Min Wait",
    hookTitle: "Mouthwash at 6:55 AM & The 0.028 Screening Scare",
    resultBanner: {
      severity: "success",
      headline: "Confirmation Test 0.000 — 15-Minute Deprivation Period Cleared Residual Alcohol",
      detail:
        "Following the mandatory 15-minute wait and 0.000 air blank, the EBT confirmation test registered 0.000 BrAC.",
    },
    background:
      "A transit operator uses alcohol-based mouthwash minutes before a random BAT and blows 0.028 on the initial screening device, fearing immediate termination.",
    calmFearTakeaway:
      "The 15-minute waiting period exists specifically to eliminate mouth alcohol so an EBT confirmation test reflects true breath alcohol concentration.",
  },
  {
    id: "dot-ccf-fatal-flaw",
    order: 14,
    track: "DOT",
    title: "DOT Federal CCF Fatal vs. Correctable Flaws",
    shortSubtitle: "Bottle seals, collector signatures & Memorandum for Record (MFR)",
    route: "/members/scenarios/dot-ccf-fatal-flaw",
    badge: "Scenario 14 • DOT CCF Audit",
    hookTitle: "The Missing Donor Signature vs. The Broken Tamper Seal",
    resultBanner: {
      severity: "info",
      headline: "MFR Saved the Correctable Flaw — Fatal Flaw Rules Clarified",
      detail:
        "A missing donor printed name was corrected via MFR, whereas a broken bottle seal would have triggered an automatic lab cancellation.",
    },
    background:
      "During a busy morning rush, a collector realizes Copy 2 lacked the donor's printed phone number while another clinic had an unsealed Bottle B.",
    calmFearTakeaway:
      "Knowing the exact line between a correctable flaw (fixable by MFR) and a fatal flaw prevents unnecessary test cancellations.",
  },
  {
    id: "dot-split-bottle-b",
    order: 15,
    track: "DOT",
    title: "DOT Split Specimen (Bottle B) Rights",
    shortSubtitle: "72-hour MRO window to request re-testing at a second HHS lab",
    route: "/members/scenarios/dot-split-bottle-b",
    badge: "Scenario 15 • DOT Split Specimen",
    hookTitle: "The 72-Hour Bottle B Call That Verified the MRO Review",
    resultBanner: {
      severity: "info",
      headline: "72-Hour Split Request Honored — Independent HHS Lab Verification",
      detail:
        "The donor exercised their federal right within 72 hours of the MRO call to have Bottle B tested at a second certified laboratory.",
    },
    background:
      "A long-haul driver receives a call from the MRO about a verified non-negative Bottle A result and thinks they have no way to challenge lab handling.",
    calmFearTakeaway:
      "Split-specimen Bottle B exists to give every DOT-regulated employee an independent, second-lab check upon request within 72 hours.",
  },
  // --- 5 Additional Drug & Alcohol Scenarios (Orders 16-20) ---
  {
    id: "da-poct-faint-line",
    order: 16,
    track: "Drug and Alcohol",
    title: "POCT Rapid Cup Faint-Line Reading",
    shortSubtitle: "5-minute read window & GC/MS or LC-MS/MS lab confirmation",
    route: "/members/scenarios/da-poct-faint-line",
    badge: "Scenario 16 • POCT Rapid Cup",
    hookTitle: "The Faint Pink Line at Minute 4:50",
    resultBanner: {
      severity: "success",
      headline: "Any Visible Line = Negative — Confirmatory Policy Prevented False Flag",
      detail:
        "Even a faint control/test line within the 5-minute window is a negative screen, and any true presumptive non-negative goes to LC-MS/MS.",
    },
    background:
      "A clinic intern nearly marks a pre-employment rapid cup as 'positive' because the THC test line is lighter than the control line.",
    calmFearTakeaway:
      "In lateral-flow POCT cups, line intensity doesn't measure concentration—any visible line is negative, and lab confirmation settles any doubt.",
  },
  {
    id: "da-peth-blood-spot",
    order: 17,
    track: "Drug and Alcohol",
    title: "PEth Dried Blood Spot (DBS) Alcohol Prep",
    shortSubtitle: "Alcohol-free skin prep & 2–4 week chronic ethanol biomarker",
    route: "/members/scenarios/da-peth-blood-spot",
    badge: "Scenario 17 • PEth DBS",
    hookTitle: "The Alcohol Swab Mistake Before a PEth Fingerstick",
    resultBanner: {
      severity: "warning",
      headline: "Non-Alcohol Prep Required — Preventing Exogenous Ethanol Artifacts",
      detail:
        "Using soap and water instead of an isopropanol wipe and air-drying the DBS card for 45 minutes ensured clean lab interpretation.",
    },
    background:
      "A nurse reaches for a standard isopropyl alcohol wipe before a PEth blood spot draw for a monitoring participant.",
    calmFearTakeaway:
      "Proper non-alcohol skin prep and full card drying protect participants from avoidable pre-analytical contamination.",
  },
  {
    id: "da-healthcare-extended-panel",
    order: 18,
    track: "Drug and Alcohol",
    title: "Healthcare 20-Panel & Anesthesia Screening",
    shortSubtitle: "Propofol, Ketamine, Fentanyl, Meperidine & Kratom clinical panels",
    route: "/members/scenarios/da-healthcare-extended-panel",
    badge: "Scenario 18 • Healthcare Panel",
    hookTitle: "The ICU Pharmacist & The 20-Panel Extended Screen",
    resultBanner: {
      severity: "info",
      headline: "Specialized Matrix Verified — Standard 5-Panel Would Have Missed Key Agents",
      detail:
        "An extended healthcare panel covered anesthetic and synthetic agents with full MRO prescription verification.",
    },
    background:
      "A hospital onboarding team realizes their standard 5-panel screen doesn't cover hospital-diverted anesthetics or synthetic opioids.",
    calmFearTakeaway:
      "Matching the panel to the clinical workplace—paired with MRO prescription review—keeps patients and clinicians safe.",
  },
  {
    id: "da-oral-fluid-recent-use",
    order: 19,
    track: "Drug and Alcohol",
    title: "Oral Fluid (Saliva) Observed Drug Screen",
    shortSubtitle: "1–48 hour recent-use window & zero adulteration opportunity",
    route: "/members/scenarios/da-oral-fluid-recent-use",
    badge: "Scenario 19 • Oral Fluid",
    hookTitle: "The Warehouse Forklift Incident & The 10-Minute Oral Swab",
    resultBanner: {
      severity: "success",
      headline: "Directly Observed Swab — Zero Restroom Delays or Substitution Risk",
      detail:
        "An observed oral fluid collection after a minor rack bump detected recent-window status cleanly without shy-bladder delays.",
    },
    background:
      "After a warehouse forklift clips a pallet rack, HR needs an immediate, tamper-proof screen for recent impairment.",
    calmFearTakeaway:
      "Oral fluid testing is fast, directly observed, and ideal for detecting recent substance use within the 1–48 hour window.",
  },
  {
    id: "da-blood-bac-iodine",
    order: 20,
    track: "Drug and Alcohol",
    title: "Clinical Blood BAC & Gray-Top Tube Protocol",
    shortSubtitle: "Povidone-iodine prep & NaF/K-oxalate preservative tubes",
    route: "/members/scenarios/da-blood-bac-iodine",
    badge: "Scenario 20 • Blood BAC",
    hookTitle: "The Gray-Top Tube & The Povidone-Iodine Rule",
    resultBanner: {
      severity: "warning",
      headline: "Preservative & Non-Alcohol Prep Verified — Legal BAC Integrity Preserved",
      detail:
        "Drawing into a gray-top NaF/K-oxalate tube with povidone-iodine prep prevented post-draw fermentation and skin-prep interference.",
    },
    background:
      "A post-incident clinical blood draw risks challenge because a phlebotomist nearly used an ethanol swab and a lavender-top tube.",
    calmFearTakeaway:
      "Using the right preservative tube and non-alcohol antiseptic ensures blood toxicology results hold up under clinical and legal scrutiny.",
  },
  // --- 5 Additional Non-Job Scenarios (Orders 21-25) ---
  {
    id: "nj-scram-cam-bracelet",
    order: 21,
    track: "Non-Job",
    title: "SCRAM CAM Continuous Alcohol Monitoring",
    shortSubtitle: "24/7 transdermal perspiration sampling every 30 minutes",
    route: "/members/scenarios/nj-scram-cam-bracelet",
    badge: "Scenario 21 • SCRAM CAM",
    hookTitle: "The Ankle Bracelet & The Hairspray / Cologne Scare",
    resultBanner: {
      severity: "info",
      headline: "Transdermal Curve Distinguished — Environmental Spike vs. Consumption",
      detail:
        "SCRAM's dual-sensor absorption/elimination curve separated a brief topical aerosol spike from actual alcohol ingestion.",
    },
    background:
      "A diversion participant panics after accidentally spraying cologne near their SCRAM CAM ankle bracelet before a weekend check-in.",
    calmFearTakeaway:
      "Continuous 30-minute sampling produces distinct physiological curves that analysts use to distinguish incidental exposure from drinking.",
  },
  {
    id: "nj-probation-dilute-creatinine",
    order: 22,
    track: "Non-Job",
    title: "Probation EtG & Dilute Creatinine Flag",
    shortSubtitle: "Over-hydration vs. intentional dilution in court-ordered monitoring",
    route: "/members/scenarios/nj-probation-dilute-creatinine",
    badge: "Scenario 22 • Probation EtG",
    hookTitle: "Two Liters of Water Before Court Check-In",
    resultBanner: {
      severity: "warning",
      headline: "Negative-Dilute Flagged — Observed Recollection Cleared Compliance",
      detail:
        "Low creatinine (<20 mg/dL) triggered a dilute flag, resolved cleanly by an immediate next-morning observed collection.",
    },
    background:
      "Trying to hurry a morning probation urine drop, a participant chugs two liters of water and gets a 'Negative-Dilute' result.",
    calmFearTakeaway:
      "Normal hydration—not chugging water—prevents dilute flags, and prompt re-collection proves compliance.",
  },
  {
    id: "nj-parental-teen-consent",
    order: 23,
    track: "Non-Job",
    title: "Parental & Teen Peace-of-Mind Testing",
    shortSubtitle: "Walk-in confidential panels with minor consent & lab confirmation",
    route: "/members/scenarios/nj-parental-teen-consent",
    badge: "Scenario 23 • Parental Testing",
    hookTitle: "The High School Varsity Rumor & The Walk-In Lab Panel",
    resultBanner: {
      severity: "success",
      headline: "Lab-Confirmed Negative — Family Tension De-Escalated",
      detail:
        "With signed parental consent and neutral third-party collection, the family received an objective, confidential lab report.",
    },
    background:
      "Parents worried about a teen's sudden grade drop want objective answers without turning the kitchen table into an interrogation.",
    calmFearTakeaway:
      "Neutral walk-in lab collection with clear consent gives families reliable answers without DIY kit guesswork.",
  },
  {
    id: "nj-sober-living-recovery",
    order: 24,
    track: "Non-Job",
    title: "Sober Living & Recovery House Testing",
    shortSubtitle: "Frequent rapid screens, breathalyzers & lab confirmation backups",
    route: "/members/scenarios/nj-sober-living-recovery",
    badge: "Scenario 24 • Recovery House",
    hookTitle: "The False-Positive Cold Medicine Scare at Recovery House",
    resultBanner: {
      severity: "success",
      headline: "LC-MS/MS Cleared OTC Cross-Reactivity — Resident Kept Housing",
      detail:
        "An over-the-counter decongestant triggered a rapid amphetamine screen before confirmatory LC-MS/MS proved zero illicit use.",
    },
    background:
      "A sober-living resident takes an OTC cold remedy and fails a house rapid cup, risking immediate eviction.",
    calmFearTakeaway:
      "Confirmatory lab testing separates OTC cross-reactivity from true relapse, protecting residents who are genuinely in recovery.",
  },
  {
    id: "nj-pain-mgmt-pre-surgical",
    order: 25,
    track: "Non-Job",
    title: "Pre-Surgical & Pain Management Compliance",
    shortSubtitle: "Verifying prescribed medication adherence & metabolite ratios",
    route: "/members/scenarios/nj-pain-mgmt-pre-surgical",
    badge: "Scenario 25 • Pain Management",
    hookTitle: "The Missing Pill Metabolite Before Orthopedic Surgery",
    resultBanner: {
      severity: "info",
      headline: "Quantitative LC-MS/MS Explained — Surgical Clearance Maintained",
      detail:
        "Documenting exact dosing time and running quantitative metabolite confirmation verified the patient was taking their prescription properly.",
    },
    background:
      "A chronic pain patient's pre-op screen looks unexpected on a basic immunoassay, threatening to delay knee replacement surgery.",
    calmFearTakeaway:
      "Listing all prescriptions with exact dosing times—and using quantitative LC-MS/MS—keeps surgical and pain-management care on track.",
  },
];
