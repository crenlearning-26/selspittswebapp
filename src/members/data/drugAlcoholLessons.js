export const DRUG_ALCOHOL_LESSONS = [
  {
    id: "da-1",
    title: "Multi-Panel Urine Drug Screens (5, 10, 12, and 14-Panel)",
    source: "SAMHSA Workplace Guidelines & CAP Forensic Drug Testing",
    howToCollect:
      "Verify donor photo ID, use a Non-DOT Chain of Custody Form (never a Federal DOT CCF), collect at least 30–45 mL of urine in a sterile cup, verify temperature (90°F–100°F), and seal with tamper-evident labels.",
    commonErrorsAndDIY:
      "Using a Federal DOT CCF for a Non-DOT employer test violates federal rules. In DIY home urine cups, donors frequently add water, bleach, or Visine, or substitute synthetic urine because no temperature or SVT check is enforced.",
    cocFraudPrevention:
      "Non-DOT COC forms, immediate temperature checks, and lab-based Specimen Validity Testing (SVT) protect workplace decisions against legal challenge.",
    scenario:
      "A warehouse employer requests a 12-panel pre-employment screen to include Oxycodone, Buprenorphine, Fentanyl, and Tramadol—substances that a standard 5-panel screen would miss.",
    scenarioLink: "/members/scenarios/da-1",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Which drugs are added in a 10-panel screen compared to a 5-panel screen?",
        options: [
          "Benzodiazepines, Barbiturates, Methadone, Propoxyphene, and Methaqualone",
          "Caffeine and Nicotine",
          "Only Fentanyl",
          "Only Ethanol",
        ],
        correctIndex: 0,
      },
      {
        question: "Which form should be used for a Non-DOT workplace multi-panel drug test?",
        options: [
          "A Non-DOT / Forensic Chain of Custody Form (never a Federal DOT CCF)",
          "A Federal DOT CCF",
          "A blank sticky note",
          "An immigration I-130 form",
        ],
        correctIndex: 0,
      },
      {
        question: "What additional drugs are commonly covered in 12- and 14-panel screens?",
        options: [
          "Oxycodone, Buprenorphine, Fentanyl, Tramadol, MDMA, and Synthetic Cannabinoids",
          "Ibuprofen and Aspirin",
          "Vitamin D",
          "Insulin",
        ],
        correctIndex: 0,
      },
      {
        question: "How can a DIY urine screen be easily altered without Chain of Custody?",
        options: [
          "Diluting with tap water, adding oxidants, or substituting synthetic urine",
          "Signing in black ink",
          "Sealing the cup",
          "Checking temperature",
        ],
        correctIndex: 0,
      },
      {
        question: "Why is MRO review recommended for Non-DOT workplace positives?",
        options: [
          "To verify whether a legitimate prescription explains a positive lab result",
          "To skip lab confirmation",
          "To lower shipping costs",
          "To avoid checking ID",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-2",
    title: "Instant / Point-of-Care (POCT) Rapid Drug Cups",
    source: "FDA 510(k) Immunoassay & Lab Confirmation Standards",
    howToCollect:
      "Verify cup expiration date, collect urine, check temperature within 4 minutes, peel/read the immunoassay strips at the exact manufacturer time window (typically 5 minutes), and send any presumptive non-negative cup to a certified lab for GC/MS or LC-MS/MS confirmation.",
    commonErrorsAndDIY:
      "Reading strips after the 10-minute cutoff causes false positives due to evaporation/backflow. Treating a preliminary POCT screen as a final positive without GC/MS or LC-MS/MS confirmation creates major legal liability.",
    cocFraudPrevention:
      "Never take adverse employment action on a rapid screen alone; seal and ship non-negative specimens under COC for definitive mass spectrometry confirmation.",
    scenario:
      "A POCT cup shows a faint line for amphetamines at 5 minutes. Under immunoassay rules, ANY visible line—even faint—is a negative result; only the complete absence of a test line is a presumptive non-negative.",
    scenarioLink: "/members/scenarios/da-2",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "On a standard POCT immunoassay drug cup, what does a faint test line indicate?",
        options: [
          "A strong positive",
          "A negative result (any visible line is negative)",
          "Sample tampering",
          "Expired cup",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What must be done with a presumptive non-negative POCT cup before adverse action?",
        options: [
          "Send it under Chain of Custody to a certified lab for GC/MS or LC-MS/MS confirmation",
          "Terminate the employee immediately",
          "Pour it out and guess",
          "Re-read it 2 hours later",
        ],
        correctIndex: 0,
      },
      {
        question: "What happens if a POCT cup is read 30 minutes after collection?",
        options: [
          "Results become invalid / false positives may appear",
          "Accuracy increases",
          "It turns into a blood test",
          "It becomes DOT compliant",
        ],
        correctIndex: 0,
      },
      {
        question: "What is the typical read window for preliminary negative POCT results?",
        options: ["5 minutes", "1 hour", "24 hours", "3 days"],
        correctIndex: 0,
      },
      {
        question: "What does GC/MS or LC-MS/MS confirmation prevent?",
        options: [
          "False positives from cross-reacting OTC medications",
          "Specimen temperature checks",
          "Photo ID verification",
          "Donor hydration",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-3",
    title: "Oral Fluid (Saliva) Lab & Rapid Drug Tests",
    source: "SAMHSA Oral Fluid Guidelines",
    howToCollect:
      "Observe a 10-minute dry-mouth period (no food, drink, gum, or tobacco), then have the donor swab cheeks/gums under direct observation until the indicator confirms saturation. Seal and label under COC.",
    commonErrorsAndDIY:
      "Skipping the 10-minute wait or allowing mouthwash use can cause false negatives or device failure. In DIY oral kits, donors may dip the swab in tap water instead of their mouth.",
    cocFraudPrevention:
      "Direct visual observation throughout collection makes specimen substitution virtually impossible.",
    scenario:
      "A post-accident workplace test needs to detect very recent THC or cocaine use (within the last 1–48 hours) on-site with no restroom available; oral fluid is ideal.",
    scenarioLink: "/members/scenarios/da-3",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What is the typical detection window for oral fluid (saliva) drug testing?",
        options: ["1–48 hours (recent use)", "90 days", "6 months", "12 months"],
        correctIndex: 0,
      },
      {
        question: "Why is oral fluid resistant to specimen adulteration?",
        options: [
          "Every collection is directly observed by the collector",
          "It uses fingernail clippings",
          "It is frozen before collection",
          "It requires a phlebotomist",
        ],
        correctIndex: 0,
      },
      {
        question:
          "How long must the donor abstain from food, drink, or tobacco before oral fluid swabbing?",
        options: ["10 minutes", "2 hours", "12 hours", "24 hours"],
        correctIndex: 0,
      },
      {
        question: "Which DIY mistake invalidates a saliva test?",
        options: [
          "Using mouthwash or drinking soda right before swabbing",
          "Waiting 10 minutes",
          "Swabbing inside the cheek",
          "Sealing the tube",
        ],
        correctIndex: 0,
      },
      {
        question: "When is oral fluid especially useful in workplace testing?",
        options: [
          "Post-accident or reasonable suspicion when recent impairment/use is investigated",
          "90-day historical tracking",
          "12-month toenail profiling",
          "Paternity verification",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-4",
    title: "Hair Follicle Drug Testing (5-Panel to 17-Panel)",
    source: "Society of Hair Testing (SoHT) & CAP Standards",
    howToCollect:
      "Cut approximately 90–120 strands (pencil-lead thickness) of head hair as close to the scalp as possible from the posterior vertex, align root ends, place in a foil/collection card, and seal in a tamper-evident COC envelope. Use body hair if head hair is < 1.5 inches.",
    commonErrorsAndDIY:
      "Cutting too far from the scalp, mixing root/tip orientation, or collecting insufficient weight (<100 mg) causes lab rejection. DIY 'detox shampoos' claim to beat hair tests, though harsh bleaching only damages the cuticle and rarely removes deep cortex metabolites.",
    cocFraudPrevention:
      "Collector-cut scalp hair with documented collection site, foil alignment, and sealed COC foil prevents donors from mailing someone else's hair.",
    scenario:
      "A donor arrives with a completely shaved head. The collector documents 'No head hair available' and collects body hair (chest, arm, or leg) per lab protocol.",
    scenarioLink: "/members/scenarios/da-4",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "What is the standard lookback window for a 1.5-inch head hair follicle drug test?",
        options: ["24 hours", "7 days", "Approximately 90 days", "5 years"],
        correctIndex: 2,
      },
      {
        question: "How much head hair is typically required for a standard hair follicle test?",
        options: [
          "1 single strand",
          "90–120 strands (about pencil-lead thickness, ~100 mg)",
          "Half a cup",
          "Only split ends",
        ],
        correctIndex: 1,
      },
      {
        question: "Where on the head is hair ideally cut?",
        options: [
          "The front bangs",
          "The posterior vertex (crown/back of head), close to the scalp",
          "Only behind the left ear",
          "Tips only",
        ],
        correctIndex: 1,
      },
      {
        question: "What should the collector do if the donor has a shaved head?",
        options: [
          "Cancel the test",
          "Collect body hair (chest, arm, or leg) if permitted by the lab",
          "Ask the donor to bring hair from home",
          "Use eyebrow hair",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why can't a donor's own hair be accepted if they bring it in a plastic bag from home?",
        options: [
          "Lack of Chain of Custody—the lab cannot verify the hair came from that donor",
          "Plastic bags dissolve hair",
          "Labs only accept wet hair",
          "Home hair loses all DNA",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-5",
    title: "Fingernail & Toenail Drug Testing",
    source: "Forensic Keratin Matrix Toxicology Standards",
    howToCollect:
      "Have the donor wash and dry hands/feet, remove all nail polish/acrylics, and clip 2–3 mm from all 10 fingernails (or toenails) to collect ~100 mg of clean nail clippings into a foil packet under COC.",
    commonErrorsAndDIY:
      "Leaving nail polish or acrylics on the nails, collecting too little weight (<75–100 mg), or failing to clean under the nails causes lab interference or QNS (quantity not sufficient).",
    cocFraudPrevention:
      "Direct observation of nail clipping, weight verification, and sealed COC foil prevent substitution.",
    scenario:
      "An individual with alopecia (no head or body hair) needs a long-term abstinence test; fingernail clippings provide a 3-to-6-month window, and toenails provide up to 12 months.",
    scenarioLink: "/members/scenarios/da-5",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What is the approximate detection window for fingernail drug testing?",
        options: ["1–2 days", "3 to 6 months", "2 weeks", "24 hours"],
        correctIndex: 1,
      },
      {
        question: "What is the approximate detection window for toenail drug testing?",
        options: ["1 week", "Up to 12 months", "48 hours", "1 month"],
        correctIndex: 1,
      },
      {
        question: "What must be removed before collecting fingernail or toenail clippings?",
        options: [
          "Nail polish, gel, and artificial acrylics",
          "Cuticles",
          "Wristwatches",
          "Shoes only",
        ],
        correctIndex: 0,
      },
      {
        question: "When is nail testing most commonly selected?",
        options: [
          "When head and body hair are unavailable or shaved",
          "For immediate post-accident BAC",
          "For DOT random urine pools",
          "For prenatal paternity",
        ],
        correctIndex: 0,
      },
      {
        question: "What happens if less than the minimum nail weight (~100 mg) is collected?",
        options: [
          "The lab may reject the sample as Quantity Not Sufficient (QNS)",
          "The lab adds hair to it",
          "It becomes a breath test",
          "The test is automatically positive",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-6",
    title: "EtG / EtS Urine Alcohol Testing (80-Hour Alcohol Test)",
    source: "SAMHSA Advisory on Ethyl Glucuronide & Ethyl Sulfate",
    howToCollect:
      "Collect a standard COC urine specimen (30–45 mL), check temperature (90°F–100°F), and ship to the lab for LC-MS/MS EtG/EtS testing.",
    commonErrorsAndDIY:
      "Using a low 100 ng/mL cutoff without clinical context can flag incidental exposure (hand sanitizer, mouthwash), whereas a 500 ng/mL cutoff helps distinguish intentional drinking. DIY urine dilution (water loading) lowers creatinine.",
    cocFraudPrevention:
      "Testing both EtG and EtS (since bacteria can degrade EtG in unrefrigerated urine, while EtS remains stable) plus creatinine normalization prevents false results.",
    scenario:
      "A recovery program tests a participant Monday morning for weekend drinking. Breath alcohol is 0.00, but EtG/EtS detects ethanol metabolites for up to 72–80 hours.",
    scenarioLink: "/members/scenarios/da-6",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What do EtG and EtS urine tests detect?",
        options: [
          "Direct non-oxidative biomarkers of ethanol consumption",
          "Marijuana metabolites",
          "Cocaine only",
          "Y-chromosome DNA",
        ],
        correctIndex: 0,
      },
      {
        question:
          "Up to how many hours after drinking can EtG/EtS typically detect alcohol consumption?",
        options: ["4 hours", "12 hours", "72–80 hours", "90 days"],
        correctIndex: 2,
      },
      {
        question: "Why do labs measure both EtG and EtS together?",
        options: [
          "Bacteria can degrade EtG in urine, whereas EtS is stable against bacterial hydrolysis",
          "EtS measures THC",
          "It doubles the shipping speed",
          "EtG only works in blood",
        ],
        correctIndex: 0,
      },
      {
        question: "Why is a 500 ng/mL EtG cutoff commonly used in monitoring programs?",
        options: [
          "To reduce false positives from incidental exposure like hand sanitizer or mouthwash",
          "To detect 6-month-old drinking",
          "To replace temperature checks",
          "To test hair",
        ],
        correctIndex: 0,
      },
      {
        question: "How can a donor try to beat an EtG test, and how is it caught?",
        options: [
          "Water loading/dilution, which is caught by low urine creatinine and specific gravity",
          "Using nail polish",
          "Chewing gum",
          "Shaving their head",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-7",
    title: "PEth (Phosphatidylethanol) Blood Spot Alcohol Test",
    source: "Clinical & Forensic PEth Biomarker Guidelines",
    howToCollect:
      "Clean the donor's fingertip with alcohol-free cleanser (or let alcohol wipe evaporate completely), perform a lancet fingerstick, and spot blood onto a dried blood spot (DBS) card without touching the filter paper. Air-dry 30–60 minutes and seal under COC.",
    commonErrorsAndDIY:
      "Touching the DBS card circles, smearing blood, or mailing before the card dries causes bacterial growth and invalidation. DIY fingersticks risk donor substitution.",
    cocFraudPrevention:
      "Because PEth only forms in red blood cell membranes in the presence of ethanol, it cannot be triggered by hand sanitizer or mouthwash and resists water-loading dilution.",
    scenario:
      "A pilot or custody litigant claims elevated EtG came from kombucha or hand sanitizer; a PEth DBS test (typically >20 ng/mL) confirms chronic/heavy alcohol consumption over the past 2–4 weeks.",
    scenarioLink: "/members/scenarios/da-7",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What lookback window does a PEth blood spot test cover?",
        options: ["1–2 hours", "2 to 4 weeks", "90 days", "12 months"],
        correctIndex: 1,
      },
      {
        question: "Why can't incidental hand sanitizer exposure cause a positive PEth test?",
        options: [
          "PEth is a phospholipid formed in red blood cells only in the presence of significant blood ethanol",
          "PEth is a urine test",
          "Hand sanitizer contains PEth",
          "PEth only detects THC",
        ],
        correctIndex: 0,
      },
      {
        question: "What sample type is used for a PEth Dried Blood Spot (DBS) test?",
        options: [
          "Fingerstick blood spotted onto a filter card",
          "Saliva swab",
          "Hair clippings",
          "45 mL urine",
        ],
        correctIndex: 0,
      },
      {
        question: "What collection error ruins a DBS card?",
        options: [
          "Sealing the card while blood spots are still wet",
          "Air-drying for 45 minutes",
          "Using a sterile lancet",
          "Completing the COC form",
        ],
        correctIndex: 0,
      },
      {
        question: "Can drinking lots of water before a PEth test lower the result?",
        options: [
          "No, PEth is bound to red blood cell membranes and is unaffected by hydration",
          "Yes, water flushes PEth out in 1 hour",
          "Only if combined with mouthwash",
          "Yes, if the donor fasts",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-8",
    title: "Blood Drug & Alcohol Panel (BAC & Toxicology)",
    source: "CLIA & Forensic Phlebotomy Standards",
    howToCollect:
      "Clean the venipuncture site with a non-alcoholic antiseptic (e.g., povidone-iodine or benzalkonium chloride—never isopropyl/ethanol wipes for BAC), draw into gray-top (sodium fluoride/potassium oxalate) tubes, invert gently, and seal under COC.",
    commonErrorsAndDIY:
      "Using an alcohol prep pad before a BAC draw can contaminate the needle tip; using expired or non-fluoride tubes allows fermentation/glycolysis. Blood draws cannot be performed as DIY tests.",
    cocFraudPrevention:
      "Gray-top preservative tubes, non-alcohol skin prep, phlebotomist ID verification, and tamper-evident tube seals ensure hospital and legal admissibility.",
    scenario:
      "After a severe industrial accident, a hospital phlebotomist draws gray-top tubes using iodine prep so exact Blood Alcohol Concentration (BAC) and active parent drug levels are preserved.",
    scenarioLink: "/members/scenarios/da-8",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question:
          "Which blood collection tube is standard for forensic Blood Alcohol Concentration (BAC)?",
        options: [
          "Gray-top tube (sodium fluoride / potassium oxalate)",
          "Lavender-top EDTA only",
          "Yellow-top urine cup",
          "Red-top serum tube without preservative",
        ],
        correctIndex: 0,
      },
      {
        question:
          "Why must a non-alcohol antiseptic (like povidone-iodine) be used before a BAC blood draw?",
        options: [
          "To prevent external alcohol contamination of the blood sample",
          "Because iodine turns the blood blue",
          "Alcohol wipes are more expensive",
          "Iodine increases BAC",
        ],
        correctIndex: 0,
      },
      {
        question: "What does a blood drug panel measure compared to urine?",
        options: [
          "Active parent drug levels and current impairment window",
          "90-day historical use",
          "12-month keratin exposure",
          "Y-STR lineage",
        ],
        correctIndex: 0,
      },
      {
        question: "What does sodium fluoride in a gray-top tube prevent?",
        options: [
          "Post-collection microbial alcohol fermentation and glycolysis",
          "Clotting only",
          "DNA extraction",
          "Temperature loss",
        ],
        correctIndex: 0,
      },
      {
        question: "Can a blood toxicology panel be collected as a DIY home kit?",
        options: [
          "No, it requires licensed venipuncture and Chain of Custody tube sealing",
          "Yes, with a kitchen needle",
          "Yes, using saliva",
          "Only on weekends",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-9",
    title: "Healthcare & Professional Extended Panels (14–20 Panel)",
    source: "State Monitoring Program & Hospital Compliance Standards",
    howToCollect:
      "Verify photo ID, select the exact Healthcare Extended Panel code on the Non-DOT COC form, perform observed or monitored urine collection per program rules, and verify temperature and SVT.",
    commonErrorsAndDIY:
      "Ordering a standard 5-panel or 10-panel misses high-risk clinical diversion drugs like Propofol, Ketamine, Fentanyl, Meperidine, Gabapentin, and Kratom.",
    cocFraudPrevention:
      "Observed/monitored collection, SVT checks, and expanded LC-MS/MS panels close loopholes for healthcare professionals with clinical access.",
    scenario:
      "A surgical nurse in a state health-professional monitoring program is tested with a 20-panel screen specifically including Propofol, Fentanyl, Meperidine, and Ketamine.",
    scenarioLink: "/members/scenarios/da-9",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "Which drugs are uniquely included in Healthcare Extended Panels (14–20 panel)?",
        options: [
          "Meperidine, Ketamine, Propofol, Gabapentin, and Kratom",
          "Only THC and Cocaine",
          "Only Ethanol",
          "Aspirin and Vitamin C",
        ],
        correctIndex: 0,
      },
      {
        question: "Who typically requires Healthcare Extended Panels?",
        options: [
          "Hospitals, physicians, nurses, and pharmacists",
          "Commercial truck drivers under FMCSA",
          "Immigration petitioners",
          "Twin zygosity clinics",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What happens if a clinic accidentally orders a standard 5-panel for a hospital diversion screen?",
        options: [
          "Anesthetic and surgical opioids like Propofol, Fentanyl, and Ketamine will not be tested",
          "The lab automatically upgrades it for free",
          "It becomes a DOT test",
          "Propofol shows up as THC",
        ],
        correctIndex: 0,
      },
      {
        question: "Which analytical method confirms extended healthcare panels?",
        options: ["LC-MS/MS", "Visual color strip only", "Buccal swab", "EBT breathalyzer"],
        correctIndex: 0,
      },
      {
        question: "Why is Chain of Custody essential in healthcare licensing board monitoring?",
        options: [
          "Results can affect professional licensure and must withstand administrative/legal review",
          "It waives photo ID requirements",
          "It allows home collection",
          "It shortens the detection window",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "da-10",
    title: "Specimen Validity, Adulteration & Non-DOT COC Integrity",
    source: "SAMHSA Mandatory Guidelines & Forensic Custody Best Practices",
    howToCollect:
      "Secure the restroom, use toilet bluing, check temperature within 4 minutes, inspect color/odor, and ensure every Non-DOT COC form has matching specimen IDs, collector signature, and donor signature.",
    commonErrorsAndDIY:
      "In DIY/unmonitored tests, donors commonly use synthetic urine kits, hand warmers (overheating >100°F), or household oxidants. Missing collector signatures or mismatched IDs void legal defensibility.",
    cocFraudPrevention:
      "Temperature range enforcement (90°F–100°F), lab SVT (creatinine, pH, specific gravity, nitrites/oxidants), and tamper-evident seals detect adulteration.",
    scenario:
      "A Non-DOT urine sample reads 103°F on the cup strip—indicating artificial heating (like a microwave or hand warmer). The collector documents the out-of-range temperature and follows employer protocol for an observed recollection.",
    scenarioLink: "/members/scenarios/da-10",
    scenarioLinkLabel: "Try This Scenario (Lesson Extra)",
    quiz: [
      {
        question: "What does a urine temperature reading of 103°F most likely indicate?",
        options: [
          "Artificial overheating (e.g., hand warmer or microwave) of a substituted sample",
          "A normal healthy void",
          "Cold weather",
          "High water intake",
        ],
        correctIndex: 0,
      },
      {
        question: "Which lab parameters detect dilution and substitution?",
        options: ["Creatinine and specific gravity", "Hair length", "Blood type", "Breath volume"],
        correctIndex: 0,
      },
      {
        question: "Why should restroom faucets be taped/shut off or monitored during collection?",
        options: [
          "To prevent the donor from diluting the urine specimen with tap water",
          "To save water",
          "To lower room temperature",
          "Only for DNA tests",
        ],
        correctIndex: 0,
      },
      {
        question: "What makes a Non-DOT test legally defensible in court or arbitration?",
        options: [
          "Complete Chain of Custody documentation, photo ID check, tamper-evident seal, and GC/MS or LC-MS/MS confirmation",
          "A verbal promise from the donor",
          "An unsealed cup",
          "A rapid cup with no confirmation",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What should a collector do if a donor refuses to empty their pockets before entering the restroom?",
        options: [
          "Document the refusal per employer/clinic policy and do not proceed with an unmonitored void",
          "Ignore it",
          "Let them keep their backpack",
          "Sign the form as negative",
        ],
        correctIndex: 0,
      },
    ],
  },
];
