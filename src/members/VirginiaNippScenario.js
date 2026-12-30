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
  CancelOutlined as CancelOutlinedIcon,
  Gavel as GavelIcon,
  InfoOutlined as InfoOutlinedIcon,
  Science as ScienceIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";

const PARTICIPANTS = [
  {
    role: "Virginia (Biological Mother)",
    sample: "20 mL Maternal Blood Draw (Streck cell-free DNA tubes) at 9 weeks gestation",
    verification: "Government photo ID, COC signature, tamper-evident tube seals",
  },
  {
    role: "Ex-Boyfriend (Alleged Father)",
    sample: "Witnessed Buccal (Cheek) Swab",
    verification: "Government photo ID, donor photograph, tamper-evident envelope seal",
  },
];

export default function VirginiaNippScenario() {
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
              label="Lesson Extra • Scenario 2 (NIPP Exclusion)"
              size="small"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.18)",
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            />
          </Stack>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Scenario 2: Virginia&apos;s NIPP Paternity Exclusion
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)", maxWidth: 780 }}>
            Non-Invasive Prenatal Paternity (NIPP) Testing Returning a Negative Result (0.00%
            Probability — Excluded)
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

          {/* Negative Result Banner */}
          <Alert
            severity="error"
            icon={<CancelOutlinedIcon />}
            sx={{
              p: 2.5,
              border: "2px solid",
              borderColor: "error.main",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" fontWeight={800}>
              Laboratory Result: NEGATIVE — EXCLUDED (0.00% Probability of Paternity)
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.75, lineHeight: 1.65 }}>
              Based on single-nucleotide polymorphism (SNP) analysis of cell-free fetal DNA (cffDNA)
              isolated from Virginia&apos;s maternal blood sample and compared against the alleged
              father&apos;s buccal swab, the tested man is <strong>excluded</strong> as the
              biological father of Virginia&apos;s unborn child.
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
              Virginia is 9 weeks pregnant with her fourth child, and her ex-boyfriend has denied
              paternity. Rather than waiting until after delivery or risking the pregnancy with an
              invasive procedure (such as amniocentesis or CVS), both parties undergo a Non-Invasive
              Prenatal Paternity (NIPP) test under strict Chain of Custody. Because the ex-boyfriend
              is available to provide a direct buccal swab, the laboratory can perform standard NIPP
              immediately without needing post-birth grandparentage or kinship follow-up.
            </Typography>
            <Typography variant="body1" color="text.primary" sx={{ mt: 2, fontWeight: 600 }}>
              Result: In this case Virginia was informed the ex-boyfriend is not the father of this
              unborn child.
            </Typography>
          </Paper>

          {/* Samples & Chain of Custody Table */}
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
              Participants &amp; Chain-of-Custody Samples
            </Typography>
            <TableContainer component={Paper} variant="outlined" sx={{ mt: 2 }}>
              <Table sx={{ minWidth: 600 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Participant</TableCell>
                    <TableCell>Sample Collected</TableCell>
                    <TableCell>Chain-of-Custody Verification</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {PARTICIPANTS.map((p) => (
                    <TableRow key={p.role}>
                      <TableCell>
                        <Typography variant="body2" fontWeight={700}>
                          {p.role}
                        </Typography>
                      </TableCell>
                      <TableCell>{p.sample}</TableCell>
                      <TableCell>{p.verification}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          {/* How the Negative Result is Determined */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card
                elevation={2}
                sx={{ height: "100%", borderTop: "4px solid", borderColor: "primary.main" }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
                    <ScienceIcon color="primary" />
                    <Typography variant="h6" fontWeight={700} color="primary.main">
                      How the Lab Proves Exclusion (Negative)
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Stack spacing={1.5}>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      <strong>1. Isolating Fetal DNA:</strong> At 9 weeks gestation, Virginia&apos;s
                      plasma contains cell-free fetal DNA (cffDNA) above the ~4% minimum fetal
                      fraction threshold.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      <strong>2. Subtracting Maternal Alleles:</strong> By comparing Virginia&apos;s
                      maternal white-blood-cell DNA against the plasma cffDNA, the lab isolates the
                      fetus&apos;s obligate paternal SNP markers.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      <strong>3. Ex-Boyfriend Comparison:</strong> Across thousands of tested SNP
                      loci, the ex-boyfriend&apos;s DNA fails to match the fetus&apos;s obligate
                      paternal alleles—resulting in a definitive <strong>0.00% exclusion</strong>.
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card
                elevation={2}
                sx={{ height: "100%", borderTop: "4px solid", borderColor: "secondary.main" }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
                    <VerifiedUserIcon color="secondary" />
                    <Typography variant="h6" fontWeight={700} color="secondary.main">
                      Chain of Custody &amp; What If He Were Absent
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Stack spacing={1.5}>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      <strong>Preventing Fraud:</strong> Witnessed venipuncture, gentle inversion of
                      ambient Streck tubes (never frozen or shaken), photo ID checks, and
                      tamper-evident seals prevent sample swapping or false claims of tampering.
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      <strong>If the Alleged Father Refused or Was Absent:</strong> Standard NIPP
                      requires the alleged father&apos;s direct sample. If no direct sample or
                      verified stored specimen is available, legal paternity must wait until after
                      birth using Grandparentage, Avuncular, or Sibship testing with his biological
                      relatives.
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box>
            <Button
              variant="contained"
              color="primary"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/members")}
            >
              Return to Pro LMS Courses
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
