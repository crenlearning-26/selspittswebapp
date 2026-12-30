import React from "react";
import PropTypes from "prop-types";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Card,
  CardContent,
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
} from "@mui/icons-material";

const TESTING_CATEGORIES_ACCORDION = [
  {
    id: "dna-testing",
    title: "DNA Testing",
    color: "primary",
    icon: <BiotechIcon fontSize="small" />,
    cards: [
      {
        title: "Paternity DNA Test",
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
        details: [
          {
            label: "Purpose",
            text: "Compares a child’s DNA against a biological aunt or uncle (the sibling of an unavailable alleged parent) to confirm a biological connection.",
          },
        ],
      },
      {
        title: "Twin Zygosity DNA Test",
        details: [
          {
            label: "Purpose",
            text: "Determines whether twins (or multiples) are identical (monozygotic, sharing 100% of DNA) or fraternal (dizygotic, sharing ~50% of DNA like standard full siblings).",
          },
        ],
      },
      {
        title: "Lineage & Ancestry DNA Tests (Y-STR & mtDNA)",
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
        details: [
          {
            label: "Purpose",
            text: "Strict chain-of-custody relationship testing (paternity, maternity, sibling, grandparent) required by USCIS, embassies, and consulates for visa and citizenship petitions.",
          },
        ],
      },
      {
        title: "Post-Mortem / Forensic DNA Testing",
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
        details: [
          {
            label: "Purpose",
            text: "Approved screening method using an NHTSA-approved Alcohol Screening Device (swab or strip) to detect alcohol; any result ≥ 0.02 requires confirmation via an EBT breath device.",
          },
        ],
      },
      {
        title: "DOT Directly Observed Urine Collection",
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
        details: [
          {
            label: "Purpose",
            text: "Authorized alternative specimen methodology under 49 CFR Part 40 (effective once at least two HHS-certified oral fluid laboratories are operational) used for standard or observed collections.",
          },
        ],
      },
      {
        title: "DOT Collection Event Types (Testing Reasons)",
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
        details: [
          {
            label: "Purpose",
            text: "On-site immunoassay urine cups providing preliminary negative results within 5 minutes; non-negative screens are sent to a certified lab for GC/MS or LC-MS/MS confirmation.",
          },
        ],
      },
      {
        title: "Oral Fluid (Saliva) Lab & Rapid Drug Tests",
        details: [
          {
            label: "Purpose",
            text: "Directly observed swab collection ideal for detecting recent substance use (within 1–48 hours) and preventing specimen adulteration.",
          },
        ],
      },
      {
        title: "Hair Follicle Drug Testing (5-Panel to 17-Panel)",
        details: [
          {
            label: "Purpose",
            text: "Analyzes a 1.5-inch head or body hair sample to detect repetitive drug use over an approximate 90-day lookback window.",
          },
        ],
      },
      {
        title: "Fingernail / Toenail Drug Testing",
        details: [
          {
            label: "Purpose",
            text: "Keratin-based testing used when hair is unavailable; provides a long-term detection window of roughly 3 to 6 months (fingernails) or up to 12 months (toenails).",
          },
        ],
      },
      {
        title: "EtG / EtS Urine Alcohol Testing (80-Hour Alcohol Test)",
        details: [
          {
            label: "Purpose",
            text: "Detects Ethyl Glucuronide (EtG) and Ethyl Sulfate (EtS)—direct biomarkers of ethanol—allowing detection of alcohol consumption up to 72–80 hours after drinking.",
          },
        ],
      },
      {
        title: "PEth (Phosphatidylethanol) Blood Spot Alcohol Test",
        details: [
          {
            label: "Purpose",
            text: "Measures a blood biomarker formed only in the presence of ethanol; identifies chronic or heavy alcohol use over the past 2 to 4 weeks.",
          },
        ],
      },
      {
        title: "Blood Drug & Alcohol Panel (BAC & Toxicology)",
        details: [
          {
            label: "Purpose",
            text: "Measures exact Blood Alcohol Concentration (BAC) and active parent drug levels in blood; commonly used in post-accident clinical settings and medical evaluations.",
          },
        ],
      },
      {
        title: "Healthcare & Professional Extended Panels",
        details: [
          {
            label: "Purpose",
            text: "Specialized 14- to 20-panel screens (including Meperidine, Ketamine, Propofol, Gabapentin, and Kratom) tailored for hospitals, physicians, nurses, and pharmacists.",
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
        details: [
          {
            label: "Purpose",
            text: "Mandatory randomized or scheduled urine, EtG, or hair testing for individuals under criminal supervision, DUI/DWI diversion programs, or drug court compliance.",
          },
        ],
      },
      {
        title: "Family Law & Child Custody Testing",
        details: [
          {
            label: "Purpose",
            text: "Chain-of-custody drug and alcohol panels (frequently hair follicle, nail, or PEth blood tests) ordered by family courts or requested by attorneys in custody and visitation disputes.",
          },
        ],
      },
      {
        title: "Personal / Parental / Peace-of-Mind Testing",
        details: [
          {
            label: "Purpose",
            text: "Confidential, self-requested testing (at-home kits or walk-in lab appointments) for parents monitoring teenagers, concerned family members, or individuals verifying their own clean status.",
          },
        ],
      },
      {
        title: "SCRAM CAM (Continuous Alcohol Monitoring Ankle Bracelet)",
        details: [
          {
            label: "Purpose",
            text: "Transdermal monitoring device worn on the ankle that samples perspiration every 30 minutes 24/7 to detect alcohol consumption for court or personal accountability.",
          },
        ],
      },
      {
        title: "Remote Breathalyzer / Soberlink Monitoring",
        details: [
          {
            label: "Purpose",
            text: "Handheld cellular breathalyzer with facial recognition and GPS verification used for scheduled daily alcohol testing in custody agreements or recovery programs.",
          },
        ],
      },
      {
        title: "School, Collegiate & Youth Athletics Testing",
        details: [
          {
            label: "Purpose",
            text: "Drug and performance-enhancing substance (PED) screening conducted by private schools, athletic programs, or extracurricular organizations.",
          },
        ],
      },
      {
        title: "Rehabilitation, Sober Living & Recovery House Testing",
        details: [
          {
            label: "Purpose",
            text: "Frequent rapid urine, saliva, and breathalyzer screens used by outpatient treatment centers and sober living facilities to support sobriety compliance.",
          },
        ],
      },
      {
        title: "Pre-Surgical & Pain Management Compliance Testing",
        details: [
          {
            label: "Purpose",
            text: "Clinical toxicology screens ordered by physicians to verify patients are taking prescribed controlled medications properly and abstaining from illicit substances.",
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
                          border: "1px solid",
                          borderColor: "divider",
                          borderTop: "4px solid",
                          borderTopColor:
                            category.color === "default"
                              ? "text.secondary"
                              : `${category.color}.main`,
                        }}
                      >
                        <CardContent sx={{ p: 2.5, flexGrow: 1 }}>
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
                          <Stack spacing={1.25}>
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
