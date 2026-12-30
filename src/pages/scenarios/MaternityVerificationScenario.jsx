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
  InfoOutlined as InfoOutlinedIcon,
  Science as ScienceIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";

const PARTICIPANTS = [
  {
    role: "Elena (Alleged Mother)",
    sample: "Witnessed Buccal Swab + Prior Bone Marrow Transplant Disclosure",
    verification: "Government photo ID / passport, fresh glove change, tamper-evident seal",
  },
  {
    role: "Sofia (Adult Daughter)",
    sample: "Witnessed Buccal Swab (Immigration Petition Beneficiary)",
    verification: "Passport verification, embassy/AABB clinic witnessing, separate envelope",
  },
  {
    role: "Elena's Biological Sibling (Reference)",
    sample: "Witnessed Buccal Swab (Uncontested Sibling)",
    verification: "Government photo ID, birth records linking to Elena, tamper-evident seal",
  },
];

export default function MaternityVerificationScenario() {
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
              label="Lesson Extra • Maternity DNA Verification"
              size="small"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.18)",
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            />
          </Stack>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Scenario: Maternity DNA Testing &amp; Verification
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)", maxWidth: 780 }}>
            Elena &amp; Sofia Immigration Petition — Resolving Bone Marrow Transplant Chimerism
            Under AABB Chain of Custody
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

          {/* Positive Confirmation Banner */}
          <Alert
            severity="success"
            icon={<CheckCircleOutlineIcon />}
            sx={{
              p: 2.5,
              border: "2px solid",
              borderColor: "secondary.main",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" fontWeight={800}>
              Laboratory Result: CONFIRMED BIOLOGICAL MOTHER (99.99% Combined Maternity Index)
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.75, lineHeight: 1.65 }}>
              Although Elena&apos;s buccal swab initially displayed mixed donor/recipient alleles
              from her prior allogeneic bone marrow transplant, adding her uncontested biological
              sibling reconstructed Elena&apos;s pre-transplant germline alleles and confirmed
              maternity for Sofia&apos;s USCIS immigration petition.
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
              Elena filed an immigration petition for her adult daughter, Sofia. When USCIS
              requested an AABB-accredited Maternity DNA Test, Elena&apos;s initial buccal swab
              showed unexpected partial mismatches against Sofia. Because Elena had disclosed a
              prior allogeneic bone marrow transplant on the Chain of Custody intake form, the
              laboratory recognized donor-cell chimerism and collected a reference sample from
              Elena&apos;s biological sibling to verify Elena&apos;s original pre-transplant DNA.
            </Typography>
          </Paper>

          {/* Participants Table */}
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
                    <TableCell>Sample / Medical Context</TableCell>
                    <TableCell>Chain-of-Custody Controls</TableCell>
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

          {/* Breakdown Cards */}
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
                      Why Bone Marrow Transplants Affect Swabs
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    After an allogeneic bone marrow or stem cell transplant, white blood cells in
                    circulation carry the donor&apos;s DNA—and those cells frequently appear in
                    saliva and buccal swabs. Without medical disclosure, a lab could mistake
                    chimerism for a biological exclusion.
                  </Typography>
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
                      How Chain of Custody &amp; Sibling Testing Resolve It
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    By documenting the transplant upfront, changing gloves between every donor, and
                    testing Elena&apos;s uncontested biological sibling (or non-hematopoietic tissue
                    like hair follicles), the lab reconstructs Elena&apos;s pre-transplant alleles
                    and confirms maternity for USCIS.
                  </Typography>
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
