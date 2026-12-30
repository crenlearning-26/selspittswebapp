import React from "react";
import PropTypes from "prop-types";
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
  Gavel as GavelIcon,
  InfoOutlined as InfoOutlinedIcon,
  Science as ScienceIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";

export default function ScenarioTemplatePage({ scenario }) {
  const navigate = useNavigate();
  const participants = scenario.participants || [
    {
      role: "Primary Donor / Participant A",
      sample: "Witnessed Specimen (COC-Controlled)",
      verification: "Government photo ID, donor photo, tamper-evident seal",
    },
    {
      role: "Secondary Donor / Reference",
      sample: "Matched Specimen or Documented Record",
      verification: "Signed COC form, lab accession tracking",
    },
  ];

  return (
    <Box sx={{ bgcolor: "#F4F6F9", flexGrow: 1, pb: 8 }}>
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
            Back to Members Portal
          </Button>
          <Chip
            icon={<BiotechIcon sx={{ color: "#FFFFFF !important" }} fontSize="small" />}
            label={scenario.badge}
            size="small"
            sx={{ bgcolor: "rgba(255,255,255,0.18)", color: "#FFFFFF", fontWeight: 700, mb: 1.5 }}
          />
          <Typography variant="h3" fontWeight={700} gutterBottom>
            {scenario.hookTitle}
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)", maxWidth: 780 }}>
            {scenario.title} — {scenario.shortSubtitle}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Stack spacing={4}>
          <Alert severity="info" icon={<InfoOutlinedIcon />}>
            <Typography variant="body2">
              <strong>Disclaimer:</strong> Sels-Pitts, LLC is not an accredited institution or
              accrediting organization. While these lessons are compiled from verifiable sources,
              all instructional materials and quizzes are intended exclusively for informational,
              personal enrichment, and exam-preparation purposes, and do not confer formal academic
              credit or professional certification.
            </Typography>
          </Alert>

          <Alert severity={scenario.resultBanner.severity} sx={{ p: 2.5, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={800}>
              {scenario.resultBanner.headline}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.75 }}>
              {scenario.resultBanner.detail}
            </Typography>
          </Alert>

          <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <GavelIcon color="primary" />
              <Typography variant="h5" fontWeight={700} color="primary.main">
                Scandalous Case Background
              </Typography>
            </Stack>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.75 }}>
              {scenario.background}
            </Typography>
          </Paper>

          <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, borderRadius: 2 }}>
            <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
              Chain-of-Custody Participants
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Participant</TableCell>
                    <TableCell>Sample / Record</TableCell>
                    <TableCell>Verification</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {participants.map((p) => (
                    <TableRow key={p.role}>
                      <TableCell>
                        <strong>{p.role}</strong>
                      </TableCell>
                      <TableCell>{p.sample}</TableCell>
                      <TableCell>{p.verification}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card
                elevation={2}
                sx={{ height: "100%", borderTop: "4px solid", borderColor: "primary.main" }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <ScienceIcon color="primary" />
                    <Typography variant="h6" fontWeight={700} color="primary.main">
                      Why Clients Panic (And What Actually Happens)
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    Rumors, internet myths, and high-stakes relationships make people assume a
                    single mistake ruins everything. Witnessed collection, documented cutoffs, and
                    lab confirmation are built specifically to catch errors before final reporting.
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
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <VerifiedUserIcon color="secondary" />
                    <Typography variant="h6" fontWeight={700} color="secondary.main">
                      Fear-Calming Takeaway
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {scenario.calmFearTakeaway}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box>
            <Button
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/members")}
            >
              Return to Members Portal
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

ScenarioTemplatePage.propTypes = {
  scenario: PropTypes.shape({
    badge: PropTypes.string.isRequired,
    hookTitle: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    shortSubtitle: PropTypes.string.isRequired,
    background: PropTypes.string.isRequired,
    calmFearTakeaway: PropTypes.string.isRequired,
    resultBanner: PropTypes.shape({
      severity: PropTypes.string.isRequired,
      headline: PropTypes.string.isRequired,
      detail: PropTypes.string.isRequired,
    }).isRequired,
    participants: PropTypes.arrayOf(PropTypes.object),
  }).isRequired,
};
