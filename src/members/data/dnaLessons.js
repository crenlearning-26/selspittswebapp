export const DNA_LESSONS = [
  {
    id: "dna-1",
    title: "Paternity DNA Test: Legal vs. Informational Collection",
    source: "AABB Relationship Testing Standards & 42 U.S.C. § 666",
    howToCollect:
      "Verify government-issued photo IDs for all adult participants and birth certificates/guardianship documents for minors. Use sterile buccal swabs, rub firmly along the inside of each cheek for 30–60 seconds, air-dry before sealing in tamper-evident envelopes, and complete the Chain of Custody (COC) form with signatures, dates, and thumbprints/photos.",
    commonErrorsAndDIY:
      "Eating, drinking, smoking, or chewing gum within 30 minutes of swabbing can dilute or contaminate the sample. Cross-contamination occurs if swabs touch surfaces or are swapped between envelopes. In DIY/at-home kits, a donor can substitute someone else's swab, intentionally contaminate a sample, or mail swabs in the wrong envelopes—rendering the result inadmissible in court.",
    cocFraudPrevention:
      "Chain of Custody requires a neutral, trained third-party collector to witness the swabbing, photograph and ID-verify every donor, apply tamper-evident seals across the specimen envelope flaps, and ship directly to an AABB-accredited laboratory.",
    scenario:
      "Marlin worked on an offshore oil rig in the Gulf of Mexico and was lost at sea with his body unrecovered, leaving four children across three relationships needing survivor-benefits verification.",
    scenarioLink: "/members/scenario-benefits-in-danger",
    scenarioLinkLabel: "Try Scenario: Benefits in Danger (Lesson Extra)",
    quiz: [
      {
        question:
          "What is the primary difference between a legal Paternity DNA Test and an informational peace-of-mind kit?",
        options: [
          "Legal tests analyze more chromosomes than informational tests",
          "Legal tests require witnessed, ID-verified Chain of Custody collection by a neutral third party",
          "Informational tests can only use hair samples",
          "Legal tests do not require maternal samples",
        ],
        correctIndex: 1,
      },
      {
        question:
          "How long should a donor refrain from eating, drinking, or smoking before a buccal swab?",
        options: ["5 minutes", "30 minutes", "4 hours", "24 hours"],
        correctIndex: 1,
      },
      {
        question:
          "Which error most commonly invalidates a DIY at-home paternity test for court use?",
        options: [
          "Using two swabs per cheek",
          "Lack of neutral third-party identity verification and tamper-evident custody",
          "Air-drying the swabs for 10 minutes",
          "Testing both mother and child together",
        ],
        correctIndex: 1,
      },
      {
        question:
          "In the Karla and Marlin scenario where Marlin's body is unrecovered, why is a standard Paternity DNA test impossible?",
        options: [
          "Buccal swabs cannot be used for survivor benefits",
          "The alleged father's direct biological sample is unavailable",
          "DNA degrades in offshore climates",
          "Only blood samples are accepted for Social Security benefits",
        ],
        correctIndex: 1,
      },
      {
        question: "How does a Chain of Custody collector prevent sample substitution fraud?",
        options: [
          "Allowing donors to mail their own envelopes from home",
          "Inspecting government photo IDs, witnessing the swabbing, and applying tamper-evident seals",
          "Testing only one parent",
          "Requiring a blood draw instead of a swab",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-2",
    title: "Non-Invasive Prenatal Paternity (NIPP) Testing",
    source: "AABB Accredited Prenatal Testing Guidelines",
    howToCollect:
      "Perform a maternal venipuncture blood draw (typically 20 mL into specialized cell-free DNA Streck tubes) at 7–8+ weeks gestation, alongside a witnessed buccal swab from the alleged father. Invert blood tubes gently 8–10 times without shaking and ship at ambient temperature via priority overnight courier.",
    commonErrorsAndDIY:
      "Collecting before 7 weeks gestation results in insufficient fetal fraction (<4% cffDNA). Freezing or shaking blood tubes causes hemolysis and maternal cell lysis, ruining cell-free fetal DNA isolation. DIY kits cannot perform NIPP because venipuncture and specialized cell-free DNA stabilization tubes are required.",
    cocFraudPrevention:
      "Both the phlebotomist and alleged father collector must verify photo IDs, document gestational age, seal the Streck tubes and swab envelopes with tamper-evident tape, and record the exact time of draw on the COC form.",
    scenario:
      "If Virginia were pregnant with a fourth child when her ex-boyfriend denied paternity, NIPP could still be used if a verified biological relative or stored sample of the baby's potential father were available—though standard NIPP requires the alleged father's direct sample, making post-mortem or grandparentage follow-up essential after birth if his DNA is absent.",
    scenarioLink: "/members/scenario-virginia-nipp",
    scenarioLinkLabel: "Try Scenario 2: Virginia's NIPP Exclusion (Lesson Extra)",
    quiz: [
      {
        question:
          "At what earliest gestational age can a Non-Invasive Prenatal Paternity (NIPP) test typically be performed?",
        options: ["2–3 weeks", "7–8 weeks", "16–18 weeks", "24 weeks"],
        correctIndex: 1,
      },
      {
        question: "What sample types are collected for an NIPP test?",
        options: [
          "Amniotic fluid and maternal saliva",
          "Maternal blood draw and alleged father's buccal swab",
          "Chorionic villus tissue and maternal urine",
          "Fetal hair and maternal swab",
        ],
        correctIndex: 1,
      },
      {
        question: "What happens if NIPP blood tubes are shaken vigorously or frozen?",
        options: [
          "The fetal DNA concentration doubles",
          "Maternal blood cells lyse, contaminating the cell-free fetal DNA",
          "The test becomes faster to process",
          "No effect; Streck tubes prevent all damage",
        ],
        correctIndex: 1,
      },
      {
        question: "Why is NIPP considered non-invasive compared to amniocentesis?",
        options: [
          "It uses only a standard maternal blood draw with zero risk to the fetus",
          "It does not require a laboratory",
          "It can be done entirely with at-home urine strips",
          "It only tests the alleged father",
        ],
        correctIndex: 0,
      },
      {
        question:
          "What is the minimum fetal DNA fraction generally required for an accurate NIPP result?",
        options: ["0.1%", "Approximately 4%", "25%", "50%"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-3",
    title: "Maternity DNA Testing & Maternity Verification",
    source: "AABB Standards for Relationship Testing Laboratories",
    howToCollect:
      "Collect witnessed buccal swabs from the alleged mother and the child. For legal cases (adoption reunions, IVF mix-ups, or immigration), photograph both donors, verify birth/adoption records or photo IDs, and seal swabs in separate tamper-evident envelopes.",
    commonErrorsAndDIY:
      "Swabbing two donors without changing gloves transfers epithelial cells between samples. In DIY tests, a third party may swab a biological relative instead of the claimed mother. Failing to document IVF or bone marrow transplant history can also cause misleading exclusions.",
    cocFraudPrevention:
      "Strict glove changes between donors, side-by-side photo/ID matching on the COC form, and direct lab shipping prevent donor substitution and cross-contamination.",
    scenario:
      "In the Elena and Sofia immigration-petition case, testing Elena (the alleged mother) alongside her adult daughter Sofia and an uncontested biological sibling is critical: when Elena's profile shows partial mismatches due to a prior bone marrow transplant, adding the sibling's DNA helps reconstruct Elena's original pre-transplant alleles and confirm maternity with statistical certainty.",
    scenarioLink: "/members/scenario-maternity-verification",
    scenarioLinkLabel: "Try Scenario: Maternity Verification (Lesson Extra)",
    quiz: [
      {
        question:
          "Why did Elena's buccal swab initially show partial genetic mismatches against her daughter Sofia?",
        options: [
          "Adult daughters do not share maternal DNA",
          "Elena's prior allogeneic bone marrow transplant introduced donor DNA (chimerism) into her buccal swab",
          "Buccal swabs expire after 24 hours",
          "Immigration petitions only accept urine samples",
        ],
        correctIndex: 1,
      },
      {
        question:
          "In the Elena and Sofia case, whose DNA is added to reconstruct Elena's original pre-transplant alleles?",
        options: [
          "An unrelated neighbor",
          "An uncontested biological sibling of Elena",
          "Sofia's employer",
          "The bone marrow donor's cousin",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Which collector mistake directly causes cross-contamination between mother and daughter swabs?",
        options: [
          "Using separate envelopes",
          "Not changing gloves between collecting each donor's swabs",
          "Air-drying the swabs",
          "Recording the time of collection",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why must an immigration Maternity DNA Test like Elena and Sofia's use AABB Chain of Custody instead of a DIY kit?",
        options: [
          "USCIS requires neutral, ID-verified collection and direct lab reporting to prevent donor substitution",
          "DIY kits do not contain cotton swabs",
          "AABB tests are only for identical twins",
          "DIY kits cannot be mailed",
        ],
        correctIndex: 0,
      },
      {
        question:
          "Besides testing a biological sibling, what non-hematopoietic sample can reflect a transplant recipient's original DNA?",
        options: [
          "Whole blood",
          "Hair follicles (root bulbs) unaffected by donor blood stem cells",
          "Saliva mixed with mouthwash",
          "Urine sediment",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-4",
    title: "Sibship (Sibling) DNA Testing: Full vs. Half-Siblings",
    source: "AABB Kinship & Sibship Statistical Guidelines",
    howToCollect:
      "Collect witnessed buccal swabs from the tested siblings and, whenever possible, from any known biological parent(s). Record exact claimed relationships on the COC form (e.g., whether they share a mother or father).",
    commonErrorsAndDIY:
      "Testing two half-siblings without including the known mother's sample lowers statistical power and can produce inconclusive Likelihood Ratios (between 0.1 and 10). DIY kits often omit the mother's sample or misstate whether siblings share a mother.",
    cocFraudPrevention:
      "COC documentation links each donor's verified identity to their stated biological role, ensuring the laboratory applies the correct prior probability and statistical formulas.",
    scenario:
      "When Arthur passed away without a will, his confirmed daughters Claire and Hannah (whose mother is Diane) were challenged in probate by Marcus, who claimed to be Arthur's son from an earlier relationship. A Half-Sibship test comparing Marcus against Claire and Hannah—and including Diane's DNA to subtract maternal alleles—isolates Arthur's paternal markers and turns an inconclusive index into decisive statistical proof.",
    scenarioLink: "/members/scenario-sibship-estate",
    scenarioLinkLabel: "Try Scenario: The Unclaimed Estate Heir (Lesson Extra)",
    quiz: [
      {
        question:
          "In the Arthur and Marcus probate scenario, how are Claire and Hannah related to Marcus if Arthur is their shared father?",
        options: [
          "Full siblings",
          "Paternal half-siblings",
          "Avuncular relatives",
          "Unrelated by blood",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why is Diane's DNA included in the half-sibship test between Claire, Hannah, and Marcus?",
        options: [
          "It is legally required by the FAA",
          "It identifies the maternal alleles in Claire and Hannah, isolating Arthur's paternal alleles and raising statistical accuracy",
          "It turns a half-sibling test into a full-sibling test",
          "It eliminates the need for buccal swabs",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What does a Sibship Index (Likelihood Ratio) between 0.1 and 10 typically indicate?",
        options: [
          "100% proof of full siblings",
          "An inconclusive result requiring additional relatives (such as a known parent)",
          "Sample tampering",
          "Identical twins",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why must the collector record whether tested siblings share one parent or both parents on the COC form?",
        options: [
          "Females do not carry autosomal DNA",
          "Full siblings share ~50% DNA while half-siblings share ~25%, so the lab must apply the correct statistical formulas",
          "It changes the shipping cost",
          "Sibling tests only work for brothers",
        ],
        correctIndex: 1,
      },
      {
        question: "How does Chain of Custody protect a Sibship test in a probate estate claim?",
        options: [
          "It guarantees the result will be 100%",
          "It proves the swabs actually came from the claimed siblings and known mother",
          "It waives the need for court review",
          "It allows anonymous mailing",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-5",
    title: "Grandparentage DNA Testing (Single & Duo)",
    source: "AABB Kinship & Grandparentage Testing Standards",
    howToCollect:
      "Collect witnessed buccal swabs from the child, the child's known parent (if available), and both paternal (or maternal) grandparents whenever possible (Duo-Grandparentage). Verify all photo IDs and birth certificates linking the grandparents to the unavailable parent.",
    commonErrorsAndDIY:
      "Testing only one grandparent when both are living drastically reduces accuracy. In DIY kits, a non-biological step-grandparent's sample may be submitted without disclosure, causing a false exclusion.",
    cocFraudPrevention:
      "Collectors verify government IDs and document family lineage on the COC form, ensuring both biological grandparents are accurately identified and sealed independently.",
    scenario:
      "With Sgt. Alvarez unreachable on a classified submarine deployment, his newborn needed immediate TRICARE dependent enrollment. Both of his parents (the baby's paternal grandparents) completed a Duo-Grandparentage test alongside the baby and mother—together carrying 100% of Sgt. Alvarez's autosomal DNA and confirming lineage at 99.98%.",
    scenarioLink: "/members/scenario-grandparentage",
    scenarioLinkLabel: "Try Scenario: Deployed Parent Duo-Grandparentage (Lesson Extra)",
    quiz: [
      {
        question:
          "Why is a Duo-Grandparentage test (both paternal grandparents) far stronger than a Single-Grandparentage test?",
        options: [
          "Two grandparents together possess 100% of the unavailable parent's possible autosomal alleles",
          "Single-grandparent tests cannot be run in a lab",
          "Duo tests do not require the child's DNA",
          "It takes half the time to ship",
        ],
        correctIndex: 0,
      },
      {
        question:
          "In the Sgt. Alvarez deployment scenario, who provided samples for the strongest Grandparentage test?",
        options: [
          "Only the baby's maternal grandmother",
          "Both paternal grandparents (Sgt. Alvarez's parents), the newborn, and the biological mother",
          "Only a neighbor",
          "A single uncle",
        ],
        correctIndex: 1,
      },
      {
        question: "How are Grandparentage DNA results statistically reported?",
        options: [
          "As a pass/fail blood alcohol number",
          "As a Likelihood Ratio / Combined Grandparentage Index and Probability of Relationship",
          "As a binary positive/negative immunoassay",
          "As a 90-day lookback window",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What happens if a step-grandparent is mistakenly tested as a biological grandparent?",
        options: [
          "The test still confirms paternity",
          "It produces a false exclusion of the biological relationship",
          "The lab automatically corrects it",
          "It increases the probability to 99.99%",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What documents should a collector verify during a legal Grandparentage collection?",
        options: [
          "Vehicle registration only",
          "Government photo IDs for adults and birth certificates/guardianship records for minor children",
          "Utility bills only",
          "No ID is needed for grandparents",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-6",
    title: "Avuncular (Aunt / Uncle) DNA Testing",
    source: "AABB Relationship Testing Standards",
    howToCollect:
      "Collect witnessed buccal swabs from the child, the known biological parent (if available), and the unavailable parent's full biological sibling (aunt or uncle). Note on the COC form whether the aunt/uncle is a full or half-sibling to the unavailable parent.",
    commonErrorsAndDIY:
      "Using a half-sibling aunt/uncle while claiming they are a full sibling skews statistical calculations. DIY kits often omit the known mother, which frequently leaves Avuncular results inconclusive.",
    cocFraudPrevention:
      "Verified photo IDs, COC signatures, and documented sibling status (full vs. half) ensure the laboratory applies the exact kinship equations.",
    scenario:
      "When both of Lucas's paternal grandparents had passed away and his father was unavailable, his father's full sister (Lucas's aunt) completed a Chain-of-Custody Avuncular collection at an approved overseas clinic while Lucas and his mother Rachel swabbed in the U.S.—confirming biological kinship at 99.4%.",
    scenarioLink: "/members/scenario-avuncular",
    scenarioLinkLabel: "Try Scenario: Overseas Aunt Avuncular Test (Lesson Extra)",
    quiz: [
      {
        question:
          "In the Lucas and Rachel scenario, how did the overseas aunt participate in a legal Avuncular test?",
        options: [
          "She had to fly back to the United States",
          "She visited an AABB-approved overseas collection site that shipped her witnessed swab under Chain of Custody",
          "She mailed a swab in a regular envelope from home",
          "Overseas relatives cannot be tested",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why is it critical to confirm whether an aunt or uncle is a full sibling or half-sibling to the unavailable parent?",
        options: [
          "Full siblings share ~50% of DNA while half-siblings share ~25%, changing the statistical weight",
          "Half-siblings cannot provide buccal swabs",
          "It changes the shipping cost",
          "Only full brothers can be tested",
        ],
        correctIndex: 0,
      },
      {
        question: "What does an Avuncular DNA test compare?",
        options: [
          "A child's DNA against a biological aunt or uncle",
          "Two identical twins",
          "A mother's blood against amniotic fluid",
          "A donor's urine against a hair follicle",
        ],
        correctIndex: 0,
      },
      {
        question: "How can an Avuncular test's statistical power be improved when testing Lucas?",
        options: [
          "Exclude Rachel's (the known mother's) sample",
          "Include Rachel's sample alongside the aunt (or multiple aunts/uncles)",
          "Use fingernail clippings instead of swabs",
          "Run the test without photo ID",
        ],
        correctIndex: 1,
      },
      {
        question: "What DIY error could invalidate an Avuncular test?",
        options: [
          "Swabbing for 45 seconds",
          "Having an unrelated friend swab in place of the biological aunt or uncle",
          "Using two swabs per person",
          "Air-drying swabs before sealing",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-7",
    title: "Twin Zygosity DNA Testing (Identical vs. Fraternal)",
    source: "AABB & Forensic STR Profiling Standards",
    howToCollect:
      "Collect witnessed buccal swabs from each twin/multiple, clearly labeling Twin A and Twin B on separate COC envelopes with distinct wristbands, photos, or birth-order identifiers.",
    commonErrorsAndDIY:
      "Swapping Twin A and Twin B swabs or contaminating one twin's swab with the other's saliva (especially in infants) causes both samples to appear identical even if the twins are fraternal.",
    cocFraudPrevention:
      "Separate collection times, glove changes between twins, and photo/label verification on each tamper-evident envelope ensure Twin A and Twin B samples are never mixed.",
    scenario:
      "Before a pediatric bone-marrow donor evaluation for 6-year-old twins Leo (Twin A) and Noah (Twin B), the hospital ordered a Chain-of-Custody Twin Zygosity test. Using separate glove pairs, wristbands, and sealed envelopes, the lab confirmed Leo and Noah are monozygotic (identical) twins sharing 100% of their DNA.",
    scenarioLink: "/members/scenario-twin-zygosity",
    scenarioLinkLabel: "Try Scenario: Twin Zygosity Transplant Match (Lesson Extra)",
    quiz: [
      {
        question:
          "What percentage of DNA do identical (monozygotic) twins like Leo and Noah share?",
        options: ["25%", "50%", "75%", "100%"],
        correctIndex: 3,
      },
      {
        question: "What percentage of DNA do fraternal (dizygotic) twins share on average?",
        options: ["~50%, like standard full siblings", "100%", "12.5%", "0%"],
        correctIndex: 0,
      },
      {
        question: "Which collection error can make fraternal twins falsely appear identical?",
        options: [
          "Changing gloves between twins",
          "Cross-contaminating Twin A's swab with Twin B's saliva",
          "Labeling envelopes Twin A and Twin B",
          "Collecting swabs 30 minutes after feeding",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why is Twin Zygosity important in legal paternity cases involving identical twin alleged fathers?",
        options: [
          "Identical twins have identical standard STR DNA profiles",
          "Fraternal twins cannot be tested",
          "Twins do not have buccal cells",
          "Only mothers can be tested for twins",
        ],
        correctIndex: 0,
      },
      {
        question: "How does COC labeling prevent mix-ups between Leo and Noah during collection?",
        options: [
          "Putting both twins' swabs in one envelope",
          "Using distinct identifiers, photos, glove changes, and separate tamper-evident envelopes for Twin A and Twin B",
          "Testing only one twin",
          "Skipping donor signatures",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-8",
    title: "Lineage & Ancestry DNA Tests (Y-STR & mtDNA)",
    source: "ISFG Y-STR & SWGDAM mtDNA Guidelines",
    howToCollect:
      "Collect witnessed buccal swabs from male donors (for Y-STR paternal lineage) or male/female donors (for mtDNA maternal lineage). Document the exact pedigree chart on the COC form.",
    commonErrorsAndDIY:
      "Attempting to run Y-STR on a female child (females lack a Y chromosome) or misunderstanding that Y-STR proves paternal-line kinship rather than individual paternity (all males in the paternal line share the same Y-STR haplotype).",
    cocFraudPrevention:
      "COC pedigree verification ensures the collector tests the right male or female lineage relatives and seals all swabs with tamper-evident custody.",
    scenario:
      "During a family trust dispute, two male cousins—Thomas and Grant—separated by 80 years of family rumors used Y-STR testing to confirm they share the exact same direct paternal-line haplotype from their common grandfather, while a female cousin used mtDNA to trace the maternal line.",
    scenarioLink: "/members/scenario-lineage-ystr",
    scenarioLinkLabel: "Try Scenario: Multi-Generation Paternal Line Check (Lesson Extra)",
    quiz: [
      {
        question: "In the Thomas and Grant scenario, who can be tested using Y-STR?",
        options: [
          "Only female cousins",
          "Biological males in the paternal line (Thomas, Grant, their fathers, and sons)",
          "Only maternal grandmothers",
          "Only identical twins",
        ],
        correctIndex: 1,
      },
      {
        question: "What is a key limitation of Y-STR testing?",
        options: [
          "All males in the same direct paternal line share the same Y-STR profile, so it cannot distinguish a father from his brother or cousin",
          "It can only be performed on blood",
          "It changes every generation",
          "It only works on females",
        ],
        correctIndex: 0,
      },
      {
        question: "What does Mitochondrial DNA (mtDNA) trace?",
        options: [
          "Direct paternal lineage across males only",
          "Direct maternal lineage across both males and females",
          "Workplace drug exposure",
          "Blood alcohol concentration",
        ],
        correctIndex: 1,
      },
      {
        question: "Why can't Y-STR be used to verify a female cousin's paternal lineage?",
        options: [
          "Females do not inherit a Y chromosome",
          "Females do not have buccal cells",
          "Y-STR is banned in trust disputes",
          "Only mtDNA works on males",
        ],
        correctIndex: 0,
      },
      {
        question:
          "How should Y-STR be used when individual paternity (not just paternal line) must be proved?",
        options: [
          "It replaces autosomal testing completely",
          "It should be paired with autosomal testing (such as Grandparentage or Sibship)",
          "It invalidates maternal samples",
          "It only tests hair follicles",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-9",
    title: "Immigration DNA Testing (AABB-Accredited)",
    source: "USCIS & U.S. Department of State DNA Guidelines",
    howToCollect:
      "The petitioner in the U.S. is scheduled at an AABB-accredited lab/collection site; the lab ships a sealed kit directly to the U.S. Embassy or Consulate abroad for the beneficiary. Never hand-carry kits to donors.",
    commonErrorsAndDIY:
      "Allowing the family to purchase or mail their own DIY kit results in automatic USCIS rejection. Missing embassy case numbers, expired visas/passports, or unsealed kits also void the test.",
    cocFraudPrevention:
      "Direct lab-to-embassy shipping, consular officer witnessing, passport verification, and direct lab reporting to USCIS eliminate every opportunity for donor tampering.",
    scenario:
      "After USCIS issued a Request for Evidence (RFE) rejecting a family's DIY home DNA kit for a fiancé/family visa petition, an AABB-accredited laboratory dispatched a sealed kit directly to the U.S. Embassy abroad, saving the petition with verified consular Chain of Custody.",
    scenarioLink: "/members/scenarios/fiance-visa-embassy-swab",
    scenarioLinkLabel: "Try Scenario: Embassy Swab That Saved a Visa (Lesson Extra)",
    quiz: [
      {
        question:
          "Who must receive the overseas DNA collection kit in a USCIS immigration DNA case?",
        options: [
          "The beneficiary's home address",
          "The U.S. Embassy, Consulate, or authorized panel physician directly from the AABB lab",
          "The petitioner's attorney",
          "A local retail pharmacy",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What happens if a petitioner submits results from a DIY at-home DNA kit to USCIS?",
        options: [
          "It is accepted with a notarized letter",
          "It is automatically rejected for lack of AABB-accredited Chain of Custody",
          "It is accepted if the probability is over 99%",
          "USCIS retests the same swabs",
        ],
        correctIndex: 1,
      },
      {
        question: "Which accreditation is required for U.S. immigration DNA testing?",
        options: ["OSHA", "AABB", "DOT", "FAA"],
        correctIndex: 1,
      },
      {
        question: "Why must petitioners never hand-carry an immigration DNA kit abroad?",
        options: [
          "It breaks Chain of Custody and causes automatic USCIS/embassy rejection",
          "Airlines ban cotton swabs",
          "It doubles the lab fee",
          "Kits expire in 1 hour",
        ],
        correctIndex: 0,
      },
      {
        question: "Where does the AABB lab send the final immigration DNA report?",
        options: [
          "Only to the petitioner",
          "Directly to USCIS / the U.S. Embassy (with a copy to the petitioner)",
          "To the local DMV",
          "To the donor's employer",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "dna-10",
    title: "Post-Mortem / Forensic DNA Testing",
    source: "AABB Post-Mortem & Forensic Specimen Standards",
    howToCollect:
      "Coordinate with the medical examiner, hospital pathology lab, or family to obtain stored biological specimens (blood cards, paraffin-embedded tissue blocks, pathology slides) or verified personal items (toothbrush, razor, hair with root follicles) under documented Chain of Custody.",
    commonErrorsAndDIY:
      "Formalin-fixed tissue can degrade DNA; shared household toothbrushes or combs may contain mixed DNA from multiple people. Handling forensic items without gloves introduces the collector's own DNA.",
    cocFraudPrevention:
      "Each forensic item is photographed, logged with provenance documentation (who owned it and where it was stored), sealed in tamper-evident evidence bags, and cross-checked against known relatives.",
    scenario:
      "When opposing counsel challenged whether a retained specimen in a funeral home lockbox actually belonged to a deceased estate owner, documented storage logs, intact tamper seals, and a hospital blood-spot card cross-checked against a living sister proved identity for probate.",
    scenarioLink: "/members/scenarios/funeral-home-lockbox",
    scenarioLinkLabel: "Try Scenario: Funeral Home Lockbox & Contested Will (Lesson Extra)",
    quiz: [
      {
        question:
          "When a deceased individual has already been buried, what post-mortem sources can still contain their DNA?",
        options: [
          "Only a fresh buccal swab",
          "Stored hospital/medical-examiner blood cards, pathology slides, or an unshared personal razor/toothbrush",
          "A photocopy of their driver's license",
          "Unwashed clothing with no biological material",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Why must DNA extracted from a personal item (like a razor or toothbrush) be cross-checked against a known biological relative?",
        options: [
          "To verify the item actually contains the deceased person's DNA and not someone else's",
          "Because toothbrushes only carry mtDNA",
          "Because labs cannot extract DNA from razors",
          "To lower the testing fee",
        ],
        correctIndex: 0,
      },
      {
        question: "Which issue commonly affects DNA in formalin-fixed hospital pathology tissue?",
        options: [
          "DNA fragmentation/degradation",
          "The DNA turns into RNA",
          "It doubles the allele count",
          "It prevents Chain of Custody",
        ],
        correctIndex: 0,
      },
      {
        question: "What collector mistake ruins a forensic personal-item sample?",
        options: [
          "Wearing powder-free nitrile gloves",
          "Handling the item with bare hands, adding the collector's own DNA",
          "Using paper evidence bags",
          "Recording the chain of custody",
        ],
        correctIndex: 1,
      },
      {
        question:
          "How do intact tamper-evident seals and storage logs help in a contested probate case?",
        options: [
          "They defeat claims that a relative altered or swapped the retained specimen",
          "They waive court review",
          "They replace DNA extraction",
          "They allow anonymous home mailing",
        ],
        correctIndex: 0,
      },
    ],
  },
];
