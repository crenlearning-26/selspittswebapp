export const COURSE_SCENARIOS = [
  // ---------------------------------------------------------------------------
  // DOT COLLECTION (49 CFR PART 40) - 10 SCENARIOS
  // ---------------------------------------------------------------------------
  {
    id: "dot-1",
    order: 1,
    title: "DOT 5-Panel Urine Drug Screen & Covered Agencies",
    shortSubtitle: "49 CFR Part 40 Subpart F & § 40.85",
    route: "/members/scenarios/dot-1",
    badge: "DOT Scenario 1 • 5-Panel Urine",
    hookTitle: "The 35 mL Partial Void on a Random FMCSA Test",
    resultBanner: {
      severity: "warning",
      headline: "Insufficient Volume (< 45 mL) — Shy Bladder Procedure Initiated",
      detail:
        "Under 49 CFR § 40.193, the 35 mL specimen was discarded immediately and the 3-hour / 40-oz fluid protocol began—two separate voids are never combined.",
    },
    background:
      "An FMCSA commercial driver arrives for a random DOT 5-panel test and hands over only 35 mL of urine. Rather than guessing or trying to combine voids later, the collector follows exact Part 40 volume and split-specimen rules (≥ 30 mL Bottle A, ≥ 15 mL Bottle B).",
    participants: [
      {
        role: "FMCSA Commercial Driver",
        sample: "Initial 35 mL void (discarded) -> Subsequent ≥ 45 mL split void",
        verification: "Government/CDL photo ID, donor-initialed Bottle A & B seals",
      },
      {
        role: "DOT Certified Collector",
        sample: "Federal CCF Step 1–4 documentation & 90°F–100°F temp check",
        verification: "4-minute temperature read, restroom bluing, tamper-evident seals",
      },
    ],
    calmFearTakeaway:
      "Knowing the 45 mL minimum and shy-bladder rules prevents invalid collections and protects the driver from an accidental refusal.",
  },
  {
    id: "dot-2",
    order: 2,
    title: "DOT Breath Alcohol Test (BAT) & EBT Protocol",
    shortSubtitle: "49 CFR Part 40 Subparts J–N",
    route: "/members/scenarios/dot-2",
    badge: "DOT Scenario 2 • Breath Alcohol",
    hookTitle: "The 0.034 Screening Read & Mandatory 15-Minute Wait",
    resultBanner: {
      severity: "info",
      headline: "Screening ≥ 0.02 BrAC — Confirmation Executed After 15-Minute Wait",
      detail:
        "Continuous observation during the 15-minute wait and a 0.00 air blank ensured no residual mouth alcohol skewed the EBT confirmation.",
    },
    background:
      "A transit bus operator blows a 0.034 on the initial screening test. The BAT instructs the operator not to eat, drink, smoke, or put anything in their mouth for 15 minutes, keeps them under observation, runs an air blank (0.00), and performs the confirmation test.",
    participants: [
      {
        role: "Transit Bus Operator",
        sample: "Initial EBT Screening (0.034) + 15-Min Wait + EBT Confirmation",
        verification: "Photo ID, Alcohol Testing Form (ATF) signature",
      },
      {
        role: "Breath Alcohol Technician (BAT)",
        sample: "NHTSA-approved EBT device & 0.00 pre-confirmation air blank",
        verification: "Sequential ATF printout & continuous 15-minute observation",
      },
    ],
    calmFearTakeaway:
      "The mandatory 15-minute wait and 0.00 air blank protect drivers from false highs caused by residual mouth alcohol.",
  },
  {
    id: "dot-3",
    order: 3,
    title: "DOT Saliva Alcohol Screening (ASD)",
    shortSubtitle: "49 CFR Part 40 § 40.245",
    route: "/members/scenarios/dot-3",
    badge: "DOT Scenario 3 • Saliva ASD",
    hookTitle: "Remote Pipeline Site ASD Screen Triggering EBT Confirmation",
    resultBanner: {
      severity: "warning",
      headline: "ASD Screen ≥ 0.02 — Immediate EBT Confirmation Required",
      detail:
        "A saliva Alcohol Screening Device cannot confirm a result on its own; any ≥ 0.02 reading must be confirmed on an NHTSA-approved EBT within 15–30 minutes.",
    },
    background:
      "At a remote pipeline site, a Screening Test Technician (STT) uses a saliva ASD and observes a ≥ 0.02 color change. Because an ASD cannot perform a confirmation test, the STT immediately arranges an EBT confirmation test within the 15-to-30-minute window.",
    participants: [
      {
        role: "Pipeline Operator",
        sample: "Saliva ASD swab (≥ 0.02) followed by EBT breath confirmation",
        verification: "Photo ID, ATF Step 2 signature",
      },
      {
        role: "Screening Test Technician (STT)",
        sample: "Unexpired NHTSA-approved ASD read within exact time window",
        verification: "Lot/expiration check & timely EBT handoff",
      },
    ],
    calmFearTakeaway:
      "An ASD is only a screening tool—definitive EBT confirmation ensures accuracy before any regulatory action.",
  },
  {
    id: "dot-4",
    order: 4,
    title: "DOT Directly Observed Urine Collection",
    shortSubtitle: "49 CFR Part 40 § 40.67",
    route: "/members/scenarios/dot-4",
    badge: "DOT Scenario 4 • Direct Observation",
    hookTitle: "Return-to-Duty Mandatory Same-Gender Observation",
    resultBanner: {
      severity: "info",
      headline: "49 CFR § 40.67(b) — Direct Observation Mandatory for RTD & Follow-Up",
      detail:
        "Same-gender observation with the mid-thigh clothing check is required by federal law for all Return-to-Duty and Follow-Up collections.",
    },
    background:
      "A driver returning from a DOT violation arrives for a Return-to-Duty (RTD) test. Under § 40.67(b), ALL Return-to-Duty and Follow-Up urine collections must be conducted under same-gender direct observation.",
    participants: [
      {
        role: "Returning Driver",
        sample: "Directly observed 45 mL split urine specimen",
        verification: "Mid-thigh clothing check, photo ID, CCF 'Observed' box checked",
      },
      {
        role: "Same-Gender Observer / Collector",
        sample: "Direct visual confirmation of urine stream into cup",
        verification: "Observer name documented on Federal CCF",
      },
    ],
    calmFearTakeaway:
      "Direct observation is a standard, strictly regulated safeguard—knowing when it applies prevents surprise or refusal disputes.",
  },
  {
    id: "dot-5",
    order: 5,
    title: "DOT Oral Fluid (Saliva) Drug Collection",
    shortSubtitle: "49 CFR Part 40 Subpart D & § 40.72",
    route: "/members/scenarios/dot-5",
    badge: "DOT Scenario 5 • Oral Fluid",
    hookTitle: "Shy-Bladder Alternative Under Direct Collector Observation",
    resultBanner: {
      severity: "success",
      headline: "Oral Fluid Methodology — Inherently Observed & Tamper-Resistant",
      detail:
        "Following the 10-minute dry-mouth wait, split oral fluid tubes eliminate restroom substitution and synthetic urine fraud.",
    },
    background:
      "A donor has a documented shy-bladder medical condition or an observed collection is needed when no same-gender urine observer is available—oral fluid provides a directly observed alternative once HHS-certified labs are operational.",
    participants: [
      {
        role: "DOT Donor",
        sample: "10-minute dry-mouth wait + oral fluid swab split into Tubes A & B",
        verification: "Mouth inspection, photo ID, donor-initialed tube seals",
      },
      {
        role: "DOT Oral Fluid Collector",
        sample: "Continuous visual observation during collection",
        verification: "Volume indicator verification & Federal CCF seals",
      },
    ],
    calmFearTakeaway:
      "Oral fluid testing offers a dignified, directly observed alternative when urine collection is not feasible.",
  },
  {
    id: "dot-6",
    order: 6,
    title: "DOT Collection Event Types & Federal Time Windows",
    shortSubtitle: "49 CFR Part 40 & FMCSA § 382.301–309",
    route: "/members/scenarios/dot-6",
    badge: "DOT Scenario 6 • Post-Accident Windows",
    hookTitle: "The 8:00 AM Crash & The 8-Hour / 32-Hour Clock",
    resultBanner: {
      severity: "warning",
      headline: "Strict Federal Deadlines — 8 Hours (Alcohol) & 32 Hours (Drugs)",
      detail:
        "Any delay beyond 8 hours for alcohol or 32 hours for drugs requires documented employer explanation under DOT regulations.",
    },
    background:
      "A CDL driver is involved in a DOT-qualifying fatal accident at 8:00 AM. The employer must complete the DOT alcohol test within 8 hours (by 4:00 PM) and the DOT drug test within 32 hours, using a Federal CCF with Post-Accident checked.",
    participants: [
      {
        role: "CDL Driver",
        sample: "Post-Accident EBT Alcohol (< 8 hrs) & 5-Panel Urine (< 32 hrs)",
        verification: "Photo ID, Federal CCF Step 1 'Post-Accident' checked",
      },
      {
        role: "DER / Collector",
        sample: "Time-stamped ATF & Federal CCF",
        verification: "Written delay log if window cannot be met",
      },
    ],
    calmFearTakeaway:
      "Tracking the 8-hour and 32-hour windows and marking the right CCF reason protects both compliance and audit readiness.",
  },
  {
    id: "dot-7",
    order: 7,
    title: "Shy Bladder & Insufficient Specimen Procedures",
    shortSubtitle: "49 CFR Part 40 § 40.193",
    route: "/members/scenarios/dot-7",
    badge: "DOT Scenario 7 • Shy Bladder",
    hookTitle: "10:00 AM Insufficient Void Resolved at 11:20 AM",
    resultBanner: {
      severity: "success",
      headline: "Protocol Followed — 50 mL Specimen Collected Within 3-Hour Window",
      detail:
        "By discarding the 25 mL void, offering 8 oz water every 30 minutes (up to 40 oz), and keeping the donor on-site, a valid split specimen was achieved.",
    },
    background:
      "At 10:00 AM a driver voids 25 mL. The collector discards it, logs 'Shy bladder started 10:00 AM', provides 8 oz water every 30 minutes (up to 40 oz), and at 11:20 AM the driver provides 50 mL, which is split and sealed.",
    participants: [
      {
        role: "DOT Driver",
        sample: "25 mL discarded -> 50 mL full split specimen at 11:20 AM",
        verification: "Remained on-site under continuous collector observation",
      },
      {
        role: "DOT Collector",
        sample: "Fluid log (≤ 40 oz over ≤ 3 hours) & CCF time notes",
        verification: "Never combined two partial voids",
      },
    ],
    calmFearTakeaway:
      "Even if a donor cannot provide 45 mL right away, the 3-hour hydration window and MRO medical review protect legitimate medical cases.",
  },
  {
    id: "dot-8",
    order: 8,
    title: "Specimen Temperature, Adulteration & Validity Checks",
    shortSubtitle: "49 CFR Part 40 § 40.65 & § 40.93",
    route: "/members/scenarios/dot-8",
    badge: "DOT Scenario 8 • Temperature Check",
    hookTitle: "The 86°F Specimen & Immediate Observed Recollection",
    resultBanner: {
      severity: "error",
      headline: "Temperature Out of Range (86°F) — Observed Recollection Triggered",
      detail:
        "Both the original 86°F specimen and an immediate same-gender directly observed specimen must be shipped to the lab under separate CCFs.",
    },
    background:
      "A donor hands over a specimen at 86°F (below the 90°F–100°F range). The collector marks 'No' for temperature in range, retains the 86°F specimen to send to the lab, and immediately conducts a second collection under direct observation.",
    participants: [
      {
        role: "DOT Donor",
        sample: "86°F original specimen + immediate observed second specimen",
        verification: "Two separate Federal CCFs, cross-referenced in remarks",
      },
      {
        role: "DOT Collector",
        sample: "4-minute temperature strip check & SVT lab submission",
        verification: "Same-gender observation for second collection",
      },
    ],
    calmFearTakeaway:
      "Retaining the out-of-range sample AND collecting an observed second specimen ensures lab Specimen Validity Testing (SVT) settles the issue objectively.",
  },
  {
    id: "dot-9",
    order: 9,
    title: "Split Specimen Rights & MRO Verification",
    shortSubtitle: "49 CFR Part 40 Subpart G & § 40.171",
    route: "/members/scenarios/dot-9",
    badge: "DOT Scenario 9 • Split Specimen",
    hookTitle: "The 72-Hour Bottle B Retest Request",
    resultBanner: {
      severity: "info",
      headline: "Due Process Protected — Bottle B Sent to Second HHS-Certified Lab",
      detail:
        "After MRO notification of a Bottle A positive, the driver exercised their federal right within 72 hours to have sealed Bottle B tested independently.",
    },
    background:
      "A driver's Bottle A tests positive for amphetamines. The MRO interviews the driver, confirms no valid prescription, and informs the driver they have 72 hours to request Bottle B be tested at a second HHS-certified lab.",
    participants: [
      {
        role: "DOT Driver",
        sample: "Bottle B (≥ 15 mL) held sealed at primary lab",
        verification: "72-hour request window after MRO interview",
      },
      {
        role: "Medical Review Officer (MRO)",
        sample: "Confidential medical interview & prescription verification",
        verification: "Directs Bottle B transfer to second certified lab",
      },
    ],
    calmFearTakeaway:
      "Every DOT donor has MRO medical review and 72-hour Bottle B split-specimen rights before results are finalized.",
  },
  {
    id: "dot-10",
    order: 10,
    title: "Federal CCF Error Correction & Fatal Flaws",
    shortSubtitle: "49 CFR Part 40 §§ 40.199–40.205",
    route: "/members/scenarios/dot-10",
    badge: "DOT Scenario 10 • CCF Correction",
    hookTitle: "The Unchecked Temperature Box Saved by an MFR",
    resultBanner: {
      severity: "success",
      headline: "Correctable Flaw Resolved — Signed MFR Kept Test Valid",
      detail:
        "Unlike fatal flaws (ID mismatch or broken Bottle A seal), a missing temperature checkbox is correctable via a signed Memorandum for the Record within 5 business days.",
    },
    background:
      "A collector forgets to check the temperature 'Yes' box on Step 2 of the CCF. The lab flags a correctable flaw; the collector completes and signs an MFR within 5 business days so the test remains valid.",
    participants: [
      {
        role: "DOT Collector",
        sample: "Memorandum for the Record (MFR) verifying temp was in range",
        verification: "Signed & submitted within 5 business days per § 40.205",
      },
      {
        role: "HHS-Certified Lab",
        sample: "Intact Bottle A & B seals with matching specimen IDs",
        verification: "Holds specimen until MFR clears correctable flaw",
      },
    ],
    calmFearTakeaway:
      "Understanding fatal vs. correctable flaws prevents unnecessary test cancellations when minor paperwork slips happen.",
  },

  // ---------------------------------------------------------------------------
  // DRUG & ALCOHOL TESTING (NON-DOT WORKPLACE & CLINICAL) - 10 SCENARIOS
  // ---------------------------------------------------------------------------
  {
    id: "da-1",
    order: 1,
    title: "Multi-Panel Urine Drug Screens (5, 10, 12, and 14-Panel)",
    shortSubtitle: "SAMHSA Workplace Guidelines & CAP Forensic Drug Testing",
    route: "/members/scenarios/da-1",
    badge: "Non-DOT Scenario 1 • Multi-Panel",
    hookTitle: "Why a 5-Panel Screen Missed Synthetic & Prescription Opioids",
    resultBanner: {
      severity: "info",
      headline: "12-Panel Selected — Covering Oxycodone, Buprenorphine, Fentanyl & Tramadol",
      detail:
        "Using a Non-DOT COC form (never a Federal DOT CCF) with a 12-panel screen closed the synthetic opioid gap for a safety-sensitive warehouse.",
    },
    background:
      "A warehouse employer requests a 12-panel pre-employment screen to include Oxycodone, Buprenorphine, Fentanyl, and Tramadol—substances that a standard 5-panel screen would miss.",
    participants: [
      {
        role: "Warehouse Applicant",
        sample: "Witnessed Non-DOT Urine Specimen (≥ 30–45 mL)",
        verification: "Photo ID, Non-DOT COC form, 90°F–100°F temp check",
      },
      {
        role: "Clinic Collector",
        sample: "12-Panel Lab Requisition & SVT Validity Screen",
        verification: "Tamper-evident seal & MRO review for prescriptions",
      },
    ],
    calmFearTakeaway:
      "Matching the right panel size to workplace risks—and pairing positives with MRO prescription checks—keeps hiring fair and accurate.",
  },
  {
    id: "da-2",
    order: 2,
    title: "Instant / Point-of-Care (POCT) Rapid Drug Cups",
    shortSubtitle: "FDA 510(k) Immunoassay & Lab Confirmation",
    route: "/members/scenarios/da-2",
    badge: "Non-DOT Scenario 2 • POCT Cup",
    hookTitle: "The Faint Amphetamine Line at 5 Minutes",
    resultBanner: {
      severity: "success",
      headline: "Immunoassay Rule — Any Visible Test Line (Even Faint) Is Negative",
      detail:
        "Training prevented an erroneous adverse action; presumptive non-negatives must always go to GC/MS or LC-MS/MS confirmation.",
    },
    background:
      "A POCT cup shows a faint line for amphetamines at 5 minutes. Under immunoassay rules, ANY visible line—even faint—is a negative result; only the complete absence of a test line is a presumptive non-negative requiring lab confirmation.",
    participants: [
      {
        role: "Job Candidate",
        sample: "On-site POCT Rapid Cup read at exact 5-minute window",
        verification: "Temperature check (90°F–100°F) & photo ID",
      },
      {
        role: "Testing Coordinator",
        sample: "Proper 5-minute read & COC shipping for any non-negative",
        verification: "Never takes adverse action without GC/MS or LC-MS/MS",
      },
    ],
    calmFearTakeaway:
      "A faint line is still a negative, and no rapid screen is final until confirmed by mass spectrometry.",
  },
  {
    id: "da-3",
    order: 3,
    title: "Oral Fluid (Saliva) Lab & Rapid Drug Tests",
    shortSubtitle: "SAMHSA Oral Fluid Guidelines",
    route: "/members/scenarios/da-3",
    badge: "Non-DOT Scenario 3 • Oral Fluid",
    hookTitle: "On-Site Post-Accident Screen Without a Restroom",
    resultBanner: {
      severity: "success",
      headline: "Recent-Use Detection (1–48 Hours) Under Direct Observation",
      detail:
        "Oral fluid swabbing after a 10-minute dry-mouth wait captured recent use on-site without restroom substitution risks.",
    },
    background:
      "A post-accident workplace test needs to detect very recent THC or cocaine use (within the last 1–48 hours) on-site with no restroom available; oral fluid is ideal.",
    participants: [
      {
        role: "Employee",
        sample: "10-minute dry-mouth wait + observed oral fluid swab",
        verification: "Mouth inspection & photo ID",
      },
      {
        role: "On-Site Collector",
        sample: "Saturation indicator check & Non-DOT COC seal",
        verification: "Continuous observation throughout collection",
      },
    ],
    calmFearTakeaway:
      "Oral fluid focuses on recent 1–48 hour use and eliminates awkward restroom delays.",
  },
  {
    id: "da-4",
    order: 4,
    title: "Hair Follicle Drug Testing (5-Panel to 17-Panel)",
    shortSubtitle: "Society of Hair Testing (SoHT) & CAP Standards",
    route: "/members/scenarios/da-4",
    badge: "Non-DOT Scenario 4 • Hair Follicle",
    hookTitle: "The Shaved-Head Donor & Body Hair Protocol",
    resultBanner: {
      severity: "info",
      headline: "Body Hair Collected Under COC — 90-Day Lookback Preserved",
      detail:
        "When head hair was < 1.5 inches, the collector documented 'No head hair available' and collected ~100 mg of body hair per lab protocol.",
    },
    background:
      "A donor arrives with a completely shaved head. The collector documents 'No head hair available' and collects body hair (chest, arm, or leg) into a foil packet under Non-DOT Chain of Custody.",
    participants: [
      {
        role: "Donor",
        sample: "~100 mg body hair (since head hair was shaved)",
        verification: "Photo ID, documented collection site, signed COC foil",
      },
      {
        role: "Collector",
        sample: "Foil alignment & tamper-evident COC envelope",
        verification: "Never accepts donor-brought hair from home",
      },
    ],
    calmFearTakeaway:
      "Labs have clear body-hair and wash protocols so shaved heads or salon treatments don't derail legitimate testing.",
  },
  {
    id: "da-5",
    order: 5,
    title: "Fingernail & Toenail Drug Testing",
    shortSubtitle: "Forensic Keratin Matrix Toxicology Standards",
    route: "/members/scenarios/da-5",
    badge: "Non-DOT Scenario 5 • Nail Testing",
    hookTitle: "Alopecia Accommodation Using Keratin Nail Clippings",
    resultBanner: {
      severity: "success",
      headline: "3–12 Month Keratin Window — Polish-Free ~100 mg Sample Accepted",
      detail:
        "Removing nail polish/acrylics and collecting 2–3 mm clippings across all 10 nails provided a reliable long-term alternative to hair.",
    },
    background:
      "An individual with alopecia (no head or body hair) needs a long-term abstinence test; fingernail clippings provide a 3-to-6-month window, and toenails provide up to 12 months.",
    participants: [
      {
        role: "Donor with Alopecia",
        sample: "~100 mg clean, polish-free nail clippings",
        verification: "Washed hands/feet, polish removed, photo ID",
      },
      {
        role: "Collector",
        sample: "Observed clipping into sealed COC foil packet",
        verification: "Weight verified to avoid Quantity Not Sufficient (QNS)",
      },
    ],
    calmFearTakeaway:
      "Nail testing gives individuals without hair an accurate, medically respectful way to prove long-term abstinence.",
  },
  {
    id: "da-6",
    order: 6,
    title: "EtG / EtS Urine Alcohol Testing (80-Hour Alcohol Test)",
    shortSubtitle: "SAMHSA Advisory on EtG & EtS",
    route: "/members/scenarios/da-6",
    badge: "Non-DOT Scenario 6 • EtG / EtS",
    hookTitle: "Monday Morning EtG/EtS Check After a 0.00 Breathalyzer",
    resultBanner: {
      severity: "warning",
      headline: "72–80 Hour Biomarker Window — Dual EtG + EtS & 500 ng/mL Cutoff",
      detail:
        "Testing both EtG and EtS at a 500 ng/mL cutoff distinguishes weekend drinking from incidental sanitizer/mouthwash exposure.",
    },
    background:
      "A recovery program tests a participant Monday morning for weekend drinking. Breath alcohol is 0.00, but EtG/EtS detects ethanol metabolites for up to 72–80 hours.",
    participants: [
      {
        role: "Program Participant",
        sample: "30–45 mL COC Urine Specimen",
        verification: "Temperature check, creatinine normalization, photo ID",
      },
      {
        role: "Toxicology Lab",
        sample: "LC-MS/MS EtG + EtS quantification (500 ng/mL cutoff)",
        verification: "EtS stability prevents bacterial EtG degradation errors",
      },
    ],
    calmFearTakeaway:
      "Using a 500 ng/mL cutoff and testing both EtG and EtS protects compliant participants from incidental exposure myths.",
  },
  {
    id: "da-7",
    order: 7,
    title: "PEth (Phosphatidylethanol) Blood Spot Alcohol Test",
    shortSubtitle: "Clinical & Forensic PEth Biomarker Guidelines",
    route: "/members/scenarios/da-7",
    badge: "Non-DOT Scenario 7 • PEth DBS",
    hookTitle: "Clearing Kombucha & Sanitizer Claims With a PEth Blood Spot",
    resultBanner: {
      severity: "info",
      headline: "2–4 Week Ethanol Biomarker — Unaffected by Hand Sanitizer or Hydration",
      detail:
        "Because PEth forms in red blood cells only in the presence of significant blood ethanol, a DBS test resolves disputes over incidental exposure.",
    },
    background:
      "A pilot or custody litigant claims elevated EtG came from kombucha or hand sanitizer; a PEth DBS test (typically > 20 ng/mL) evaluates chronic/heavy alcohol consumption over the past 2–4 weeks.",
    participants: [
      {
        role: "Donor",
        sample: "Lancet fingerstick spotted onto Dried Blood Spot (DBS) card",
        verification: "Alcohol-free skin prep, 30–60 min air-dry before sealing",
      },
      {
        role: "Collector",
        sample: "Sealed DBS card under Non-DOT COC",
        verification: "No touching filter circles; dry card prevents bacterial growth",
      },
    ],
    calmFearTakeaway:
      "PEth is unaffected by water loading or hand sanitizer, giving both parties objective 2–4 week clarity.",
  },
  {
    id: "da-8",
    order: 8,
    title: "Blood Drug & Alcohol Panel (BAC & Toxicology)",
    shortSubtitle: "CLIA & Forensic Phlebotomy Standards",
    route: "/members/scenarios/da-8",
    badge: "Non-DOT Scenario 8 • Blood BAC",
    hookTitle: "Post-Accident Hospital Draw With Non-Alcohol Skin Prep",
    resultBanner: {
      severity: "success",
      headline: "Forensic Blood Draw — Povidone-Iodine & Gray-Top NaF Tubes",
      detail:
        "Using non-alcohol antiseptic and sodium fluoride/potassium oxalate tubes prevented external contamination and post-draw fermentation.",
    },
    background:
      "After a severe industrial accident, a hospital phlebotomist draws gray-top tubes using iodine prep so exact Blood Alcohol Concentration (BAC) and active parent drug levels are preserved.",
    participants: [
      {
        role: "Injured Employee",
        sample: "Venipuncture into gray-top (NaF / K-oxalate) tubes",
        verification: "ID wristband/photo ID & tamper-evident tube seals",
      },
      {
        role: "Licensed Phlebotomist",
        sample: "Non-alcohol (povidone-iodine) skin prep",
        verification: "Gentle tube inversion & COC time-of-draw log",
      },
    ],
    calmFearTakeaway:
      "Proper non-alcohol skin prep and preservative tubes ensure hospital BAC results are medically and legally accurate.",
  },
  {
    id: "da-9",
    order: 9,
    title: "Healthcare & Professional Extended Panels (14–20 Panel)",
    shortSubtitle: "State Monitoring Program & Hospital Compliance",
    route: "/members/scenarios/da-9",
    badge: "Non-DOT Scenario 9 • Healthcare Panel",
    hookTitle: "The 20-Panel Surgical Diversion Screen",
    resultBanner: {
      severity: "warning",
      headline: "Extended 20-Panel Ordered — Propofol, Fentanyl, Meperidine & Ketamine",
      detail:
        "A standard 5- or 10-panel would have missed clinical anesthetics; LC-MS/MS extended screening protected hospital safety and licensure.",
    },
    background:
      "A surgical nurse in a state health-professional monitoring program is tested with a 20-panel screen specifically including Propofol, Fentanyl, Meperidine, and Ketamine.",
    participants: [
      {
        role: "Surgical Nurse",
        sample: "Monitored/Observed Urine Specimen under COC",
        verification: "Photo ID, SVT checks, prescription disclosure",
      },
      {
        role: "Monitoring Program Lab",
        sample: "14- to 20-Panel LC-MS/MS Confirmation",
        verification: "Covers Meperidine, Ketamine, Propofol, Gabapentin, Kratom",
      },
    ],
    calmFearTakeaway:
      "Extended LC-MS/MS panels ensure healthcare monitoring is both thorough and free from cross-reactivity false alarms.",
  },
  {
    id: "da-10",
    order: 10,
    title: "Specimen Validity, Adulteration & Non-DOT COC Integrity",
    shortSubtitle: "SAMHSA Mandatory Guidelines & Forensic Custody",
    route: "/members/scenarios/da-10",
    badge: "Non-DOT Scenario 10 • Validity Check",
    hookTitle: "The 103°F Overheated Urine Cup",
    resultBanner: {
      severity: "error",
      headline: "Temperature Out of Range (103°F) — Artificial Heating Detected",
      detail:
        "Immediate temperature verification caught an overheated substituted sample (> 100°F), triggering documented observed recollection per policy.",
    },
    background:
      "A Non-DOT urine sample reads 103°F on the cup strip—indicating artificial heating (like a microwave or hand warmer). The collector documents the out-of-range temperature and follows employer protocol for an observed recollection.",
    participants: [
      {
        role: "Non-DOT Donor",
        sample: "103°F initial cup + observed recollection",
        verification: "Pocket/coat removal, toilet bluing, photo ID",
      },
      {
        role: "Collector",
        sample: "4-minute temp check & lab SVT (creatinine, pH, oxidants)",
        verification: "Tamper-evident seals & unbroken COC log",
      },
    ],
    calmFearTakeaway:
      "Consistent temperature and SVT checks protect honest donors from custody challenges and catch tampering early.",
  },

  // ---------------------------------------------------------------------------
  // NON-JOB RELATED DRUG & ALCOHOL TESTING - 10 SCENARIOS
  // ---------------------------------------------------------------------------
  {
    id: "nj-1",
    order: 1,
    title: "Court-Ordered & Probation / Parole Monitoring",
    shortSubtitle: "National Drug Court Institute & Probation Standards",
    route: "/members/scenarios/nj-1",
    badge: "Non-Job Scenario 1 • Court / Probation",
    hookTitle: "The Color-Code Random Call-In Before 4:00 PM",
    resultBanner: {
      severity: "info",
      headline: "Observed EtG/Urine Screen — Docket & Forensic COC Logged",
      detail:
        "Randomized call-ins, same-gender observation, and LC-MS/MS confirmation keep court compliance fair and verifiable.",
    },
    background:
      "A DUI diversion participant is randomly selected via a color-code call-in system and must report for an observed EtG/urine screen before 4:00 PM with photo ID and case number.",
    participants: [
      {
        role: "Diversion Participant",
        sample: "Same-gender observed urine & EtG/EtS screen",
        verification: "Photo ID, court docket number, 90°F–100°F temp check",
      },
      {
        role: "Forensic Collector",
        sample: "Forensic COC with LC-MS/MS confirmation for any non-negative",
        verification: "Tamper-evident seals & direct court reporting",
      },
    ],
    calmFearTakeaway:
      "Showing up on time with photo ID and case paperwork—and requesting lab confirmation if needed—protects your court record.",
  },
  {
    id: "nj-2",
    order: 2,
    title: "Family Law & Child Custody Testing",
    shortSubtitle: "Family Court Forensic Toxicology Best Practices",
    route: "/members/scenarios/nj-2",
    badge: "Non-Job Scenario 2 • Child Custody",
    hookTitle: "48-Hour Court Order for Hair Follicle & PEth Blood Spot",
    resultBanner: {
      severity: "success",
      headline: "Court-Admissible Proof — 90-Day Hair + 2–4 Week PEth Completed",
      detail:
        "Donor photography, photo ID, and matching court-ordered matrices gave the family judge objective evidence of ongoing sobriety.",
    },
    background:
      "In a custody dispute, a judge orders both parents to complete a 90-day hair follicle drug screen and a PEth blood spot test within 48 hours to evaluate ongoing sobriety.",
    participants: [
      {
        role: "Both Parents",
        sample: "Collector-cut Hair Follicle (90d) + PEth DBS (2–4 wks)",
        verification: "Government photo ID, donor photo on Forensic COC",
      },
      {
        role: "Forensic Clinic",
        sample: "Exact court-ordered panels confirmed via LC-MS/MS",
        verification: "Witnessed collection (never donor-brought hair)",
      },
    ],
    calmFearTakeaway:
      "Long-window forensic tests replace courtroom accusations with objective, timeline-verified proof.",
  },
  {
    id: "nj-3",
    order: 3,
    title: "Personal, Parental & Peace-of-Mind Testing",
    shortSubtitle: "SAMHSA & Clinical Walk-In Testing Standards",
    route: "/members/scenarios/nj-3",
    badge: "Non-Job Scenario 3 • Personal / Parental",
    hookTitle: "Confidential Walk-In Pre-Screen vs. Home Kit Confusion",
    resultBanner: {
      severity: "success",
      headline: "Walk-In Clinic Clarity — Temperature Check & Optional Lab Confirmation",
      detail:
        "Avoided common DIY line-reading mistakes and ensured an un-diluted, accurate personal check before a job application.",
    },
    background:
      "An individual wants to verify their own clean status before applying for a safety-sensitive job, or a parent requests a confidential walk-in screen for a teenager.",
    participants: [
      {
        role: "Individual / Parent & Minor",
        sample: "Confidential walk-in urine, hair, or oral fluid screen",
        verification: "Temperature check, SVT, optional GC/MS confirmation",
      },
      {
        role: "Walk-In Clinic",
        sample: "Clear explanation of informational vs. legal COC options",
        verification: "Private reporting to requester",
      },
    ],
    calmFearTakeaway:
      "If you need peace of mind without guesswork, a walk-in clinic prevents DIY misreads and dilution errors.",
  },
  {
    id: "nj-4",
    order: 4,
    title: "SCRAM CAM (Continuous Alcohol Monitoring Ankle Bracelet)",
    shortSubtitle: "Transdermal Alcohol Monitoring & Court Compliance",
    route: "/members/scenarios/nj-4",
    badge: "Non-Job Scenario 4 • SCRAM CAM",
    hookTitle: "90-Day Ankle Bracelet & The Spilled Cologne Alert Check",
    resultBanner: {
      severity: "info",
      headline: "24/7 Curve Analysis — Distinguishes Environmental Spills from Drinking",
      detail:
        "Sampling every 30 minutes alongside IR and skin-temperature sensors separates rapid environmental spikes from true metabolic alcohol curves.",
    },
    background:
      "A court orders a repeat DUI offender to wear a SCRAM CAM bracelet for 90 days; the device samples transdermal alcohol every 30 minutes and distinguishes environmental alcohol spills from real drinking curves.",
    participants: [
      {
        role: "Monitored Wearer",
        sample: "24/7 transdermal perspiration sampling every 30 minutes",
        verification: "Snug ankle fit, IR & skin-temp tamper sensors",
      },
      {
        role: "Monitoring Technician",
        sample: "Authorized installation, base-station sync & curve review",
        verification: "No foil/fabric barriers between skin and sensor",
      },
    ],
    calmFearTakeaway:
      "Avoiding alcohol-based lotions near the ankle and keeping the sensor unobstructed keeps your compliance log clean.",
  },
  {
    id: "nj-5",
    order: 5,
    title: "Remote Breathalyzer / Soberlink Monitoring",
    shortSubtitle: "Family Court & Recovery Remote Alcohol Monitoring",
    route: "/members/scenarios/nj-5",
    badge: "Non-Job Scenario 5 • Soberlink",
    hookTitle: "The 7 AM, 3 PM & 9 PM Parenting-Time Check-Ins",
    resultBanner: {
      severity: "success",
      headline: "Verified 0.00 BrAC — Facial Recognition & GPS Logged Automatically",
      detail:
        "Scheduled cellular breathalyzer tests delivered real-time verified reports to both attorneys, eliminating exchange-day conflict.",
    },
    background:
      "Under a parenting-time agreement, a parent completes scheduled Soberlink tests at 7:00 AM, 3:00 PM, and 9:00 PM; results and verified photos are sent automatically to both attorneys.",
    participants: [
      {
        role: "Monitored Parent",
        sample: "Scheduled cellular breathalyzer tests in well-lit area",
        verification: "Embedded facial recognition camera & GPS stamp",
      },
      {
        role: "Court / Attorneys",
        sample: "Automated real-time compliance reports",
        verification: "15-minute pre-test mouthwash/food avoidance",
      },
    ],
    calmFearTakeaway:
      "Testing in good lighting within the scheduled window builds an undeniable record of sobriety.",
  },
  {
    id: "nj-6",
    order: 6,
    title: "School, Collegiate & Youth Athletics Testing",
    shortSubtitle: "NCAA / NFHS & Private School Athletic Guidelines",
    route: "/members/scenarios/nj-6",
    badge: "Non-Job Scenario 6 • Athletics",
    hookTitle: "Varsity Random Drug & PED Screen With Parent Consent",
    resultBanner: {
      severity: "success",
      headline: "Due Process Followed — Consent Verified & Lab Confirmation Required",
      detail:
        "Signed seasonal parental consent and mandatory GC/MS or LC-MS/MS confirmation before any athletic penalty protected both student and school.",
    },
    background:
      "A private high school runs a random drug and PED screening program for varsity athletes, requiring signed parent consent at the start of the season and lab confirmation for any presumptive positive.",
    participants: [
      {
        role: "Minor Student-Athlete",
        sample: "Urine or oral fluid screen (including PED panels)",
        verification: "Signed parental/guardian consent & student ID",
      },
      {
        role: "School Testing Program",
        sample: "Certified lab confirmation before any eligibility action",
        verification: "Confidential Chain of Custody reporting",
      },
    ],
    calmFearTakeaway:
      "Documented parental consent and lab confirmation protect student-athletes from false rapid-cup flags.",
  },
  {
    id: "nj-7",
    order: 7,
    title: "Rehabilitation, Sober Living & Recovery House Testing",
    shortSubtitle: "NARR & Outpatient Treatment Clinical Testing",
    route: "/members/scenarios/nj-7",
    badge: "Non-Job Scenario 7 • Recovery House",
    hookTitle: "Disputed Rapid Fentanyl Flag Sent for LC-MS/MS Confirmation",
    resultBanner: {
      severity: "success",
      headline: "Fair Resolution — Sealed Cup Sent Under COC for Lab Confirmation",
      detail:
        "Rather than evicting on an unconfirmed rapid cup, the house sealed and shipped the specimen for definitive LC-MS/MS analysis.",
    },
    background:
      "A sober living house uses rapid 12-panel urine cups + EtG strips twice weekly; when a resident disputes a presumptive fentanyl positive, the house seals and ships the cup under COC for LC-MS/MS confirmation.",
    participants: [
      {
        role: "Recovery Resident",
        sample: "Twice-weekly rapid 12-panel + EtG cup (temp checked)",
        verification: "Bags/coats left outside restroom; COC seal on dispute",
      },
      {
        role: "Sober Living Staff",
        sample: "LC-MS/MS confirmation for any disputed rapid flag",
        verification: "Protects house safety and resident fairness",
      },
    ],
    calmFearTakeaway:
      "Confirming disputed rapid screens at a certified lab protects residents from false positives and keeps recovery housing fair.",
  },
  {
    id: "nj-8",
    order: 8,
    title: "Pre-Surgical & Pain Management Compliance Testing",
    shortSubtitle: "CDC Clinical Practice Guideline & Pain Toxicology",
    route: "/members/scenarios/nj-8",
    badge: "Non-Job Scenario 8 • Pain Management",
    hookTitle: "Parent Oxycodone With Zero Metabolites Exposes Pill Shaving",
    resultBanner: {
      severity: "error",
      headline: "Compliance Alert — Parent Drug Present Without Liver Metabolites",
      detail:
        "LC-MS/MS metabolite profiling detected parent oxycodone with zero oxymorphone/noroxycodone metabolites, exposing tampering.",
    },
    background:
      "A pain-management patient's urine shows parent oxycodone with ZERO oxymorphone/noroxycodone metabolites—exposing 'pill shaving' (dropping part of a pill into the urine cup) to fake compliance.",
    participants: [
      {
        role: "Pain Management Patient",
        sample: "Urine / oral fluid screen with full prescription list",
        verification: "Photo ID, documented meds & last dose time",
      },
      {
        role: "Clinical Lab",
        sample: "Definitive LC-MS/MS parent + metabolite quantification",
        verification: "Distinguishes true ingestion from pill shaving",
      },
    ],
    calmFearTakeaway:
      "Always list prescribed medications and dose times so definitive LC-MS/MS confirms true clinical compliance.",
  },
  {
    id: "nj-9",
    order: 9,
    title: "Choosing the Right Specimen Matrix for Non-Job Cases",
    shortSubtitle: "Forensic Toxicology Matrix Selection Guide",
    route: "/members/scenarios/nj-9",
    badge: "Non-Job Scenario 9 • Matrix Selection",
    hookTitle: "Proving 3-Week Alcohol Compliance: PEth vs. Breathalyzer",
    resultBanner: {
      severity: "info",
      headline: "Matrix Matched — PEth Blood Spot (2–4 Weeks) Selected Over Breath",
      detail:
        "Matching the specimen to the lookback window (Oral 1–48h, Urine 1–3d, PEth 2–4w, Hair 90d, Nails 3–12m) gave the attorney actionable proof.",
    },
    background:
      "An attorney asks for a test to evaluate alcohol use over the past 3 weeks in a custody case: PEth blood spot (2–4 weeks) or SCRAM CAM (continuous) is selected instead of a single breathalyzer.",
    participants: [
      {
        role: "Client / Litigant",
        sample: "PEth DBS (2–4 wks) matched to the 3-week question",
        verification: "Witnessed Chain of Custody collection",
      },
      {
        role: "Attorney / Case Manager",
        sample: "Timeline-aligned matrix selection",
        verification: "Avoids weak 1-day urine/breath snapshots",
      },
    ],
    calmFearTakeaway:
      "Choosing the right specimen matrix upfront ensures your test actually answers the legal or personal question.",
  },
  {
    id: "nj-10",
    order: 10,
    title: "Legal Chain of Custody Documentation for Non-Job Cases",
    shortSubtitle: "Forensic Chain of Custody & Admissibility",
    route: "/members/scenarios/nj-10",
    badge: "Non-Job Scenario 10 • Custody Admissibility",
    hookTitle: "How an Unbroken Custody Log Defeated a Courtroom Challenge",
    resultBanner: {
      severity: "success",
      headline: "Evidence Admitted — Photo ID, Donor Seals & Courier Tracking Intact",
      detail:
        "Because there were zero unlocked counter gaps and every handoff was signed, the judge overruled opposing counsel's challenge.",
    },
    background:
      "During a custody hearing, opposing counsel challenges a positive hair test. Because the collector documented photo ID, witnessed the scalp cut, photographed the donor, and logged the courier tracking number on the COC, the judge admits the test.",
    participants: [
      {
        role: "Tested Party",
        sample: "Witnessed forensic specimen with donor-initialed seal",
        verification: "Photo ID, donor photo, signed COC",
      },
      {
        role: "Forensic Collector",
        sample: "Unbroken handoff log & trackable courier waybill",
        verification: "Zero unattended counter gaps",
      },
    ],
    calmFearTakeaway:
      "An unbroken Chain of Custody protects both the integrity of the lab result and the party who followed every rule.",
  },
];
