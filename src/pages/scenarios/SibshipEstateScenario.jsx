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
    role: "Marcus (Claimant)",
    mother: "Prior Relationship",
    status: "Unconfirmed (Claiming Paternal Half-Brother)",
    goal: "Compare paternal alleles against Arthur's confirmed daughters",
  },
  {
    role: "Claire (Confirmed Daughter)",
    mother: "Diane",
    status: "Confirmed (Birth Certificate & Family Records)",
    goal: "Known paternal reference sibling",
  },
  {
    role: "Hannah (Confirmed Daughter)",
    mother: "Diane",
    status: "Confirmed (Birth Certificate & Family Records)",
    goal: "Known paternal reference sibling",
  },
  {
    role: "Diane (Known Mother of Claire & Hannah)",
    mother: "—",
    status: "Confirmed Biological Mother",
    goal: "Subtract maternal alleles to isolate Arthur's obligate paternal DNA",
  },
];

export default function SibshipEstateScenario() {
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
              label="Lesson Extra • Sibship DNA Testing"
              size="small"
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.18)",
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            />
          </Stack>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Scenario: The Unclaimed Estate Heir (Sibship DNA)
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)", maxWidth: 780 }}>
            Using Half-Sibship Testing &amp; Maternal Allele Subtraction to Resolve a Probate
            Inheritance Claim When the Father Is Deceased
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

          {/* Result Banner */}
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
              Laboratory Result: PATERNAL HALF-SIBLINGS SUPPORTED (Likelihood Ratio: 142:1)
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.75, lineHeight: 1.65 }}>
              Without Diane&apos;s maternal sample, the initial half-sibship comparison scored an
              inconclusive 4:1. Adding Diane&apos;s DNA eliminated maternal alleles in Claire and
              Hannah, raising the Combined Sibship Index to 142:1 and confirming Marcus shares
              Arthur as his biological father.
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
              When Arthur passed away without a will, his two confirmed daughters, Claire and Hannah
              (whose mother is Diane), prepared to settle the estate. Unexpectedly, Marcus filed a
              probate claim asserting he is Arthur&apos;s biological son from an earlier
              relationship. Because Arthur was cremated and no stored specimen exists, the probate
              court ordered a Chain-of-Custody Sibship DNA Test comparing Marcus against Claire,
              Hannah, and Diane.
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
              Probate Sibship Testing Group
            </Typography>
            <TableContainer component={Paper} variant="outlined" sx={{ mt: 2 }}>
              <Table sx={{ minWidth: 600 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Participant</TableCell>
                    <TableCell>Mother</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Role in Analysis</TableCell>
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
                      <TableCell>{p.mother}</TableCell>
                      <TableCell>{p.status}</TableCell>
                      <TableCell>{p.goal}</TableCell>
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
                      Why Diane&apos;s Sample Was Critical
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    Half-siblings share only ~25% of their DNA, so testing Marcus against Claire and
                    Hannah alone often yields an inconclusive Likelihood Ratio between 0.1 and 10.
                    Including Diane (the known mother) lets the lab subtract maternal alleles and
                    isolate Arthur&apos;s obligate paternal markers.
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
                      How Chain of Custody Protects Probate
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    Neutral third-party collectors verified government photo IDs, photographed all
                    four adults, documented exact claimed relationships (half-siblings vs. full
                    siblings), and sealed each swab independently so no party could substitute a
                    sample.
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
