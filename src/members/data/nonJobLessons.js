export const NON_JOB_LESSONS = [
  {
    id: "nj-1",
    title: "Court-Ordered & Probation / Parole Monitoring",
    source: "National Drug Court Institute & Probation Standards",
    howToCollect:
      "Verify government photo ID and court/probation referral paperwork, conduct same-gender directly observed urine collection (or lab EtG/hair per court order), check temperature, and seal under Forensic COC.",
    commonErrorsAndDIY:
      "Missing case/docket numbers, failing to use direct observation when ordered, or using unconfirmed rapid cups without lab confirmation can get results thrown out at a revocation hearing. DIY home tests are never accepted by courts.",
    cocFraudPrevention:
      "Direct observation, randomized call-in schedules, and tamper-evident Forensic COC prevent donor substitution and predictable 'flushing' cycles.",
    scenario:
      "A DUI diversion participant is randomly selected via a color-code call-in system and must report for an observed EtG/urine screen before 4:00 PM with photo ID and case number.",
    scenarioLink: "/members/scenarios/nj-1",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Why do courts and probation departments require randomized testing schedules?",
        options: [
          "To prevent participants from timing substance use around predictable test dates",
          "To save money on ink",
          "To allow DIY home kits",
          "To skip photo ID checks",
        ],
        correctIndex: 0,
      },
      {
        question: "What information must be recorded on the COC form for a court-ordered test?",
        options: [
          "Verified donor photo ID, court/case docket number, and exact collection date/time",
          "Only the donor's first name",
          "Employer DOT agency",
          "No paperwork is needed",
        ],
        correctIndex: 0,
      },
      {
        question: "Why are DIY home drug cups inadmissible in probation or drug court hearings?",
        options: [
          "They lack neutral third-party Chain of Custody, identity verification, and lab confirmation",
          "They cannot detect THC",
          "They are too expensive",
          "They require blood draws",
        ],
        correctIndex: 0,
      },
      {
        question:
          "Which alcohol biomarker is commonly paired with urine screens in DUI diversion programs?",
        options: ["EtG / EtS (72–80 hour window)", "Y-STR", "mtDNA", "Twin zygosity"],
        correctIndex: 0,
      },
      {
        question: "What happens if a rapid screen is presumptive positive in a court program?",
        options: [
          "It should be confirmed by GC/MS or LC-MS/MS under Chain of Custody",
          "It is thrown away",
          "The donor retests themselves at home",
          "It is marked negative",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-2",
    title: "Family Law & Child Custody Testing",
    source: "Family Court Forensic Toxicology Best Practices",
    howToCollect:
      "Verify court order or attorney request, check photo ID, and collect the ordered matrix—frequently hair follicle (90-day), nail clipping (3–12 month), or PEth blood spot (2–4 week)—under strict Forensic COC with photograph.",
    commonErrorsAndDIY:
      "Collecting a urine test when the court order specified a 90-day hair follicle test, or failing to attach donor photo/ID verification, gives opposing counsel grounds to challenge admissibility.",
    cocFraudPrevention:
      "Witnessed collection, donor photograph on the COC, tamper-evident seals, and LC-MS/MS confirmation ensure family court admissibility.",
    scenario:
      "In a custody dispute, a judge orders both parents to complete a 90-day hair follicle drug screen and a PEth blood spot test within 48 hours to evaluate ongoing sobriety.",
    scenarioLink: "/members/scenarios/nj-2",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "Which specimen types are most frequently ordered in family law & child custody disputes?",
        options: [
          "Hair follicle, fingernail/toenail, and PEth blood spot tests",
          "Only 5-minute rapid saliva strips",
          "DIY home urine cups",
          "DOT breathalyzers only",
        ],
        correctIndex: 0,
      },
      {
        question:
          "Why do family courts favor hair follicle and PEth testing over a single urine test?",
        options: [
          "They cover weeks to months (2–4 weeks for PEth, ~90 days for hair) rather than just 1–3 days",
          "They are free",
          "They do not require Chain of Custody",
          "They only detect caffeine",
        ],
        correctIndex: 0,
      },
      {
        question: "What must a collector verify before collecting a court-ordered custody sample?",
        options: [
          "Government photo ID and the exact panel/matrix specified in the court order",
          "Only the donor's verbal name",
          "Employer DOT number",
          "Passport visa stamp",
        ],
        correctIndex: 0,
      },
      {
        question: "What happens if a parent brings hair in a baggie from home for a custody test?",
        options: [
          "It must be rejected—only collector-cut, witnessed hair under COC is admissible",
          "It is accepted if notarized",
          "The lab tests it as legal",
          "It doubles the accuracy",
        ],
        correctIndex: 0,
      },
      {
        question: "Why is a donor photograph often included in family law COC packets?",
        options: [
          "To prove the exact person tested at the clinic is the party named in the court order",
          "For social media",
          "To replace the lab report",
          "To waive signatures",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-3",
    title: "Personal, Parental & Peace-of-Mind Testing",
    source: "SAMHSA & Clinical Walk-In Testing Standards",
    howToCollect:
      "Explain the difference between confidential informational testing (no ID/court paperwork needed, private results) and legal COC testing (photo ID + sealed custody). Collect urine, hair, or oral fluid cleanly.",
    commonErrorsAndDIY:
      "Parents or individuals buying DIY home kits often misread faint negative lines as positive, skip confirmation, or allow teens to dilute/swap urine with tap water.",
    cocFraudPrevention:
      "Walk-in clinic collections with temperature checks and optional lab confirmation give families accurate, reliable answers without misinterpretation.",
    scenario:
      "An individual wants to verify their own clean status before applying for a safety-sensitive job, or a parent requests a confidential walk-in screen for a teenager.",
    scenarioLink: "/members/scenarios/nj-3",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What is the most common mistake parents make with DIY home urine drug kits?",
        options: [
          "Misreading a faint negative line as positive or failing to check specimen temperature",
          "Sending the sample to an AABB lab",
          "Using gray-top blood tubes",
          "Checking a government passport",
        ],
        correctIndex: 0,
      },
      {
        question:
          "How does a walk-in clinic prevent a teenager from diluting a personal urine sample?",
        options: [
          "Checking specimen temperature (90°F–100°F), securing water sources, and using lab SVT",
          "Allowing them to bring a sample from home",
          "Skipping temperature checks",
          "Using a paper envelope",
        ],
        correctIndex: 0,
      },
      {
        question:
          "Can a personal peace-of-mind test be converted into a court-admissible test after collection?",
        options: [
          "No—legal admissibility requires Chain of Custody from the moment of collection",
          "Yes, by paying an extra fee later",
          "Yes, if the donor signs a sticky note",
          "Only on Fridays",
        ],
        correctIndex: 0,
      },
      {
        question: "Why might an individual order a private pre-screen before a job application?",
        options: [
          "To confidentially verify their own status before formal employment testing",
          "To bypass DOT regulations",
          "To get a commercial driver's license",
          "To replace a court order",
        ],
        correctIndex: 0,
      },
      {
        question: "What should happen if a personal rapid screen is non-negative?",
        options: [
          "Confirm with GC/MS or LC-MS/MS to rule out OTC cross-reactivity",
          "Assume it is 100% final without confirmation",
          "Add tap water",
          "Discard the result",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-4",
    title: "SCRAM CAM (Continuous Alcohol Monitoring Ankle Bracelet)",
    source: "Transdermal Alcohol Monitoring & Court Compliance Standards",
    howToCollect:
      "Trained technicians fit the tamper-resistant ankle bracelet snugly against the skin (no socks/barriers between sensor and skin), activate cellular/base-station syncing, and log baseline readings.",
    commonErrorsAndDIY:
      "Placing foil, plastic wrap, or thick fabric between the skin and sensor triggers an immediate tamper/obstruction alert. Failing to upload data via the base station delays court reporting.",
    cocFraudPrevention:
      "24/7 skin-temperature, infrared-reflectance, and strap-tamper sensors detect any attempt to remove or block the bracelet while sampling perspiration every 30 minutes.",
    scenario:
      "A court orders a repeat DUI offender to wear a SCRAM CAM bracelet for 90 days; the device samples transdermal alcohol every 30 minutes and distinguishes environmental alcohol spills from real drinking curves.",
    scenarioLink: "/members/scenarios/nj-4",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "How often does a SCRAM CAM ankle bracelet sample perspiration for alcohol?",
        options: ["Once a week", "Every 30 minutes, 24/7", "Once a day", "Only when driving"],
        correctIndex: 1,
      },
      {
        question:
          "How does SCRAM CAM prevent a wearer from blocking the sensor with foil or fabric?",
        options: [
          "Built-in infrared (IR) distance and skin-temperature sensors trigger immediate tamper alerts",
          "It relies on the wearer's honor",
          "It takes a urine sample",
          "It locks the wearer's car",
        ],
        correctIndex: 0,
      },
      {
        question:
          "How can SCRAM CAM distinguish a spilled drink or cologne from actual alcohol consumption?",
        options: [
          "By analyzing the absorption/elimination curve shape (rapid spike vs. steady metabolic curve)",
          "It cannot tell the difference",
          "By asking the wearer",
          "By testing hair",
        ],
        correctIndex: 0,
      },
      {
        question: "Who installs and removes a SCRAM CAM device?",
        options: [
          "An authorized monitoring technician (not DIY at home)",
          "The wearer with scissors",
          "Any family member",
          "A pharmacy cashier",
        ],
        correctIndex: 0,
      },
      {
        question: "Where is the SCRAM CAM device worn?",
        options: [
          "On the ankle, directly against the skin",
          "On the wrist",
          "Around the neck",
          "In a pocket",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-5",
    title: "Remote Breathalyzer / Soberlink Monitoring",
    source: "Family Court & Recovery Remote Alcohol Monitoring Protocols",
    howToCollect:
      "Enrolled participants blow into a paired cellular breathalyzer during scheduled testing windows (e.g., 2–3 times daily). The device captures a real-time photo using facial recognition and logs GPS coordinates.",
    commonErrorsAndDIY:
      "Testing in a dark room (blocking facial recognition), missing the scheduled test window, or having mouthwash/food within 15 minutes before blowing causes flagged or missed-test alerts.",
    cocFraudPrevention:
      "Embedded camera facial recognition, GPS location stamping, and tamper-evident cellular transmission prevent another person from blowing into the device.",
    scenario:
      "Under a parenting-time agreement, a parent completes scheduled Soberlink tests at 7:00 AM, 3:00 PM, and 9:00 PM; results and verified photos are sent automatically to both attorneys.",
    scenarioLink: "/members/scenarios/nj-5",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "How do remote breathalyzer systems like Soberlink verify the right person is blowing?",
        options: [
          "Built-in camera with facial recognition and GPS verification",
          "Fingerprint ink",
          "A phone call from a neighbor",
          "No verification is used",
        ],
        correctIndex: 0,
      },
      {
        question: "What happens if a participant misses a scheduled remote breathalyzer window?",
        options: [
          "An automated missed-test alert is sent to the court, attorney, or recovery monitor",
          "It is recorded as 0.00",
          "The device turns off permanently",
          "Nothing happens",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What should a participant avoid for 15 minutes before a remote breathalyzer test?",
        options: [
          "Mouthwash, alcohol-containing foods, or smoking",
          "Sitting down",
          "Turning on lights",
          "Charging the device",
        ],
        correctIndex: 0,
      },
      {
        question: "Where are remote breathalyzer systems commonly used?",
        options: [
          "Child custody parenting-time agreements and outpatient recovery programs",
          "Immigration DNA petitions",
          "Twin zygosity testing",
          "Pathology tissue slides",
        ],
        correctIndex: 0,
      },
      {
        question: "Why is poor lighting an issue during a remote breathalyzer test?",
        options: [
          "It can prevent facial recognition from confirming the participant's identity",
          "It changes blood alcohol levels",
          "It breaks the mouthpiece",
          "It disables cellular towers",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-6",
    title: "School, Collegiate & Youth Athletics Testing",
    source: "NCAA / NFHS & Private School Athletic Testing Guidelines",
    howToCollect:
      "Obtain parental/guardian consent for minors, verify student ID, collect urine or oral fluid under school-policy COC, check temperature, and confirm non-negative screens at a certified lab before athletic suspension.",
    commonErrorsAndDIY:
      "Testing minors without documented parental consent, failing to test for performance-enhancing substances (PEDs) when required, or acting on an unconfirmed rapid cup violates school policy.",
    cocFraudPrevention:
      "Verified consent forms, sealed COC specimens, and lab confirmation protect student-athletes and school districts.",
    scenario:
      "A private high school runs a random drug and PED screening program for varsity athletes, requiring signed parent consent at the start of the season and lab confirmation for any presumptive positive.",
    scenarioLink: "/members/scenarios/nj-6",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What is required before testing a minor student-athlete?",
        options: [
          "Documented parental/guardian consent and student ID verification",
          "A CDL license",
          "A court warrant",
          "No consent is needed",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What extra category of substances is often included in collegiate/athletic panels?",
        options: [
          "Performance-enhancing drugs (PEDs / anabolic steroids / stimulants)",
          "Only ethanol",
          "Only DNA",
          "Ibuprofen",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What should happen before a student-athlete is suspended based on a rapid screen?",
        options: [
          "Confirm the specimen at a certified lab via GC/MS or LC-MS/MS",
          "Suspend immediately with no confirmation",
          "Post results publicly",
          "Discard the sample",
        ],
        correctIndex: 0,
      },
      {
        question: "Which specimen types are most common in school and youth athletics?",
        options: ["Urine or oral fluid", "Post-mortem tissue", "Ankle bracelets", "Amniotic fluid"],
        correctIndex: 0,
      },
      {
        question: "How does COC protect a school athletic testing program?",
        options: [
          "Ensures specimen integrity, privacy, and defensible lab-confirmed results",
          "Eliminates consent forms",
          "Allows students to collect at home",
          "Replaces coaching staff",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-7",
    title: "Rehabilitation, Sober Living & Recovery House Testing",
    source: "NARR & Outpatient Treatment Clinical Testing Standards",
    howToCollect:
      "Perform frequent rapid urine, saliva, or breathalyzer checks upon intake and randomly during residency. Verify temperature on every urine cup and send disputed or unexpected non-negatives to a lab for LC-MS/MS confirmation.",
    commonErrorsAndDIY:
      "Skipping temperature checks, letting residents keep bags in the restroom, or failing to send disputed rapid positives for lab confirmation undermines clinical trust and recovery.",
    cocFraudPrevention:
      "Observed/monitored intake checks, temperature verification, and lab confirmation for disputed results keep recovery housing safe and fair.",
    scenario:
      "A sober living house uses rapid 12-panel urine cups + EtG strips twice weekly; when a resident disputes a presumptive fentanyl positive, the house seals and ships the cup under COC for LC-MS/MS confirmation.",
    scenarioLink: "/members/scenarios/nj-7",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "What should a recovery house do when a resident disputes a rapid cup non-negative?",
        options: [
          "Seal and ship the specimen under COC to a lab for LC-MS/MS confirmation",
          "Evict immediately without confirmation",
          "Ignore the test",
          "Run a DNA test",
        ],
        correctIndex: 0,
      },
      {
        question: "Why are temperature checks critical even in rapid recovery-house urine screens?",
        options: [
          "To catch synthetic or room-temperature substituted urine immediately",
          "To measure fever",
          "To detect alcohol",
          "To speed up shipping",
        ],
        correctIndex: 0,
      },
      {
        question: "Which three testing tools are most common in sober living facilities?",
        options: [
          "Rapid urine cups, oral fluid swabs, and handheld breathalyzers",
          "Amniocentesis, Y-STR, and mtDNA",
          "DOT Federal CCFs only",
          "Pathology slides",
        ],
        correctIndex: 0,
      },
      {
        question: "Why should residents leave bags and coats outside the collection restroom?",
        options: [
          "To prevent smuggling synthetic urine or adulterants",
          "For fire code only",
          "To check their pockets for money",
          "It is not necessary",
        ],
        correctIndex: 0,
      },
      {
        question: "How does EtG rapid testing help sober living programs?",
        options: [
          "Detects recent alcohol consumption for up to ~72–80 hours after a breathalyzer would read 0.00",
          "Detects 12-month hair exposure",
          "Replaces photo ID",
          "Tests for steroids",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-8",
    title: "Pre-Surgical & Pain Management Compliance Testing",
    source: "CDC Clinical Practice Guideline & Pain Medicine Toxicology",
    howToCollect:
      "Verify patient ID, document all prescribed controlled medications on the requisition/COC, collect urine (or oral fluid), verify temperature, and run definitive LC-MS/MS testing to check both presence of prescribed meds and absence of illicit drugs.",
    commonErrorsAndDIY:
      "Using a basic immunoassay cup that cannot distinguish specific opioids (e.g., oxycodone vs. morphine vs. hydrocodone) or failing to document prescriptions leads to false accusations of non-compliance or diversion.",
    cocFraudPrevention:
      "Definitive LC-MS/MS quantification + metabolite profiling confirms the patient is actually taking their prescribed dose (not just crushing a pill into the cup—which lacks metabolites!).",
    scenario:
      "A pain-management patient's urine shows parent oxycodone with ZERO oxymorphone/noroxycodone metabolites—exposing 'pill shaving' (dropping part of a pill into the urine cup) to fake compliance.",
    scenarioLink: "/members/scenarios/nj-8",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What are the two goals of Pain Management compliance drug testing?",
        options: [
          "Verify the patient is taking prescribed medications properly AND abstaining from illicit substances",
          "Determine paternity and ancestry",
          "Check CDL eligibility",
          "Measure hair length",
        ],
        correctIndex: 0,
      },
      {
        question:
          "How does a lab detect 'pill shaving' (dropping a prescribed pill directly into a urine cup)?",
        options: [
          "High parent drug level with zero expected liver metabolites (which only form inside the body)",
          "By checking eye color",
          "By using a breathalyzer",
          "It cannot be detected",
        ],
        correctIndex: 0,
      },
      {
        question: "Why is LC-MS/MS preferred over rapid immunoassay cups in pain management?",
        options: [
          "It identifies exact drugs and metabolites (e.g., oxycodone vs. hydrocodone) and prevents cross-reactivity errors",
          "It is a DIY home test",
          "It takes 6 months",
          "It only tests for alcohol",
        ],
        correctIndex: 0,
      },
      {
        question: "Why do surgeons order pre-surgical toxicology screens?",
        options: [
          "To identify undisclosed opioids, stimulants, or alcohol that could dangerously interact with anesthesia",
          "To check immigration status",
          "To test twin zygosity",
          "For DOT compliance",
        ],
        correctIndex: 0,
      },
      {
        question: "What must always be documented on a pain-management toxicology requisition?",
        options: [
          "Current prescribed medications and last dose time",
          "Employer DOT number",
          "Grandparent names",
          "Vehicle plate",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-9",
    title: "Choosing the Right Specimen Matrix for Non-Job Cases",
    source: "Forensic Toxicology Matrix Selection Guide",
    howToCollect:
      "Match the specimen matrix to the required lookback window: Oral Fluid (1–48 hrs), Urine (1–3 days; 72–80 hrs EtG), PEth Blood Spot (2–4 wks), Hair (90 days), Fingernails (3–6 mos), Toenails (up to 12 mos).",
    commonErrorsAndDIY:
      "Ordering a urine screen when trying to prove 90-day sobriety (urine only covers a few days for most drugs), or ordering hair when trying to prove immediate impairment at a specific hour.",
    cocFraudPrevention:
      "Selecting the proper matrix under witnessed COC ensures the evidence actually answers the court's or family's question.",
    scenario:
      "An attorney asks for a test to evaluate alcohol use over the past 3 weeks in a custody case: PEth blood spot (2–4 weeks) or SCRAM CAM (continuous) is selected instead of a single breathalyzer.",
    scenarioLink: "/members/scenarios/nj-9",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "Which specimen matrix provides the shortest, most recent detection window (1–48 hours)?",
        options: ["Oral fluid (saliva)", "Hair follicle", "Toenails", "PEth blood spot"],
        correctIndex: 0,
      },
      {
        question:
          "Which matrix covers an approximate 90-day detection window for repetitive drug use?",
        options: ["Hair follicle (1.5 inches)", "Urine", "Breathalyzer", "Saliva"],
        correctIndex: 0,
      },
      {
        question: "Which matrix covers 2–4 weeks specifically for chronic/heavy alcohol use?",
        options: ["PEth blood spot", "Saliva ASD", "Fingernails", "Buccal DNA swab"],
        correctIndex: 0,
      },
      {
        question: "Which matrix provides up to a 12-month detection window?",
        options: ["Toenail clippings", "Urine", "Oral fluid", "Breathalyzer"],
        correctIndex: 0,
      },
      {
        question: "Why is a single urine drug test weak proof of 3-month sobriety?",
        options: [
          "Most drugs clear urine within 1–5 days",
          "Urine cannot detect drugs",
          "Urine requires a 12-month wait",
          "Urine only detects alcohol",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "nj-10",
    title: "Legal Chain of Custody Documentation for Non-Job Cases",
    source: "Forensic Chain of Custody & Admissibility Standards",
    howToCollect:
      "Verify government photo ID, record case/attorney details, witness specimen collection, apply tamper-evident seals initialed by the donor, log every handoff with date/time/signature, and ship via trackable courier.",
    commonErrorsAndDIY:
      "Unbroken custody gaps (e.g., leaving sealed samples on an unlocked counter, missing courier tracking, or unsigned seals) allow opposing attorneys to exclude the report.",
    cocFraudPrevention:
      "End-to-end documented custody from donor ID check through lab accessioning proves the sample was never altered, substituted, or tampered with.",
    scenario:
      "During a custody hearing, opposing counsel challenges a positive hair test. Because the collector documented photo ID, witnessed the scalp cut, photographed the donor, and logged the courier tracking number on the COC, the judge admits the test.",
    scenarioLink: "/members/scenarios/nj-10",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What does an unbroken Chain of Custody prove in court?",
        options: [
          "Who provided the specimen and that it was securely tracked and unaltered from collection to lab analysis",
          "That the donor passed a driving test",
          "That the lab used a rapid cup only",
          "That no photo ID was checked",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What happens if there is an unexplained gap in custody or a broken tamper-evident seal?",
        options: [
          "Opposing counsel can challenge and exclude the test result as inadmissible",
          "The court automatically accepts it",
          "The collector guesses the result",
          "The lab adds a second seal",
        ],
        correctIndex: 0,
      },
      {
        question: "Who must initial the tamper-evident seal on the specimen container?",
        options: [
          "The donor (after witnessing the sealing)",
          "The courier driver",
          "The judge",
          "No one",
        ],
        correctIndex: 0,
      },
      {
        question: "Why should specimens never be left unattended on an unlocked counter?",
        options: [
          "It creates a custody break and opportunity for tampering or mix-ups",
          "It warms the sample",
          "It voids the donor's ID",
          "It changes the panel",
        ],
        correctIndex: 0,
      },
      {
        question: "What shipping method is recommended for forensic Chain of Custody specimens?",
        options: [
          "Trackable courier with documented waybill/tracking number on the COC",
          "Unmarked regular stamp mail",
          "Hand-delivery by the donor",
          "Leaving it in an unlocked mailbox",
        ],
        correctIndex: 0,
      },
    ],
  },
];
