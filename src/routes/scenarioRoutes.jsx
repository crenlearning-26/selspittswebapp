import React from "react";
import { Navigate, Route } from "react-router-dom";
import { TEN_TEST_SCENARIOS } from "../data/tenTestScenarios";
import { COURSE_SCENARIOS } from "../data/courseScenarios";
import ScenarioTemplatePage from "../pages/scenarios/ScenarioTemplatePage";
import BenefitsInDangerScenario from "../pages/scenarios/BenefitsInDangerScenario";
import VirginiaNippScenario from "../pages/scenarios/VirginiaNippScenario";
import MaternityVerificationScenario from "../pages/scenarios/MaternityVerificationScenario";
import SibshipEstateScenario from "../pages/scenarios/SibshipEstateScenario";

export const scenarioRoutes = TEN_TEST_SCENARIOS.map((scenario) => {
  if (scenario.id === "indirect-kinship") {
    return <Route key={scenario.id} path={scenario.route} element={<BenefitsInDangerScenario />} />;
  }
  if (scenario.id === "nipp") {
    return <Route key={scenario.id} path={scenario.route} element={<VirginiaNippScenario />} />;
  }
  return (
    <Route
      key={scenario.id}
      path={scenario.route}
      element={<ScenarioTemplatePage scenario={scenario} />}
    />
  );
});

export function getScenarioRoutes({ authChecked, currentUser }) {
  const wrapProtected = (element) => {
    if (!authChecked) return null;
    return currentUser ? element : <Navigate to="/login" replace />;
  };

  return (
    <>
      {TEN_TEST_SCENARIOS.map((scenario) => {
        let element;
        if (scenario.id === "indirect-kinship") {
          element = <BenefitsInDangerScenario />;
        } else if (scenario.id === "nipp") {
          element = <VirginiaNippScenario />;
        } else {
          element = <ScenarioTemplatePage scenario={scenario} />;
        }

        return <Route key={scenario.id} path={scenario.route} element={wrapProtected(element)} />;
      })}
      <Route
        path="/members/scenario-benefits-in-danger"
        element={wrapProtected(<BenefitsInDangerScenario />)}
      />
      <Route
        path="/members/scenario-virginia-nipp"
        element={wrapProtected(<VirginiaNippScenario />)}
      />
      <Route
        path="/members/scenario-maternity-verification"
        element={wrapProtected(<MaternityVerificationScenario />)}
      />
      <Route
        path="/members/scenario-sibship-estate"
        element={wrapProtected(<SibshipEstateScenario />)}
      />
      <Route
        path="/members/scenario-grandparentage"
        element={wrapProtected(
          <ScenarioTemplatePage
            scenario={{
              badge: "Lesson Extra • Duo-Grandparentage",
              hookTitle: "Sgt. Alvarez: Deployed Parent Duo-Grandparentage",
              title: "Grandparentage DNA Testing (Single & Duo)",
              shortSubtitle: "Both paternal grandparents + newborn + biological mother",
              resultBanner: {
                severity: "success",
                headline: "Laboratory Result: GRANDPARENTAGE CONFIRMED (99.98% Probability)",
                detail:
                  "Testing both paternal grandparents alongside the newborn and mother reconstructed 100% of Sgt. Alvarez's autosomal alleles for TRICARE enrollment.",
              },
              background:
                "With Sgt. Alvarez unreachable on a classified submarine deployment, his newborn needed immediate TRICARE dependent enrollment. Both of his parents completed a Duo-Grandparentage test alongside the baby and mother.",
              calmFearTakeaway:
                "Testing both biological grandparents together is the gold standard when a parent is deployed or unavailable.",
            }}
          />
        )}
      />
      <Route
        path="/members/scenario-avuncular"
        element={wrapProtected(
          <ScenarioTemplatePage
            scenario={{
              badge: "Lesson Extra • Avuncular DNA",
              hookTitle: "Overseas Aunt Steps In for Lucas",
              title: "Avuncular (Aunt / Uncle) DNA Testing",
              shortSubtitle: "Sibling-of-parent kinship verification with known mother",
              resultBanner: {
                severity: "success",
                headline: "Laboratory Result: AVUNCULAR RELATIONSHIP SUPPORTED (99.4%)",
                detail:
                  "Including Rachel's (the known mother's) DNA and verified full-sibling records confirmed Lucas's biological relationship to his paternal aunt.",
              },
              background:
                "When both of Lucas's paternal grandparents had passed away and his father was unavailable, his father's full sister visited an AABB-approved overseas clinic while Lucas and his mother Rachel swabbed in the U.S.",
              calmFearTakeaway:
                "Documenting full vs. half-sibling status and including the known mother turns an otherwise weak avuncular test into strong legal evidence.",
            }}
          />
        )}
      />
      <Route
        path="/members/scenario-twin-zygosity"
        element={wrapProtected(
          <ScenarioTemplatePage
            scenario={{
              badge: "Lesson Extra • Twin Zygosity",
              hookTitle: "Leo & Noah: Identical vs. Fraternal Transplant Check",
              title: "Twin Zygosity DNA Testing",
              shortSubtitle: "Separate gloves, wristbands & tamper-evident envelopes",
              resultBanner: {
                severity: "success",
                headline: "Laboratory Result: MONOZYGOTIC (IDENTICAL) TWINS — 100% Match",
                detail:
                  "Separate witnessed collections confirmed Leo and Noah share 100% of their autosomal DNA for pediatric bone-marrow evaluation.",
              },
              background:
                "Before a pediatric bone-marrow donor evaluation for 6-year-old twins Leo and Noah, the hospital required Chain-of-Custody Twin Zygosity confirmation.",
              calmFearTakeaway:
                "Changing gloves and separating Twin A and Twin B samples prevents cross-contamination from faking an identical twin result.",
            }}
          />
        )}
      />
      <Route
        path="/members/scenario-lineage-ystr"
        element={wrapProtected(
          <ScenarioTemplatePage
            scenario={{
              badge: "Lesson Extra • Lineage (Y-STR & mtDNA)",
              hookTitle: "Thomas & Grant: Multi-Generation Paternal Line Check",
              title: "Lineage & Ancestry DNA Tests (Y-STR & mtDNA)",
              shortSubtitle: "Direct paternal Y-STR & maternal mtDNA tracing",
              resultBanner: {
                severity: "info",
                headline: "Laboratory Result: DIRECT PATERNAL LINEAGE MATCH (Y-STR Identical)",
                detail:
                  "Thomas and Grant share the exact Y-STR haplotype inherited from their common paternal grandfather.",
              },
              background:
                "During a family trust dispute, two male cousins separated by 80 years of family rumors used Y-STR testing to confirm they descend from the same paternal grandfather.",
              calmFearTakeaway:
                "Y-STR proves shared paternal-line ancestry among males, while autosomal testing is paired whenever individual paternity must be established.",
            }}
          />
        )}
      />
      {COURSE_SCENARIOS.map((scenario) => (
        <Route
          key={scenario.id}
          path={scenario.route}
          element={wrapProtected(<ScenarioTemplatePage scenario={scenario} />)}
        />
      ))}
    </>
  );
}
