export const DOT_LESSONS = [
  {
    id: "dot-1",
    title: "DOT 5-Panel Urine Drug Screen & Covered Agencies",
    source: "49 CFR Part 40 Subpart F & § 40.85",
    howToCollect:
      "Verify donor identity with a government or employer photo ID, secure outer garments and belongings, instruct the donor to wash hands, provide a sealed collection cup, and ensure at least 45 mL is collected. Split the specimen into Bottle A (30 mL) and Bottle B (15 mL) in the donor's presence and seal both with tamper-evident CCF labels.",
    commonErrorsAndDIY:
      "Failing to check specimen temperature within 4 minutes (90°F–100°F), collecting less than 45 mL, or allowing the donor to leave before initialing the Bottle A and B seals are fatal/correctable errors. DOT tests can never be performed as DIY home kits; unauthorized substitution or dilution is treated as a refusal to test.",
    cocFraudPrevention:
      "Restroom bluing agent, removing water sources, checking temperature immediately, splitting the sample in front of the donor, and donor-initialed tamper-evident seals prevent substitution and adulteration.",
    scenario:
      "An FMCSA commercial driver arrives for a random DOT 5-panel test and hands over only 35 mL of urine. Under 49 CFR § 40.193, the collector must discard the 35 mL, begin a 'shy bladder' 3-hour / 40-ounce fluid procedure, and never combine two separate voids.",
    scenarioLink: "/members/scenarios/dot-1",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "What is the minimum total urine volume required for a DOT split-specimen collection?",
        options: ["15 mL", "30 mL", "45 mL", "60 mL"],
        correctIndex: 2,
      },
      {
        question: "How is the 45 mL DOT urine specimen divided between Bottle A and Bottle B?",
        options: [
          "22.5 mL in A, 22.5 mL in B",
          "At least 30 mL in Bottle A and at least 15 mL in Bottle B",
          "40 mL in Bottle A and 5 mL in Bottle B",
          "45 mL in Bottle A only",
        ],
        correctIndex: 1,
      },
      {
        question: "Which five drug classes are included in the DOT 5-panel screen?",
        options: [
          "THC, Cocaine, Amphetamines/Methamphetamines, Opioids, and PCP",
          "THC, Benzodiazepines, Barbiturates, Fentanyl, and Alcohol",
          "Cocaine, MDMA, Ketamine, Kratom, and PCP",
          "Opioids, Gabapentin, Propofol, THC, and Nicotine",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What is the acceptable temperature range for a freshly voided DOT urine specimen within 4 minutes?",
        options: ["80°F–90°F", "90°F–100°F", "98.6°F–104°F", "70°F–85°F"],
        correctIndex: 1,
      },
      {
        question: "Which agencies are covered under 49 CFR Part 40 DOT testing?",
        options: [
          "FMCSA, FAA, FRA, FTA, PHMSA, and USCG",
          "OSHA and IRS only",
          "USCIS and FDA only",
          "Private retail stores",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-2",
    title: "DOT Breath Alcohol Test (BAT) & EBT Protocol",
    source: "49 CFR Part 40 Subparts J–N",
    howToCollect:
      "Verify donor photo ID, complete Step 1 of the Alcohol Testing Form (ATF), open a new sealed mouthpiece in front of the donor, and instruct them to blow steadily into an NHTSA-approved Evidential Breath Testing (EBT) device. If the screening result is ≥ 0.02 BrAC, conduct a mandatory 15-minute observation/waiting period before the confirmation test.",
    commonErrorsAndDIY:
      "Skipping the 15-minute waiting period (or allowing the donor to eat, drink, smoke, or belch during it), using a non-NHTSA-approved device, or failing to perform an air blank before confirmation voids the test. DIY pocket breathalyzers are never valid for DOT compliance.",
    cocFraudPrevention:
      "Sequential test numbers printed on tamper-evident ATF strips, pre-test air blanks (0.00), and continuous collector observation during the 15-minute wait prevent residual mouth-alcohol fraud.",
    scenario:
      "A transit bus operator blows a 0.034 on the initial screening test. The BAT instructs the operator not to eat, drink, smoke, or put anything in their mouth for 15 minutes, keeps them under observation, runs an air blank (0.00), and performs the confirmation test.",
    scenarioLink: "/members/scenarios/dot-2",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What screening BrAC result triggers a mandatory DOT alcohol confirmation test?",
        options: ["0.005 or higher", "0.02 or higher", "0.04 or higher", "0.08 or higher"],
        correctIndex: 1,
      },
      {
        question:
          "How long is the mandatory waiting period before a DOT breath alcohol confirmation test?",
        options: ["5 minutes", "15 minutes", "30 minutes", "60 minutes"],
        correctIndex: 1,
      },
      {
        question: "What must a BAT perform immediately before the confirmation breath test?",
        options: [
          "A urine temperature check",
          "An air blank reading of 0.00 on the EBT",
          "A blood draw",
          "A second 15-minute wait",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens if a confirmation test reads 0.020–0.039 BrAC under DOT rules?",
        options: [
          "The employee continues driving immediately",
          "The employee is removed from safety-sensitive duties for at least 24 hours (or 8 hours under FAA/FRA rules)",
          "It is ignored as negative",
          "It is treated as a refusal",
        ],
        correctIndex: 1,
      },
      {
        question: "Why are DIY consumer breathalyzers invalid for DOT testing?",
        options: [
          "They are not NHTSA-approved EBT devices with printed sequential records and calibration checks",
          "They cannot detect ethanol",
          "They only work on urine",
          "They require a blood sample",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-3",
    title: "DOT Saliva Alcohol Screening (ASD)",
    source: "49 CFR Part 40 § 40.245",
    howToCollect:
      "Confirm the NHTSA-approved Alcohol Screening Device (ASD) is within its expiration date, check the donor's mouth, have the donor place the swab/pad in their mouth per manufacturer instructions, and read the result at the exact specified time window.",
    commonErrorsAndDIY:
      "Using an expired ASD strip, reading the result too early or too late, or failing to confirm a ≥ 0.02 screening result with an EBT breath device invalidates the test.",
    cocFraudPrevention:
      "Collector-controlled expiration verification, timed reading, and mandatory EBT confirmation for any non-negative screen ensure forensic accuracy.",
    scenario:
      "At a remote pipeline site, a Screening Test Technician (STT) uses a saliva ASD and observes a ≥ 0.02 color change. Because an ASD cannot perform a confirmation test, the STT immediately arranges an EBT confirmation test within the 15-to-30-minute window.",
    scenarioLink: "/members/scenarios/dot-3",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Can a saliva ASD be used for a DOT alcohol confirmation test?",
        options: [
          "Yes, if two swabs are used",
          "No, any ASD screening result ≥ 0.02 must be confirmed on an EBT breath device",
          "Yes, for FMCSA only",
          "Only if the donor consents",
        ],
        correctIndex: 1,
      },
      {
        question: "What must the technician check on the ASD package before opening it?",
        options: [
          "The expiration date and intact seal",
          "The donor's shoe size",
          "The temperature of the room only",
          "The donor's CDL number",
        ],
        correctIndex: 0,
      },
      {
        question: "Who is authorized to administer a DOT saliva ASD screening?",
        options: [
          "Any coworker",
          "A qualified Screening Test Technician (STT) or Breath Alcohol Technician (BAT)",
          "The donor alone at home",
          "A dispatcher by phone",
        ],
        correctIndex: 1,
      },
      {
        question: "What if the ASD result is < 0.02?",
        options: [
          "An EBT confirmation is still required",
          "The test is complete and reported as negative (< 0.02)",
          "The donor must wait 15 minutes",
          "A urine test is required",
        ],
        correctIndex: 1,
      },
      {
        question: "What error voids an ASD screen?",
        options: [
          "Using an expired device or reading outside the manufacturer's time window",
          "Checking the donor's photo ID",
          "Wearing gloves",
          "Recording the lot number on the ATF",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-4",
    title: "DOT Directly Observed Urine Collection",
    source: "49 CFR Part 40 § 40.67",
    howToCollect:
      "Must be performed by a collector/observer of the same gender as the donor. Before voiding, the donor must raise their shirt above the navel and lower pants/undergarments to mid-thigh so the observer can verify no prosthetic or hidden urine device is present, then watch the urine stream go directly from the body into the cup.",
    commonErrorsAndDIY:
      "Using an opposite-gender observer, skipping the clothing/mid-thigh check, or failing to check the 'Observed' box and document the observer's name on the CCF are fatal/major errors.",
    cocFraudPrevention:
      "Direct visual observation of the void and the mid-thigh clothing check eliminate synthetic urine bladders, hidden heating pads, and prosthetic devices.",
    scenario:
      "A driver returning from a DOT violation arrives for a Return-to-Duty (RTD) test. Under § 40.67(b), ALL Return-to-Duty and Follow-Up urine collections must be conducted under direct observation.",
    scenarioLink: "/members/scenarios/dot-4",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Which DOT testing reasons ALWAYS require a directly observed urine collection?",
        options: [
          "Pre-Employment and Random",
          "Return-to-Duty (RTD) and Follow-Up tests",
          "Post-Accident only",
          "Annual physicals",
        ],
        correctIndex: 1,
      },
      {
        question: "What is required of the observer during a DOT directly observed collection?",
        options: [
          "They may be any gender",
          "They must be the same gender as the donor",
          "They wait outside the closed door",
          "They only check the temperature",
        ],
        correctIndex: 1,
      },
      {
        question: "What must the donor do before urinating during a directly observed collection?",
        options: [
          "Raise shirt above the navel and lower pants/undergarments to mid-thigh, turning 360 degrees",
          "Keep their coat on",
          "Empty pockets only",
          "Drink 40 oz of water first",
        ],
        correctIndex: 0,
      },
      {
        question: "What other situation triggers a mandatory directly observed collection?",
        options: [
          "A specimen temperature out of range (outside 90°F–100°F) or suspected tampering",
          "A donor arriving 5 minutes early",
          "A pre-employment test for a new hire",
          "A negative breath alcohol test",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What happens if a donor refuses to allow a required directly observed collection?",
        options: [
          "They can reschedule for next week",
          "It is recorded as a Refusal to Test (equivalent to a positive)",
          "They can take a home kit instead",
          "The collector waives observation",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dot-5",
    title: "DOT Oral Fluid (Saliva) Drug Collection",
    source: "49 CFR Part 40 Subpart D & § 40.72",
    howToCollect:
      "Confirm no food, drink, or tobacco in the donor's mouth for 10 minutes prior, inspect the mouth, and have the donor place the collection swab/pad in their mouth under direct collector observation until the volume indicator turns color. Split or transfer into Tube A and Tube B per device instructions and seal with CCF labels.",
    commonErrorsAndDIY:
      "Failing the 10-minute dry-mouth wait, not checking for hidden gum/mints, or allowing the donor to touch the swab tip can contaminate or dilute the oral fluid specimen.",
    cocFraudPrevention:
      "Every DOT oral fluid collection is inherently directly observed by the collector, eliminating restroom substitution and synthetic urine fraud.",
    scenario:
      "A donor has a documented shy-bladder medical condition or an observed collection is needed when no same-gender urine observer is available—oral fluid provides a directly observed alternative once HHS-certified labs are in place.",
    scenarioLink: "/members/scenarios/dot-5",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "How long must a donor wait without eating, drinking, or smoking before a DOT oral fluid drug collection?",
        options: ["2 minutes", "10 minutes", "60 minutes", "4 hours"],
        correctIndex: 1,
      },
      {
        question: "What is a major fraud-prevention advantage of DOT oral fluid collection?",
        options: [
          "It is always conducted under direct visual observation of the collector",
          "It detects drug use from 12 months ago",
          "It does not require a CCF",
          "It can be mailed from home by the donor",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What must be true before DOT oral fluid testing can be used in practice under 49 CFR Part 40?",
        options: [
          "At least two HHS-certified oral fluid laboratories must be operational",
          "The donor must have a CDL for 10 years",
          "Only FAA employers can use it",
          "No lab certification is needed",
        ],
        correctIndex: 0,
      },
      {
        question: "What should the collector inspect before starting an oral fluid collection?",
        options: [
          "The donor's mouth to ensure nothing is hidden inside",
          "The donor's vehicle",
          "The donor's bank statement",
          "Only the donor's shoes",
        ],
        correctIndex: 0,
      },
      {
        question: "How are DOT oral fluid specimens packaged for the lab?",
        options: [
          "As a single unsealed tube",
          "As split specimens (Tube A and Tube B) with tamper-evident CCF seals",
          "Frozen in dry ice",
          "In a standard paper envelope",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dot-6",
    title: "DOT Collection Event Types & Federal Time Windows",
    source: "49 CFR Part 40 & Modal Agency Rules (FMCSA § 382.301–309)",
    howToCollect:
      "Always verify and check the exact Testing Reason box on Step 1 of the Federal CCF (Pre-Employment, Random, Reasonable Suspicion, Post-Accident, Return-to-Duty, or Follow-Up) before starting the collection.",
    commonErrorsAndDIY:
      "Checking the wrong reason (e.g., marking Random instead of Return-to-Duty) can omit mandatory direct observation. Missing the 8-hour alcohol or 32-hour drug Post-Accident window requires written employer documentation.",
    cocFraudPrevention:
      "Accurate reason coding on the CCF links the specimen to the proper legal standard (e.g., whether direct observation is mandatory) and prevents employers from misclassifying DOT vs. Non-DOT tests.",
    scenario:
      "A CDL driver is involved in a DOT-qualifying fatal accident at 8:00 AM. The employer must complete the DOT alcohol test within 8 hours (by 4:00 PM) and the DOT drug test within 32 hours.",
    scenarioLink: "/members/scenarios/dot-6",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What is the federal time window to complete a DOT Post-Accident alcohol test?",
        options: ["2 hours", "8 hours", "24 hours", "32 hours"],
        correctIndex: 1,
      },
      {
        question: "What is the federal time window to complete a DOT Post-Accident drug test?",
        options: ["8 hours", "12 hours", "32 hours", "72 hours"],
        correctIndex: 2,
      },
      {
        question: "Who triggers a DOT Reasonable Suspicion test?",
        options: [
          "A trained supervisor observing specific, articulable signs of appearance, behavior, speech, or body odor",
          "An anonymous coworker rumor",
          "A random computer generator",
          "The donor's spouse",
        ],
        correctIndex: 0,
      },
      {
        question: "When is a Pre-Employment DOT drug test required?",
        options: [
          "Within 30 days after starting safety-sensitive duties",
          "Before performing any safety-sensitive duties, with a verified negative result received first",
          "Only after an accident",
          "Only for part-time workers",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What happens if an employer mistakenly uses a Federal CCF for a Non-DOT employee?",
        options: [
          "It is a regulatory violation; Federal CCFs may only be used for federally mandated DOT tests",
          "It is encouraged for all employees",
          "The lab upgrades the employee to a CDL",
          "No issue at all",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-7",
    title: "Shy Bladder & Insufficient Specimen Procedures",
    source: "49 CFR Part 40 § 40.193",
    howToCollect:
      "If the donor provides less than 45 mL, discard the insufficient specimen, note the time on the CCF, and offer up to 40 ounces of fluid distributed reasonably over a period of up to 3 hours. The donor remains under collector observation until they provide a full 45 mL specimen.",
    commonErrorsAndDIY:
      "Combining two partial voids from different times, letting the donor leave the facility to drink water elsewhere, or forcing the donor to drink more than 40 oz are serious violations.",
    cocFraudPrevention:
      "Continuous monitoring during the 3-hour window ensures the donor does not obtain hidden synthetic urine or leave to avoid testing.",
    scenario:
      "At 10:00 AM a driver voids 25 mL. The collector discards it, logs 'Shy bladder started 10:00 AM', provides 8 oz water every 30 minutes (up to 40 oz), and at 11:20 AM the driver provides 50 mL, which is split and sealed.",
    scenarioLink: "/members/scenarios/dot-7",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "What is the maximum time allowed for a donor to provide 45 mL during a DOT shy-bladder procedure?",
        options: ["1 hour", "3 hours", "6 hours", "24 hours"],
        correctIndex: 1,
      },
      {
        question:
          "What is the maximum amount of fluid a collector may offer during the shy-bladder period?",
        options: ["16 ounces", "40 ounces", "64 ounces", "1 gallon"],
        correctIndex: 1,
      },
      {
        question: "What must the collector do with the initial insufficient specimen (< 45 mL)?",
        options: [
          "Save it and add the next void to it",
          "Discard it immediately",
          "Send it to the lab as Bottle A only",
          "Freeze it",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What happens if the donor leaves the collection site before the 3 hours expire without providing 45 mL?",
        options: [
          "They can come back tomorrow",
          "It is a Refusal to Test",
          "The test is automatically negative",
          "They only take a breath test",
        ],
        correctIndex: 1,
      },
      {
        question: "If the donor still cannot provide 45 mL after 3 hours, what happens next?",
        options: [
          "The MRO directs a medical evaluation by a licensed physician within 5 business days",
          "The collector guesses a negative result",
          "The donor is immediately cleared to drive",
          "The collector runs a hair test",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-8",
    title: "Specimen Temperature, Adulteration & Validity Checks",
    source: "49 CFR Part 40 § 40.65 & § 40.93",
    howToCollect:
      "Read the temperature strip on the collection cup within 4 minutes of voiding (must be 90°F–100°F). Inspect the specimen for unusual color, odor, foaming, or floating particles.",
    commonErrorsAndDIY:
      "Waiting longer than 4 minutes to read the temperature strip causes false low readings. Failing to trigger a directly observed recollection when temperature is out of range lets substituted samples pass.",
    cocFraudPrevention:
      "Immediate temperature verification plus lab Specimen Validity Testing (SVT)—checking creatinine, specific gravity, pH, and oxidants—catches dilution, substitution, and chemical adulterants.",
    scenario:
      "A donor hands over a specimen at 86°F. The collector marks 'No' for temperature in range, retains the 86°F specimen to send to the lab, and immediately conducts a second collection under direct observation.",
    scenarioLink: "/members/scenarios/dot-8",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Within how many minutes must a collector read the DOT urine temperature strip?",
        options: ["1 minute", "4 minutes", "10 minutes", "15 minutes"],
        correctIndex: 1,
      },
      {
        question: "If a specimen's temperature is outside 90°F–100°F, what must the collector do?",
        options: [
          "Discard it and send the donor home",
          "Keep and send the out-of-range specimen to the lab AND immediately collect a second specimen under direct observation",
          "Heat it up in warm water",
          "Mark it negative",
        ],
        correctIndex: 1,
      },
      {
        question: "What laboratory tests are part of Specimen Validity Testing (SVT)?",
        options: [
          "Creatinine, specific gravity, pH, and oxidizing adulterants",
          "Blood glucose and cholesterol",
          "Y-STR and mtDNA",
          "Breath alcohol",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What does a creatinine < 2 mg/dL and specific gravity ≤ 1.0010 or ≥ 1.0200 indicate?",
        options: [
          "A substituted specimen (not consistent with human urine)",
          "A normal morning void",
          "A valid negative test",
          "High alcohol intake",
        ],
        correctIndex: 0,
      },
      {
        question: "Why do collectors add bluing agent to the toilet bowl?",
        options: [
          "To prevent donors from scooping toilet water to dilute or substitute the sample",
          "To sanitize the cup",
          "To test for THC",
          "To warm the urine",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-9",
    title: "Split Specimen Rights & MRO Verification",
    source: "49 CFR Part 40 Subpart G & § 40.171",
    howToCollect:
      "Always pour at least 30 mL into Bottle A and at least 15 mL into Bottle B, seal both in the donor's presence, and have the donor initial both seals.",
    commonErrorsAndDIY:
      "Pouring less than 15 mL into Bottle B prevents split-specimen retesting if Bottle A is positive, which can force cancellation of the entire test.",
    cocFraudPrevention:
      "Bottle B remains sealed at the primary lab and is shipped to a second HHS-certified lab only if the donor requests a split-specimen retest within 72 hours of MRO notification.",
    scenario:
      "A driver's Bottle A tests positive for amphetamines. The MRO interviews the driver, confirms no valid prescription, and informs the driver they have 72 hours to request Bottle B be tested at a second certified lab.",
    scenarioLink: "/members/scenarios/dot-9",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "How many hours does a donor have to request a Bottle B split-specimen test after MRO notification?",
        options: ["12 hours", "24 hours", "72 hours", "14 days"],
        correctIndex: 2,
      },
      {
        question: "Where is Bottle B tested if the donor requests a split-specimen retest?",
        options: [
          "At the same primary laboratory",
          "At a different HHS-certified laboratory",
          "At the collection site",
          "At the employer's office",
        ],
        correctIndex: 1,
      },
      {
        question: "Who reviews a non-negative DOT lab result before the employer is notified?",
        options: [
          "The collector",
          "The Medical Review Officer (MRO)",
          "The dispatcher",
          "The donor's union rep",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What happens if Bottle B leaks or has insufficient volume when a split test is requested?",
        options: [
          "The test is canceled",
          "The donor is fined",
          "Bottle A is split again",
          "The result becomes positive automatically",
        ],
        correctIndex: 0,
      },
      {
        question: "Why must the donor initial the tamper-evident seals on Bottles A and B?",
        options: [
          "To certify they witnessed the sealing of their own specimen",
          "To authorize payroll deduction",
          "To waive MRO review",
          "To verify the lab's address",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "dot-10",
    title: "Federal CCF Error Correction & Fatal Flaws",
    source: "49 CFR Part 40 §§ 40.199–40.205",
    howToCollect:
      "Complete every step of the Federal CCF accurately: verify specimen ID numbers match between the CCF and bottle seals, check the temperature box, and obtain donor signature and printed name on Copy 2.",
    commonErrorsAndDIY:
      "Fatal flaws (specimen ID mismatch, broken/missing Bottle A seal, insufficient volume, or no collector printed name AND no signature) cancel the test immediately. Correctable flaws (missing temperature checkbox or missing donor signature) require a signed Memorandum for the Record (MFR) from the collector.",
    cocFraudPrevention:
      "Strict CCF reconciliation prevents switched specimens and requires documented MFR accountability whenever a correctable error occurs.",
    scenario:
      "A collector forgets to check the temperature 'Yes' box on Step 2 of the CCF. The lab flags a correctable flaw; the collector completes and signs an MFR within 5 business days so the test remains valid.",
    scenarioLink: "/members/scenarios/dot-10",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Which of the following is a FATAL flaw that cancels a DOT drug test?",
        options: [
          "Collector forgot to check the temperature box",
          "Specimen ID number on the bottle seal does not match the CCF",
          "Donor forgot to write their middle initial",
          "Donor used blue ink",
        ],
        correctIndex: 1,
      },
      {
        question:
          "How is a correctable flaw (like a missing temperature checkbox) fixed under 49 CFR § 40.205?",
        options: [
          "By the collector signing a Memorandum for the Record (MFR)",
          "By throwing away the specimen",
          "By having the employer sign the CCF",
          "It cannot be fixed",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What happens if the tamper-evident seal on Bottle A is broken or missing upon arrival at the lab?",
        options: [
          "It is a fatal flaw and the test is canceled",
          "The lab puts a new seal on it",
          "The MRO calls the donor to verify",
          "Only Bottle B is tested",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What is the consequence if the collector neither prints their name nor signs the CCF?",
        options: [
          "Fatal flaw—the test must be canceled",
          "The employer writes the collector's name",
          "The donor signs for the collector",
          "No consequence",
        ],
        correctIndex: 0,
      },
      {
        question: "How long does a collector have to respond to a correctable flaw MFR request?",
        options: [
          "Same day or within 5 business days per § 40.205",
          "6 months",
          "1 year",
          "30 minutes",
        ],
        correctIndex: 0,
      },
    ],
  },
];
