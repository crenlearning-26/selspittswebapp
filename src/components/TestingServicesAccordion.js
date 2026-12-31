import React from "react";
import PropTypes from "prop-types";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Biotech as BiotechIcon,
  LocalShipping as LocalShippingIcon,
  Science as ScienceIcon,
  PersonOutline as PersonOutlineIcon,
  AttachMoney as AttachMoneyIcon,
} from "@mui/icons-material";
import paternityDnaFamilyImg from "../assets/images/paternity-dna-family.jpg";
import nippDnaImg from "../assets/images/nipp-dna.jpg";
import maternityDnaImg from "../assets/images/maternity-dna.jpg";
import sibshipDnaImg from "../assets/images/sibship-dna.jpg";
import grandparentageDnaImg from "../assets/images/grandparentage-dna.jpg";
import avuncularDnaImg from "../assets/images/avuncular-dna.jpg";
import twinZygosityDnaImg from "../assets/images/twin-zygosity-dna.jpg";
import lineageAncestryDnaImg from "../assets/images/lineage-ancestry-dna.jpg";
import immigrationDnaImg from "../assets/images/immigration-dna.jpg";
import postMortemDnaImg from "../assets/images/post-mortem-dna.jpg";
import dot5PanelUrineImg from "../assets/images/dot-5-panel-urine.jpg";
import dotBreathAlcoholImg from "../assets/images/dot-breath-alcohol.jpg";
import dotSalivaAsdImg from "../assets/images/dot-saliva-asd.jpg";
import dotObservedCollectionImg from "../assets/images/dot-observed-collection.jpg";
import dotOralFluidImg from "../assets/images/dot-oral-fluid.jpg";
import dotEventTypesImg from "../assets/images/dot-event-types.jpg";
import dotShyBladderImg from "../assets/images/dot-shy-bladder.jpg";
import dotTemperatureValidityImg from "../assets/images/dot-temperature-validity.jpg";
import dotSplitSpecimenImg from "../assets/images/dot-split-specimen.jpg";
import dotCcfErrorsImg from "../assets/images/dot-ccf-errors.jpg";
import daMultipanelUrineImg from "../assets/images/da-multipanel-urine.jpg";
import daPoctRapidCupImg from "../assets/images/da-poct-rapid-cup.jpg";
import daOralFluidImg from "../assets/images/da-oral-fluid.jpg";
import daHairFollicleImg from "../assets/images/da-hair-follicle.jpg";
import daFingernailToenailImg from "../assets/images/da-fingernail-toenail.jpg";
import daEtgAlcoholImg from "../assets/images/da-etg-alcohol.jpg";
import daPethAlcoholImg from "../assets/images/da-peth-alcohol.jpg";
import daBloodBacImg from "../assets/images/da-blood-bac.jpg";
import daHealthcareExtendedImg from "../assets/images/da-healthcare-extended.jpg";
import daValidityCocImg from "../assets/images/da-validity-coc.jpg";
import njCourtProbationImg from "../assets/images/nj-court-probation.jpg";
import njFamilyCustodyImg from "../assets/images/nj-family-custody.jpg";
import njPersonalPeaceImg from "../assets/images/nj-personal-peace.jpg";
import njScramCamImg from "../assets/images/nj-scram-cam.jpg";
import njRemoteBreathalyzerImg from "../assets/images/nj-remote-breathalyzer.jpg";
import njSchoolAthleticsImg from "../assets/images/nj-school-athletics.jpg";
import njRehabRecoveryImg from "../assets/images/nj-rehab-recovery.jpg";
import njPresurgicalPainImg from "../assets/images/nj-presurgical-pain.jpg";
import njSpecimenMatrixImg from "../assets/images/nj-specimen-matrix.jpg";
import njLegalCocImg from "../assets/images/nj-legal-coc.jpg";

const TESTING_CATEGORIES_ACCORDION = [
  {
    id: "dna-testing",
    title: "DNA Testing",
    color: "primary",
    icon: <BiotechIcon fontSize="small" />,
    cards: [
      {
        title: "Paternity DNA Test",
        image: paternityDnaFamilyImg,
        imageAlt: "Family smiling together representing Paternity DNA Testing",
        pricing:
          "Informational/home: ~$225–$325 • Legal (COC): ~$295–$425+ (plus per-person collection fees where billed separately).",
        details: [
          {
            label: "Purpose",
            text: "Confirms or excludes whether a specific man is the biological father of a child.",
          },
          {
            label: "Variants",
            text: "Legal / Chain-of-Custody (court-admissible for child support, custody, birth certificates) and Informational / Peace-of-Mind (at-home kits).",
          },
          {
            label: "Samples",
            text: "Buccal (cheek) swabs, or discreet forensic samples (hair follicles, nail clippings, toothbrushes).",
          },
        ],
      },
      {
        title: "Non-Invasive Prenatal Paternity (NIPP) Test",
        image: nippDnaImg,
        imageAlt:
          "Expecting parents with children representing Non-Invasive Prenatal Paternity Testing",
        pricing:
          "~$1,300–$1,600+ depending on turnaround time and lab (invasive routes like amniocentesis or CVS are separate medical procedures).",
        details: [
          {
            label: "Purpose",
            text: "Establishes paternity during pregnancy (as early as 7–8 weeks) without risk to the fetus.",
          },
          {
            label: "Samples",
            text: "Maternal blood draw (analyzing cell-free fetal DNA) and alleged father’s cheek swab.",
          },
        ],
      },
      {
        title: "Maternity DNA Test",
        image: maternityDnaImg,
        imageAlt: "Mother and adult daughter smiling representing Maternity DNA Testing",
        pricing: "~$325–$425+ depending on legal (COC) vs. informational handling.",
        details: [
          {
            label: "Purpose",
            text: "Confirms whether a woman is the biological mother of a child.",
          },
          {
            label: "Common Uses",
            text: "Adoption reunions, hospital mix-up verification, IVF embryo verification, and immigration petitions.",
          },
        ],
      },
      {
        title: "Sibship (Sibling) DNA Test",
        image: sibshipDnaImg,
        imageAlt: "Illustration of siblings and father representing Sibship DNA Testing",
        pricing: "~$350–$695+ (higher for multi-person reconstructions or missing-mother setups).",
        details: [
          {
            label: "Purpose",
            text: "Determines whether two or more individuals share both biological parents (full siblings), one biological parent (half-siblings), or are unrelated.",
          },
          {
            label: "Note",
            text: "Often used when an alleged parent is unavailable or deceased; adding a known parent’s sample increases statistical accuracy.",
          },
        ],
      },
      {
        title: "Grandparentage DNA Test",
        image: grandparentageDnaImg,
        imageAlt: "Grandparents with grandchildren representing Grandparentage DNA Testing",
        pricing: "~$350–$695+ (higher for multi-person reconstructions or missing-mother setups).",
        details: [
          {
            label: "Purpose",
            text: "Establishes biological lineage between a child and paternal or maternal grandparents when a parent is unavailable.",
          },
          {
            label: "Variants",
            text: "Single-grandparent or duo-grandparent (both paternal or both maternal grandparents tested together for higher accuracy).",
          },
        ],
      },
      {
        title: "Avuncular (Aunt / Uncle) DNA Test",
        image: avuncularDnaImg,
        imageAlt: "Military family with newborn representing Avuncular DNA Testing",
        pricing: "~$350–$695+ (higher for multi-person reconstructions or missing-mother setups).",
        details: [
          {
            label: "Purpose",
            text: "Compares a child’s DNA against a biological aunt or uncle (the sibling of an unavailable alleged parent) to confirm a biological connection.",
          },
        ],
      },
      {
        title: "Twin Zygosity DNA Test",
        image: twinZygosityDnaImg,
        imageAlt: "Young twin brothers smiling representing Twin Zygosity DNA Testing",
        pricing: "~$350–$695+ depending on legal (COC) vs. informational handling.",
        details: [
          {
            label: "Purpose",
            text: "Determines whether twins (or multiples) are identical (monozygotic, sharing 100% of DNA) or fraternal (dizygotic, sharing ~50% of DNA like standard full siblings).",
          },
        ],
      },
      {
        title: "Lineage & Ancestry DNA Tests (Y-STR & mtDNA)",
        image: lineageAncestryDnaImg,
        imageAlt: "Multi-generational family portrait representing Lineage and Ancestry DNA Tests",
        pricing: "Ancestry/lineage panels (Y-STR, mtDNA) vary widely by lab and marker depth.",
        details: [
          {
            label: "Y-Chromosome (Y-STR)",
            text: "Traces direct paternal lineage across males (fathers, sons, paternal uncles, paternal grandfathers).",
          },
          {
            label: "Mitochondrial DNA (mtDNA)",
            text: "Traces direct maternal lineage across males and females (mothers, children, maternal grandmothers, maternal aunts).",
          },
        ],
      },
      {
        title: "Immigration DNA Testing (AABB-Accredited)",
        image: immigrationDnaImg,
        imageAlt: "Laboratory specialist handling sealed kits for Immigration DNA Testing",
        pricing: "Often ~$500+ for AABB-accredited cases before extra travelers and shipping.",
        details: [
          {
            label: "Purpose",
            text: "Strict chain-of-custody relationship testing (paternity, maternity, sibling, grandparent) required by USCIS, embassies, and consulates for visa and citizenship petitions.",
          },
        ],
      },
      {
        title: "Post-Mortem / Forensic DNA Testing",
        image: postMortemDnaImg,
        imageAlt:
          "Gloved specialist placing forensic specimen into lockbox for Post-Mortem DNA Testing",
        pricing:
          "Custom/quote-based (often starting in the high hundreds per sample/case plus legal/expert fees).",
        details: [
          {
            label: "Purpose",
            text: "Establishes paternity or kinship using stored biological specimens (blood spots, tissue samples, pathology slides) or personal items after an individual has passed away.",
          },
        ],
      },
    ],
  },
  {
    id: "dot-collection",
    title: "DOT Collection (49 CFR Part 40 Regulated)",
    color: "secondary",
    icon: <LocalShippingIcon fontSize="small" />,
    cards: [
      {
        title: "DOT 5-Panel Urine Drug Screen",
        image: dot5PanelUrineImg,
        imageAlt: "Laboratory specimen cups for DOT 5-Panel Urine Drug Screen",
        pricing:
          "~$35–$140 all-in (depending on collection, lab & MRO bundling); federal Clearinghouse queries are $1.25/query.",
        details: [
          {
            label: "Purpose",
            text: "Federally mandated laboratory drug screen for safety-sensitive workers (FMCSA, FAA, FRA, FTA, PHMSA, USCG).",
          },
          {
            label: "Substances Tested",
            text: "Marijuana (THC), Cocaine, Amphetamines/Methamphetamines, Opioids (codeine, morphine, heroin, hydrocodone, hydromorphone, oxycodone, oxymorphone), and Phencyclidine (PCP).",
          },
        ],
      },
      {
        title: "DOT Breath Alcohol Test (BAT)",
        image: dotBreathAlcoholImg,
        imageAlt: "Commercial driver performing a DOT Breath Alcohol Test on an EBT device",
        pricing: "~$40–$100+ (urine + BAT combo visits cost less than two separate visits).",
        details: [
          {
            label: "Purpose",
            text: "Measures Breath Alcohol Concentration (BrAC) using an NHTSA-approved Evidential Breath Testing (EBT) device.",
          },
          {
            label: "Protocol",
            text: "Includes a screening test and, if BrAC is ≥ 0.02, a mandatory 15-minute waiting period followed by a confirmation test.",
          },
        ],
      },
      {
        title: "DOT Saliva Alcohol Screening (ASD)",
        image: dotSalivaAsdImg,
        imageAlt: "Collector conducting a DOT Saliva Alcohol Screening test",
        pricing:
          "~$45–$90+ depending on provider (near or slightly above urine when device costs are factored in).",
        details: [
          {
            label: "Purpose",
            text: "Approved screening method using an NHTSA-approved Alcohol Screening Device (swab or strip) to detect alcohol; any result ≥ 0.02 requires confirmation via an EBT breath device.",
          },
        ],
      },
      {
        title: "DOT Directly Observed Urine Collection",
        image: dotObservedCollectionImg,
        imageAlt: "Collector and driver preparing for DOT Directly Observed Urine Collection",
        pricing:
          "Often billed as add-on or re-test fees; observed, after-hours, and mobile fees vary heavily by site.",
        details: [
          {
            label: "Purpose",
            text: "Mandatory same-gender observed collection triggered by specific events.",
          },
          {
            label: "Triggers",
            text: "Return-to-Duty (RTD) tests, Follow-Up tests, invalid/dilute specimens without medical explanation, or suspected tampering/substitution during a standard collection.",
          },
        ],
      },
      {
        title: "DOT Oral Fluid (Saliva) Drug Collection",
        image: dotOralFluidImg,
        imageAlt: "Sealed specimen bottles representing DOT Oral Fluid Drug Collection",
        pricing:
          "~$45–$90+ depending on provider (near or slightly above urine when lab/device costs are factored in).",
        details: [
          {
            label: "Purpose",
            text: "Authorized alternative specimen methodology under 49 CFR Part 40 (effective once at least two HHS-certified oral fluid laboratories are operational) used for standard or observed collections.",
          },
        ],
      },
      {
        title: "DOT Collection Event Types (Testing Reasons)",
        image: dotEventTypesImg,
        imageAlt: "Commercial truck post-accident scene representing DOT testing reasons",
        pricing:
          "Priced by test type (~$35–$140 urine; ~$40–$100+ BAT); after-hours & post-accident mobile fees vary by site.",
        details: [
          {
            label: "Pre-Employment",
            text: "Required before performing safety-sensitive duties.",
          },
          {
            label: "Random",
            text: "Unannounced selection from a DOT-compliant consortium pool.",
          },
          {
            label: "Post-Accident",
            text: "Conducted within strict federal time windows (8 hours for alcohol, 32 hours for drugs) following qualifying DOT accidents.",
          },
          {
            label: "Reasonable Suspicion",
            text: "Triggered by trained supervisor observations of appearance, behavior, speech, or body odor.",
          },
          {
            label: "Return-to-Duty (RTD) & Follow-Up",
            text: "Required after a DOT violation and SAP (Substance Abuse Professional) evaluation.",
          },
        ],
      },
      {
        title: "Shy Bladder & Insufficient Specimen Procedures",
        image: dotShyBladderImg,
        imageAlt: "Gloved hand holding an insufficient urine specimen under 45 mL",
        pricing:
          "Often billed as add-on extended-wait or MRO medical evaluation fees; varies heavily by site.",
        details: [
          {
            label: "Purpose",
            text: "49 CFR Part 40 protocol when a donor cannot provide at least 45 mL of urine on the first attempt.",
          },
          {
            label: "Protocol",
            text: "Donor is given up to 3 hours and up to 40 oz of fluid; failure to provide 45 mL triggers a mandatory MRO medical evaluation.",
          },
        ],
      },
      {
        title: "Specimen Temperature, Adulteration & Validity Checks",
        image: dotTemperatureValidityImg,
        imageAlt:
          "Collector verifying specimen temperature strip within 90 to 100 degrees Fahrenheit",
        pricing:
          "Included in standard DOT collection; out-of-range temperature triggers an observed recollection (add-on fees vary by site).",
        details: [
          {
            label: "Temperature Window",
            text: "Urine temperature must read between 90°F and 100°F (32°C–38°C) within 4 minutes of collection.",
          },
          {
            label: "Validity",
            text: "Collectors inspect for unusual color, odor, foaming, or signs of tampering; out-of-range temperature triggers an immediate observed recollection.",
          },
        ],
      },
      {
        title: "Split Specimen Rights & MRO Verification",
        image: dotSplitSpecimenImg,
        imageAlt: "Illustration of pouring a urine specimen into Bottle A and Bottle B split tubes",
        pricing:
          "Initial split collection is included; Bottle B re-testing at a second HHS-certified lab is billed as a separate re-test fee.",
        details: [
          {
            label: "Split Collection",
            text: "Every DOT urine collection is poured into Primary (Bottle A, ≥30 mL) and Split (Bottle B, ≥15 mL) containers and sealed in front of the donor.",
          },
          {
            label: "MRO & Bottle B",
            text: "If Bottle A tests positive, adulterated, or substituted, the MRO informs the donor of their 72-hour right to request Bottle B re-testing at a second HHS-certified lab.",
          },
        ],
      },
      {
        title: "Federal CCF Error Correction & Fatal Flaws",
        image: dotCcfErrorsImg,
        imageAlt: "Collector reviewing Federal Custody and Control Form for errors and fatal flaws",
        pricing:
          "Often billed as re-test or training fees (e.g., collector error-correction training around $175 at published clinics).",
        details: [
          {
            label: "Fatal Flaws",
            text: "Missing collector signature, broken or missing tamper-evident bottle seals, mismatched Specimen IDs, or insufficient volume cancel the test immediately.",
          },
          {
            label: "Correctable Flaws",
            text: "Minor omissions (e.g., missing donor signature or unchecked box) require a signed Memorandum for Record (MFR) from the collector.",
          },
        ],
      },
    ],
  },
  {
    id: "drug-alcohol-testing",
    title: "Drug and Alcohol Testing (Non-DOT Workplace & Clinical)",
    color: "info",
    icon: <ScienceIcon fontSize="small" />,
    cards: [
      {
        title: "Multi-Panel Urine Drug Screens (5, 10, 12, and 14-Panel)",
        image: daMultipanelUrineImg,
        imageAlt: "Workplace safety testing for Multi-Panel Urine Drug Screens",
        pricing: "Lab panels generally ~$45–$100+ depending on panel size and confirmation.",
        details: [
          { label: "5-Panel", text: "THC, Cocaine, Opiates, Amphetamines, PCP." },
          {
            label: "10-Panel",
            text: "Adds Benzodiazepines, Barbiturates, Methadone, Propoxyphene, Methaqualone.",
          },
          {
            label: "12-Panel & 14-Panel",
            text: "Expands to include Oxycodone, Buprenorphine, Fentanyl, Tramadol, MDMA (Ecstasy), and Synthetic Cannabinoids (K2/Spice).",
          },
        ],
      },
      {
        title: "Instant / Point-of-Care (POCT) Rapid Drug Cups",
        image: daPoctRapidCupImg,
        imageAlt: "Instant Point-of-Care rapid urine drug screening cup",
        pricing:
          "Instant cups often ~$40–$70 (lab GC/MS or LC-MS/MS confirmation billed separately if non-negative).",
        details: [
          {
            label: "Purpose",
            text: "On-site immunoassay urine cups providing preliminary negative results within 5 minutes; non-negative screens are sent to a certified lab for GC/MS or LC-MS/MS confirmation.",
          },
        ],
      },
      {
        title: "Oral Fluid (Saliva) Lab & Rapid Drug Tests",
        image: daOralFluidImg,
        imageAlt: "Observed oral fluid saliva swab drug test collection",
        pricing: "~$50–$85+ depending on panel size and rapid vs. lab confirmation.",
        details: [
          {
            label: "Purpose",
            text: "Directly observed swab collection ideal for detecting recent substance use (within 1–48 hours) and preventing specimen adulteration.",
          },
        ],
      },
      {
        title: "Hair Follicle Drug Testing (5-Panel to 17-Panel)",
        image: daHairFollicleImg,
        imageAlt: "Illustration of hair follicle sample collection",
        pricing: "~$115–$375+ scaling up with panel count (5 to 17–20 panels) and add-ons.",
        details: [
          {
            label: "Purpose",
            text: "Analyzes a 1.5-inch head or body hair sample to detect repetitive drug use over an approximate 90-day lookback window.",
          },
        ],
      },
      {
        title: "Fingernail / Toenail Drug Testing",
        image: daFingernailToenailImg,
        imageAlt: "Keratin fingernail specimen testing when hair is unavailable",
        pricing: "~$115–$375+ scaling up with panel count (5 to 17–20 panels) and add-ons.",
        details: [
          {
            label: "Purpose",
            text: "Keratin-based testing used when hair is unavailable; provides a long-term detection window of roughly 3 to 6 months (fingernails) or up to 12 months (toenails).",
          },
        ],
      },
      {
        title: "EtG / EtS Urine Alcohol Testing (80-Hour Alcohol Test)",
        image: daEtgAlcoholImg,
        imageAlt: "Alcohol beverage representing 80-hour EtG and EtS biomarker testing",
        pricing: "EtG urine often ~$40–$85+ (bundled or standalone).",
        details: [
          {
            label: "Purpose",
            text: "Detects Ethyl Glucuronide (EtG) and Ethyl Sulfate (EtS)—direct biomarkers of ethanol—allowing detection of alcohol consumption up to 72–80 hours after drinking.",
          },
        ],
      },
      {
        title: "PEth (Phosphatidylethanol) Blood Spot Alcohol Test",
        image: daPethAlcoholImg,
        imageAlt: "Packaged pharmaceutical and substance panels for extended biomarker review",
        pricing: "PEth blood testing frequently ~$260+ depending on lab and draw site.",
        details: [
          {
            label: "Purpose",
            text: "Measures a blood biomarker formed only in the presence of ethanol; identifies chronic or heavy alcohol use over the past 2 to 4 weeks.",
          },
        ],
      },
      {
        title: "Blood Drug & Alcohol Panel (BAC & Toxicology)",
        image: daBloodBacImg,
        imageAlt: "Clinical blood draw for Blood Alcohol Concentration and toxicology",
        pricing:
          "Usually quote-based or ~$100–$300+ depending on draw/mobile fees and toxicology depth.",
        details: [
          {
            label: "Purpose",
            text: "Measures exact Blood Alcohol Concentration (BAC) and active parent drug levels in blood; commonly used in post-accident clinical settings and medical evaluations.",
          },
        ],
      },
      {
        title: "Healthcare & Professional Extended Panels",
        image: daHealthcareExtendedImg,
        imageAlt: "Healthcare clinician inspecting extended toxicology panel specimen",
        pricing:
          "Usually quote-based or ~$100–$300+ depending on draw/mobile fees and toxicology depth.",
        details: [
          {
            label: "Purpose",
            text: "Specialized 14- to 20-panel screens (including Meperidine, Ketamine, Propofol, Gabapentin, and Kratom) tailored for hospitals, physicians, nurses, and pharmacists.",
          },
        ],
      },
      {
        title: "Specimen Validity, Adulteration & Non-DOT COC Integrity",
        image: daValidityCocImg,
        imageAlt: "Gloved hand inspecting Non-DOT specimen temperature strip and custody seal",
        pricing:
          "Standard validity checks included in lab panels (~$45–$100+); formal COC handling fees vary by clinic.",
        details: [
          {
            label: "Validity Checks",
            text: "Checks specimen temperature (90°F–100°F), pH, creatinine, and oxidants to detect dilution, substitution, or chemical adulteration.",
          },
          {
            label: "COC Integrity",
            text: "Maintains signed Non-DOT Chain of Custody forms, donor ID verification, and tamper-evident seals for defensible workplace or clinical reporting.",
          },
        ],
      },
    ],
  },
  {
    id: "non-job-related-testing",
    title: "Non-Job Related Drug and Alcohol Testing",
    color: "default",
    icon: <PersonOutlineIcon fontSize="small" />,
    cards: [
      {
        title: "Court-Ordered & Probation / Parole Monitoring",
        image: njCourtProbationImg,
        imageAlt: "Forensic specimen screening for Court-Ordered and Probation Monitoring",
        pricing:
          "Priced as the underlying urine/hair/EtG/breath test plus chain-of-custody or court documentation fees.",
        details: [
          {
            label: "Purpose",
            text: "Mandatory randomized or scheduled urine, EtG, or hair testing for individuals under criminal supervision, DUI/DWI diversion programs, or drug court compliance.",
          },
        ],
      },
      {
        title: "Family Law & Child Custody Testing",
        image: njFamilyCustodyImg,
        imageAlt: "Everyday products compared against Chain of Custody Family Law testing",
        pricing:
          "Priced as the underlying urine/hair/EtG/PEth test plus chain-of-custody or court-admissible documentation fees.",
        details: [
          {
            label: "Purpose",
            text: "Chain-of-custody drug and alcohol panels (frequently hair follicle, nail, or PEth blood tests) ordered by family courts or requested by attorneys in custody and visitation disputes.",
          },
        ],
      },
      {
        title: "Personal / Parental / Peace-of-Mind Testing",
        image: njPersonalPeaceImg,
        imageAlt: "Rapid screening cup for Personal and Peace-of-Mind Testing",
        pricing:
          "Priced as the underlying urine/hair/EtG/breath test (optional COC documentation adds a clinic fee).",
        details: [
          {
            label: "Purpose",
            text: "Confidential, self-requested testing (at-home kits or walk-in lab appointments) for parents monitoring teenagers, concerned family members, or individuals verifying their own clean status.",
          },
        ],
      },
      {
        title: "SCRAM CAM (Continuous Alcohol Monitoring Ankle Bracelet)",
        image: njScramCamImg,
        imageAlt: "Alcohol and substance monitoring for SCRAM CAM compliance",
        pricing:
          "~$300–$360+/month (~$10–$15/day depending on jurisdiction/distributor, plus activation/install fees).",
        details: [
          {
            label: "Purpose",
            text: "Transdermal monitoring device worn on the ankle that samples perspiration every 30 minutes 24/7 to detect alcohol consumption for court or personal accountability.",
          },
        ],
      },
      {
        title: "Remote Breathalyzer / Soberlink Monitoring",
        image: njRemoteBreathalyzerImg,
        imageAlt: "Handheld remote breathalyzer monitoring device",
        pricing:
          "~$80–$285+/month depending on tier, device rental/purchase, and monitoring level.",
        details: [
          {
            label: "Purpose",
            text: "Handheld cellular breathalyzer with facial recognition and GPS verification used for scheduled daily alcohol testing in custody agreements or recovery programs.",
          },
        ],
      },
      {
        title: "School, Collegiate & Youth Athletics Testing",
        image: njSchoolAthleticsImg,
        imageAlt: "Social substance screening for School and Athletics Testing",
        pricing:
          "Priced as the underlying urine/hair/EtG/breath test plus chain-of-custody or program reporting fees.",
        details: [
          {
            label: "Purpose",
            text: "Drug and performance-enhancing substance (PED) screening conducted by private schools, athletic programs, or extracurricular organizations.",
          },
        ],
      },
      {
        title: "Rehabilitation, Sober Living & Recovery House Testing",
        image: njRehabRecoveryImg,
        imageAlt: "Recovery compliance screening for Rehabilitation and Sober Living",
        pricing:
          "Priced as the underlying urine/hair/EtG/breath test plus chain-of-custody or court documentation fees.",
        details: [
          {
            label: "Purpose",
            text: "Frequent rapid urine, saliva, and breathalyzer screens used by outpatient treatment centers and sober living facilities to support sobriety compliance.",
          },
        ],
      },
      {
        title: "Pre-Surgical & Pain Management Compliance Testing",
        image: njPresurgicalPainImg,
        imageAlt: "Clinical specialist preparing Pre-Surgical and Pain Management testing",
        pricing:
          "Priced as the underlying urine/hair/EtG/breath test plus clinical confirmation or documentation fees.",
        details: [
          {
            label: "Purpose",
            text: "Clinical toxicology screens ordered by physicians to verify patients are taking prescribed controlled medications properly and abstaining from illicit substances.",
          },
        ],
      },
      {
        title: "Choosing the Right Specimen Matrix for Non-Job Cases",
        image: njSpecimenMatrixImg,
        imageAlt: "Keratin nail specimen matrix for long-term non-job testing",
        pricing:
          "Priced by selected matrix (urine ~$45–$100+, EtG ~$40–$85+, hair/nail ~$115–$375+) plus COC fees.",
        details: [
          {
            label: "Matrix Selection",
            text: "Matches detection window to the legal or personal need—urine/saliva for recent use (1–4 days), EtG for 80-hour alcohol, and hair or nails for 90-day to 12-month history.",
          },
        ],
      },
      {
        title: "Legal Chain of Custody Documentation for Non-Job Cases",
        image: njLegalCocImg,
        imageAlt: "Gloved hand verifying urine temperature strip and Chain of Custody seal",
        pricing:
          "Underlying urine/hair/EtG/breath test price plus chain-of-custody or court-admissible documentation fees.",
        details: [
          {
            label: "Court Admissibility",
            text: "Requires neutral third-party collection, government photo ID verification, temperature/validity checks, and tamper-evident seals to be accepted in court.",
          },
        ],
      },
    ],
  },
];

export default function TestingServicesAccordion({ expandedCategory, onToggleCategory }) {
  return (
    <Box
      sx={{
        bgcolor: "#F4F6F9",
        py: { xs: 5, md: 7 },
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", maxWidth: 740, mx: "auto", mb: 4 }}>
          <Typography variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2.1rem" }, mb: 1 }}>
            Testing Services Reference Guide
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Expand any category below to review available chain-of-custody, regulatory, workplace,
            and personal testing options.
          </Typography>
        </Box>

        <Stack spacing={2}>
          {TESTING_CATEGORIES_ACCORDION.map((category) => (
            <Accordion
              key={category.id}
              id={category.id}
              expanded={expandedCategory === category.id}
              onChange={() => onToggleCategory(category.id)}
              disableGutters
              elevation={1}
              sx={{
                scrollMarginTop: "84px",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "10px !important",
                overflow: "hidden",
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon color="primary" />}
                aria-controls={`${category.id}-content`}
                id={`${category.id}-header`}
                sx={{
                  bgcolor: "#FFFFFF",
                  px: { xs: 2, md: 3 },
                  py: 1,
                  "&.Mui-expanded": {
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    bgcolor: "#F8FAFC",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    pr: 2,
                    gap: 1.5,
                    flexWrap: "wrap",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                    <Chip
                      icon={category.icon}
                      label={category.title}
                      color={category.color}
                      variant="outlined"
                      sx={{ fontWeight: 700, fontSize: "0.9rem", py: 0.5 }}
                    />
                  </Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={600}>
                    {category.cards.length} Testing Options
                  </Typography>
                </Box>
              </AccordionSummary>

              <AccordionDetails sx={{ p: { xs: 2, md: 3 }, bgcolor: "#F8FAFC" }}>
                <Grid container spacing={2.5} alignItems="stretch">
                  {category.cards.map((card) => (
                    <Grid item xs={12} sm={6} md={4} key={card.title}>
                      <Card
                        elevation={1}
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          overflow: "hidden",
                          border: "1px solid",
                          borderColor: "divider",
                          borderTop: "4px solid",
                          borderTopColor:
                            category.color === "default"
                              ? "text.secondary"
                              : `${category.color}.main`,
                        }}
                      >
                        {card.image && (
                          <CardMedia
                            component="img"
                            image={card.image}
                            alt={card.imageAlt || card.title}
                            loading="lazy"
                            sx={{
                              height: 200,
                              width: "100%",
                              objectFit: "cover",
                              objectPosition: "center 30%",
                              borderBottom: "1px solid",
                              borderColor: "divider",
                            }}
                          />
                        )}
                        <CardContent
                          sx={{
                            p: 2.5,
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "column",
                          }}
                        >
                          <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            color="primary.main"
                            gutterBottom
                            sx={{ lineHeight: 1.3 }}
                          >
                            {card.title}
                          </Typography>
                          <Divider sx={{ my: 1.25 }} />
                          <Stack spacing={1.25} sx={{ flexGrow: 1 }}>
                            {card.details.map((item) => (
                              <Typography
                                key={item.label}
                                variant="body2"
                                color="text.secondary"
                                sx={{ lineHeight: 1.55 }}
                              >
                                <Box
                                  component="span"
                                  sx={{ fontWeight: 700, color: "text.primary" }}
                                >
                                  {item.label}:{" "}
                                </Box>
                                {item.text}
                              </Typography>
                            ))}
                          </Stack>
                          {card.pricing && (
                            <Box
                              sx={{
                                mt: 2,
                                pt: 1.5,
                                px: 1.5,
                                pb: 1.25,
                                borderRadius: 1.5,
                                bgcolor: "#F0F5F9",
                                border: "1px solid",
                                borderColor: "divider",
                              }}
                            >
                              <Stack
                                direction="row"
                                spacing={0.5}
                                alignItems="center"
                                sx={{ mb: 0.5 }}
                              >
                                <AttachMoneyIcon
                                  sx={{ fontSize: "1rem", color: "secondary.main" }}
                                />
                                <Typography
                                  variant="caption"
                                  fontWeight={700}
                                  color="secondary.main"
                                  sx={{ textTransform: "uppercase", letterSpacing: 0.4 }}
                                >
                                  Typical Pricing
                                </Typography>
                              </Stack>
                              <Typography
                                variant="caption"
                                color="text.primary"
                                sx={{ display: "block", lineHeight: 1.45, fontWeight: 500 }}
                              >
                                {card.pricing}
                              </Typography>
                            </Box>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

TestingServicesAccordion.propTypes = {
  expandedCategory: PropTypes.string,
  onToggleCategory: PropTypes.func.isRequired,
};

TestingServicesAccordion.defaultProps = {
  expandedCategory: null,
};
