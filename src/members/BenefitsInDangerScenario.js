import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Biotech as BiotechIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  Gavel as GavelIcon,
  Group as GroupIcon,
  InfoOutlined as InfoOutlinedIcon,
  Science as ScienceIcon,
} from "@mui/icons-material";

const CHILDREN_ROWS = [
  {
    child: "Devon (son)",
    mother: "Tiffany",
    status: "Confirmed (prior court-ordered DNA test & birth certificate)",
    confirmed: true,
    goal: "Acts as a known paternal reference point for half-sibling and Y-STR testing",
  },
  {
    child: "Maya (daughter)",
    mother: "Jill",
    status: "Unconfirmed",
    confirmed: false,
    goal: "Establish paternity for survivor benefits",
  },
  {
    child: "Caleb (son)",
    mother: "Karla",
    status: "Unconfirmed",
    confirmed: false,
    goal: "Establish paternity for survivor benefits",
  },
  {
    child: "Chloe (daughter)",
    mother: "Karla",
    status: "Unconfirmed",
    confirmed: false,
    goal: "Establish paternity for survivor benefits",
  },
];

const TEST_BREAKDOWNS = [
  {
    number: "1. Grandparentage Test (Strongest Evidence)",
    who: "Marlin’s two living parents + Maya (with Jill), Caleb and Chloe (with Karla).",
    how: "Marlin inherited 50% of his DNA from his mother and 50% from his father. Together, Marlin's parents carry 100% of the genetic markers Marlin could possibly have passed down to his children. By testing both paternal grandparents alongside each child and mother, the laboratory can reconstruct Marlin's genetic profile with high statistical confidence.",
    proves:
      "It directly confirms whether Maya, Caleb, and Chloe are biological grandchildren of Marlin's parents. With both grandparents participating, this test typically provides the highest probability of relationship of any indirect test—making it the primary evidence used for survivor benefits.",
    extraLabel: "Role of the 4 living great-grandparents",
    extraText:
      "They would typically only be tested if one or both of Marlin's parents were unavailable, deceased, or if an ambiguous result needed deeper lineage confirmation.",
  },
  {
    number: "2. Sibship Test (Half-Sibling Confirmation)",
    who: "Devon (confirmed son, with Tiffany) vs. Maya (with Jill), Caleb (with Karla), and Chloe (with Karla).",
    how: "Full siblings share roughly 50% of their DNA, while half-siblings share roughly 25%. Because Devon is already legally confirmed as Marlin's son (and has a different mother than Maya, Caleb, and Chloe), testing them against Devon measures whether they share a common biological father.",
    proves:
      "It confirms a paternal half-sibling relationship between Devon and each unconfirmed child. (Caleb and Chloe can also be tested against each other as full siblings, though that alone only proves they share a father—not that the father is Marlin—unless paired with Devon or Marlin's parents.)",
  },
  {
    number: "3. Avuncular Test (Aunt/Uncle Testing)",
    who: "Marlin’s brother (next county) and/or Marlin’s sister (Germany) + Maya, Caleb, and Chloe (with their mothers).",
    how: "An aunt or uncle shares an average of 25% of their DNA with a biological niece or nephew. The lab compares the unconfirmed children's paternal markers against the brother's or sister's DNA.",
    proves:
      "It provides supporting evidence that the children belong to Marlin’s biological family line. Because 25% DNA sharing overlaps statistically with other relationships (like half-siblings or grandparents), avuncular testing is usually weaker than testing both parents together.",
    extraLabel: "Practical note on Marlin's sister",
    extraText:
      "Because both of Marlin's parents are alive and his brother is nearby, the sister in Germany generally would not need to be tested unless the family needs extra backup—saving the time and expense of international military-base chain-of-custody shipping.",
  },
  {
    number: "4. Y-STR Test (Paternal Male-Line Confirmation)",
    who: "Males only—Caleb (unconfirmed son) compared against Devon (confirmed son), Marlin’s brother, Marlin’s father, and (if needed) Marlin’s paternal grandfather.",
    how: "The Y chromosome is passed almost unchanged from father to son, generation after generation. Y-STR testing compares short tandem repeat markers strictly along the Y chromosome.",
    proves:
      "A match confirms that Caleb shares the exact same direct paternal lineage as Devon, Marlin's brother, and Marlin's father.",
    extraLabel: "Key limitation",
    extraText:
      "Y-STR cannot confirm relationship for Maya or Chloe, because biological females do not carry a Y chromosome. It also cannot distinguish between Marlin and his brother (since both share their father's Y chromosome)—meaning it works best as a supporting test alongside Grandparentage and Sibship testing to rule out an unrelated father.",
  },
];

export default function BenefitsInDangerScenario() {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: "#F4F6F9", flexGrow: 1, pb: 8 }}>
      {/* Hero Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0F3D5E 0%, #16537E 60%, #00695C 100%)",
          color: "#FFFFFF",
          py: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="lg">
          <Button
            variant="text"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/members")}
            sx={{ color: "#FFFFFF", mb: 2, pl: 0 }}
          >
            Back to Pro LMS Courses
          </Button>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
            <Chip
              icon={<BiotechIcon sx={{ color: "#FFFFFF !important" }} fontSize="small" />}
              label="Lesson Extra • DNA Testing Case Study"
              size="small"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.18)",
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            />
          </Stack>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Scenario: Benefits in Danger
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)", maxWidth: 780 }}>
            Indirect Chain-of-Custody Kinship Testing for Federal &amp; Maritime Survivor Benefits
            When No Direct Sample Exists
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Stack spacing={4}>
          {/* Disclaimer */}
          <Alert severity="info" icon={<InfoOutlinedIcon />}>
            <Typography variant="body2">
              <strong>Disclaimer:</strong> Sels-Pitts, LLC is not an accredited institution or
              accrediting organization. While these lessons are compiled from verifiable sources,
              all instructional materials and quizzes are intended exclusively for informational,
              personal enrichment, and exam-preparation purposes, and do not confer formal academic
              credit or professional certification.
            </Typography>
          </Alert>

          {/* Case Background */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <GavelIcon color="primary" />
              <Typography variant="h5" fontWeight={700} color="primary.main">
                Case Background
              </Typography>
            </Stack>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.75 }}>
              Marlin worked as a roughneck on an offshore oil rig in the Gulf of Mexico. After a
              catastrophic blowout, he was lost at sea and his body was never recovered. To file for
              federal and maritime survivor benefits (such as Social Security survivor benefits and
              employer death benefits), legal proof of paternity is required. Because no direct
              biological sample from Marlin exists—and no blood card or tissue specimen was
              preserved—the court and benefits administrators require indirect kinship DNA testing
              conducted under strict chain-of-custody protocols.
            </Typography>
          </Paper>

          {/* The Children Requiring Verification */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
              The Children Requiring Verification (4 Total)
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
              Marlin fathered four children across three relationships, leaving one legally
              established and three unconfirmed:
            </Typography>

            <TableContainer component={Paper} variant="outlined">
              <Table sx={{ minWidth: 650 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Child</TableCell>
                    <TableCell>Mother</TableCell>
                    <TableCell>Paternity Status</TableCell>
                    <TableCell>Goal of Testing</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {CHILDREN_ROWS.map((row) => (
                    <TableRow key={row.child}>
                      <TableCell>
                        <Typography variant="body2" fontWeight={700}>
                          {row.child}
                        </Typography>
                      </TableCell>
                      <TableCell>{row.mother}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          size="small"
                          color={row.confirmed ? "secondary" : "warning"}
                          variant={row.confirmed ? "filled" : "outlined"}
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {row.goal}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* Available Living Relatives */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <GroupIcon color="secondary" />
              <Typography variant="h5" fontWeight={700} color="primary.main">
                Available Living Relatives
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              {[
                {
                  title: "Marlin’s Parents (Paternal Grandparents)",
                  detail: "Both living locally and willing to cooperate.",
                },
                {
                  title: "Marlin’s Four Grandparents (Great-Grandparents)",
                  detail:
                    "All living (useful only as a last resort if parents become unavailable).",
                },
                {
                  title: "Marlin’s Brother (Uncle)",
                  detail:
                    "Lives in the next county (~100 miles away) and is willing to travel or visit a local collection site.",
                },
                {
                  title: "Marlin’s Sister (Aunt)",
                  detail: "Active-duty U.S. military stationed in Germany.",
                },
              ].map((rel) => (
                <Grid item xs={12} sm={6} key={rel.title}>
                  <Card variant="outlined" sx={{ height: "100%" }}>
                    <CardContent>
                      <Typography variant="subtitle2" fontWeight={700} color="primary.main">
                        {rel.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                        {rel.detail}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* How Each DNA Test Confirms the Relationships */}
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <ScienceIcon color="primary" />
              <Typography variant="h5" fontWeight={700} color="primary.main">
                How Each DNA Test Confirms the Relationships
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Because no single indirect test matches the 99.9%+ certainty of a direct father-child
              test on its own, the lab pairs the children with the mothers and multiple paternal
              relatives to build overwhelming statistical proof.
            </Typography>
            <Alert severity="info" sx={{ mb: 3 }}>
              <Typography variant="body2">
                <strong>Note:</strong> In every test below, testing Tiffany, Jill, and Karla
                alongside their own children is critical. Subtracting the mother’s known genetic
                markers lets the lab isolate the child&apos;s obligate paternal alleles—the exact
                half of the child&apos;s DNA that had to come from their biological father.
              </Typography>
            </Alert>

            <Grid container spacing={3}>
              {TEST_BREAKDOWNS.map((item) => (
                <Grid item xs={12} md={6} key={item.number}>
                  <Card
                    elevation={2}
                    sx={{
                      height: "100%",
                      borderTop: "4px solid",
                      borderColor: "primary.main",
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h6" fontWeight={700} color="primary.main" gutterBottom>
                        {item.number}
                      </Typography>
                      <Divider sx={{ my: 1.5 }} />
                      <Stack spacing={1.5}>
                        <Typography variant="body2" color="text.secondary">
                          <strong style={{ color: "#1A2027" }}>Who is tested:</strong> {item.who}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          <strong style={{ color: "#1A2027" }}>How it works:</strong> {item.how}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          <strong style={{ color: "#1A2027" }}>What it proves:</strong>{" "}
                          {item.proves}
                        </Typography>
                        {item.extraLabel && (
                          <Alert severity="warning" sx={{ py: 0.75 }}>
                            <Typography variant="body2">
                              <strong>{item.extraLabel}:</strong> {item.extraText}
                            </Typography>
                          </Alert>
                        )}
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Strategic Summary */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 2,
              borderTop: "5px solid",
              borderColor: "secondary.main",
              bgcolor: "#FFFFFF",
            }}
          >
            <Typography variant="h5" fontWeight={700} color="secondary.main" gutterBottom>
              Strategic Summary: The Ideal Testing Plan
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              If this family wanted the strongest legal case without unnecessary costs, the lab
              would typically recommend:
            </Typography>
            <Stack spacing={1.5}>
              {[
                "Grandparentage Test using both of Marlin's parents + all three unconfirmed children + Jill and Karla (backbone of the legal claim).",
                "Half-Sibship Test adding Devon + Tiffany to further lock in the connection between the three unconfirmed children and the already-verified son.",
                "Y-STR Test on Caleb, Devon, and Marlin’s father (or brother) for absolute male-line confirmation.",
                "Skip the sister in Germany and the four great-grandparents unless one of the primary results comes back inconclusive or a court requests extra corroboration.",
              ].map((point) => (
                <Stack key={point} direction="row" spacing={1.25} alignItems="flex-start">
                  <CheckCircleOutlineIcon color="secondary" fontSize="small" sx={{ mt: 0.25 }} />
                  <Typography variant="body2">{point}</Typography>
                </Stack>
              ))}
            </Stack>

            <Divider sx={{ my: 3 }} />
            <Button
              variant="contained"
              color="primary"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/members")}
            >
              Return to Pro LMS Courses
            </Button>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
