import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  CheckCircle as CheckCircleIcon,
  Description as DescriptionIcon,
  FolderShared as FolderSharedIcon,
  Logout as LogoutIcon,
  MenuBook as MenuBookIcon,
  Person as PersonIcon,
  PlayArrow as PlayArrowIcon,
  School as SchoolIcon,
  Search as SearchIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";

const INITIAL_COURSES = [
  {
    id: "dot-49-cfr",
    title: "49 CFR Part 40 DOT Urine Specimen Collection",
    category: "DOT Compliance",
    duration: "2h 15m",
    progress: 65,
    description:
      "Step-by-step federal collection procedures, CCF documentation, shy bladder protocols, and error correction training.",
  },
  {
    id: "forensic-dna",
    title: "Forensic & Legal DNA Chain of Custody",
    category: "DNA Testing",
    duration: "1h 45m",
    progress: 100,
    description:
      "AABB-aligned buccal swab collection, donor identity verification, tamper-evident sealing, and court admissibility.",
  },
  {
    id: "der-consortium",
    title: "DER Compliance & Random Consortium Management",
    category: "Employer / DER",
    duration: "1h 30m",
    progress: 30,
    description:
      "Managing random testing pools, post-accident testing windows, reasonable suspicion documentation, and SAP referrals.",
  },
  {
    id: "bat-refresher",
    title: "Breath Alcohol Technician (BAT) Refresher",
    category: "Alcohol Testing",
    duration: "1h 10m",
    progress: 0,
    description:
      "Evidential Breath Testing (EBT) calibration checks, 15-minute waiting periods, and confirmation test procedures.",
  },
];

const SOP_RESOURCES = [
  {
    id: "sop-ccf",
    title: "Federal CCF Chain-of-Custody Audit Checklist",
    type: "Audit Kit",
    description: "5-step verification checklist to eliminate fatal and correctable flaws.",
  },
  {
    id: "sop-dna",
    title: "Legal DNA Witnessed Collection SOP Template",
    type: "SOP Template",
    description: "Standard operating procedure for photo ID, thumbprint, and swab sealing.",
  },
  {
    id: "sop-post-accident",
    title: "DOT Post-Accident Decision & Time-Window Matrix",
    type: "Quick Reference",
    description: "8-hour alcohol and 32-hour drug testing thresholds for FMCSA, FTA, and FAA.",
  },
  {
    id: "sop-donor-prep",
    title: "Donor Preparation & Photo ID Verification Guide",
    type: "Member Guide",
    description: "Printable intake handout for collection sites and walk-in clinics.",
  },
];

export default function MembersPortal({ user, onSignOut }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [courses, setCourses] = useState(INITIAL_COURSES);

  const displayName = user?.displayName || user?.email || "Member";

  const handleAdvanceCourse = (courseId) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        const nextProgress = course.progress >= 100 ? 100 : Math.min(100, course.progress + 25);
        return { ...course, progress: nextProgress };
      })
    );
  };

  const completedCount = courses.filter((c) => c.progress === 100).length;

  return (
    <Box sx={{ bgcolor: "#F4F6F9", flexGrow: 1, pb: 8 }}>
      {/* Members Hero Banner */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0F3D5E 0%, #16537E 60%, #00695C 100%)",
          color: "#FFFFFF",
          py: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={3} alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                <Avatar
                  src={user?.photoURL || undefined}
                  alt={displayName}
                  sx={{
                    width: 56,
                    height: 56,
                    bgcolor: "rgba(255,255,255,0.2)",
                    border: "2px solid rgba(255,255,255,0.6)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                  }}
                >
                  {displayName[0].toUpperCase()}
                </Avatar>
                <Box>
                  <Chip
                    icon={
                      <VerifiedUserIcon sx={{ color: "#FFFFFF !important" }} fontSize="small" />
                    }
                    label="Authenticated Member Portal"
                    size="small"
                    sx={{
                      mb: 0.75,
                      bgcolor: "rgba(255, 255, 255, 0.18)",
                      color: "#FFFFFF",
                      fontWeight: 600,
                    }}
                  />
                  <Typography variant="h4" fontWeight={700}>
                    Welcome, {displayName}
                  </Typography>
                </Box>
              </Stack>
              <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.88)", maxWidth: 680 }}>
                Access your Sels Pitts, LLC Pro LMS training modules, chain-of-custody SOP kits, and
                member compliance tools in one place.
              </Typography>
            </Grid>

            <Grid item xs={12} md={4} sx={{ textAlign: { xs: "left", md: "right" } }}>
              <Stack
                direction={{ xs: "row", md: "column" }}
                spacing={1.25}
                alignItems={{ xs: "center", md: "flex-end" }}
              >
                <Button
                  variant="contained"
                  startIcon={<SearchIcon />}
                  onClick={() => navigate("/directory")}
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "primary.main",
                    "&:hover": { bgcolor: "#F0F4F8" },
                  }}
                >
                  Open Testing Directory
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<LogoutIcon />}
                  onClick={onSignOut}
                  sx={{
                    borderColor: "rgba(255,255,255,0.7)",
                    color: "#FFFFFF",
                    "&:hover": { borderColor: "#FFFFFF", bgcolor: "rgba(255,255,255,0.1)" },
                  }}
                >
                  Sign Out
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Internal SPA Tabs */}
      <Paper square elevation={1} sx={{ borderBottom: "1px solid", borderColor: "divider" }}>
        <Container maxWidth="lg">
          <Tabs
            value={activeTab}
            onChange={(_, newValue) => setActiveTab(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab
              icon={<FolderSharedIcon fontSize="small" />}
              iconPosition="start"
              label="Dashboard"
            />
            <Tab
              icon={<SchoolIcon fontSize="small" />}
              iconPosition="start"
              label="Pro LMS Courses"
            />
            <Tab
              icon={<DescriptionIcon fontSize="small" />}
              iconPosition="start"
              label="SOPs & Audit Kits"
            />
            <Tab icon={<PersonIcon fontSize="small" />} iconPosition="start" label="My Account" />
          </Tabs>
        </Container>
      </Paper>

      {/* Tab Panels */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* TAB 0: DASHBOARD */}
        {activeTab === 0 && (
          <Stack spacing={4}>
            <Grid container spacing={3}>
              {[
                {
                  label: "Enrolled Courses",
                  value: courses.length,
                  icon: <SchoolIcon color="primary" />,
                },
                {
                  label: "Completed Modules",
                  value: completedCount,
                  icon: <CheckCircleIcon color="secondary" />,
                },
                {
                  label: "SOP & Audit Kits",
                  value: SOP_RESOURCES.length,
                  icon: <AssignmentTurnedInIcon color="primary" />,
                },
                {
                  label: "Membership Status",
                  value: "Active",
                  icon: <VerifiedUserIcon color="secondary" />,
                },
              ].map((stat) => (
                <Grid item xs={12} sm={6} md={3} key={stat.label}>
                  <Paper
                    elevation={1}
                    sx={{ p: 2.5, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                          {stat.label}
                        </Typography>
                        <Typography variant="h4" fontWeight={800} color="primary.main">
                          {stat.value}
                        </Typography>
                      </Box>
                      {stat.icon}
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            <Paper
              elevation={1}
              sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
            >
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Continue Learning
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                Pick up where you left off in your Pro LMS compliance modules or jump into the SOP
                library.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<PlayArrowIcon />}
                  onClick={() => setActiveTab(1)}
                >
                  Open Pro LMS Courses
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  startIcon={<MenuBookIcon />}
                  onClick={() => setActiveTab(2)}
                >
                  View SOPs &amp; Audit Kits
                </Button>
              </Stack>
            </Paper>
          </Stack>
        )}

        {/* TAB 1: PRO LMS COURSES */}
        {activeTab === 1 && (
          <Grid container spacing={3}>
            {courses.map((course) => (
              <Grid item xs={12} md={6} key={course.id}>
                <Card
                  elevation={2}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderTop: "4px solid",
                    borderColor: course.progress === 100 ? "secondary.main" : "primary.main",
                  }}
                >
                  <CardContent sx={{ p: 3, flexGrow: 1 }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 1.5 }}
                    >
                      <Chip
                        label={course.category}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        {course.duration}
                      </Typography>
                    </Stack>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {course.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                      {course.description}
                    </Typography>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption" fontWeight={600}>
                          Progress
                        </Typography>
                        <Typography variant="caption" fontWeight={700} color="primary.main">
                          {course.progress}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={course.progress}
                        color={course.progress === 100 ? "secondary" : "primary"}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>
                  </CardContent>
                  <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
                    <Button
                      fullWidth
                      variant={course.progress === 100 ? "outlined" : "contained"}
                      color={course.progress === 100 ? "secondary" : "primary"}
                      startIcon={course.progress === 100 ? <CheckCircleIcon /> : <PlayArrowIcon />}
                      onClick={() => handleAdvanceCourse(course.id)}
                    >
                      {course.progress === 100
                        ? "Completed"
                        : course.progress === 0
                        ? "Start Module"
                        : "Resume Module (+25%)"}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* TAB 2: SOPS & AUDIT KITS */}
        {activeTab === 2 && (
          <Grid container spacing={3}>
            {SOP_RESOURCES.map((item) => (
              <Grid item xs={12} md={6} key={item.id}>
                <Card
                  elevation={1}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <CardContent sx={{ p: 3, flexGrow: 1 }}>
                    <Chip
                      label={item.type}
                      size="small"
                      color="secondary"
                      sx={{ mb: 1.5, fontWeight: 600 }}
                    />
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.description}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
                    <Button
                      variant="outlined"
                      color="primary"
                      component="a"
                      href="/free-individual-guides.pdf"
                      download="Sels-Pitts-Member-Resource.pdf"
                    >
                      Download PDF Resource
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* TAB 3: MY ACCOUNT */}
        {activeTab === 3 && (
          <Paper
            elevation={1}
            sx={{
              p: { xs: 3, md: 4 },
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Member Account Details
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1.5}>
              <Typography variant="body2">
                <strong>Display Name:</strong> {user?.displayName || "Not set"}
              </Typography>
              <Typography variant="body2">
                <strong>Email:</strong> {user?.email || "Not available"}
              </Typography>
              <Typography variant="body2">
                <strong>Member ID (UID):</strong> <code>{user?.uid}</code>
              </Typography>
              <Typography variant="body2">
                <strong>Sign-In Provider:</strong>{" "}
                {user?.providerData?.[0]?.providerId || "password"}
              </Typography>
            </Stack>
            <Divider sx={{ my: 3 }} />
            <Button
              variant="outlined"
              color="primary"
              startIcon={<LogoutIcon />}
              onClick={onSignOut}
            >
              Sign Out
            </Button>
          </Paper>
        )}
      </Container>
    </Box>
  );
}

MembersPortal.propTypes = {
  user: PropTypes.shape({
    uid: PropTypes.string,
    email: PropTypes.string,
    displayName: PropTypes.string,
    photoURL: PropTypes.string,
    providerData: PropTypes.arrayOf(
      PropTypes.shape({
        providerId: PropTypes.string,
      })
    ),
  }).isRequired,
  onSignOut: PropTypes.func.isRequired,
};
