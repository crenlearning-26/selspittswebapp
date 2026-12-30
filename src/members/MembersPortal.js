import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Checkbox,
  Chip,
  Container,
  Divider,
  FormControlLabel,
  Grid,
  LinearProgress,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  Biotech as BiotechIcon,
  CheckCircle as CheckCircleIcon,
  Description as DescriptionIcon,
  Download as DownloadIcon,
  ExpandMore as ExpandMoreIcon,
  FolderShared as FolderSharedIcon,
  InfoOutlined as InfoOutlinedIcon,
  LocalShipping as LocalShippingIcon,
  Logout as LogoutIcon,
  MenuBook as MenuBookIcon,
  Person as PersonIcon,
  PersonOutline as PersonOutlineIcon,
  PlayArrow as PlayArrowIcon,
  Print as PrintIcon,
  Quiz as QuizIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  School as SchoolIcon,
  Science as ScienceIcon,
  Search as SearchIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";
import { DNA_LESSONS } from "./data/dnaLessons";
import { DOT_LESSONS } from "./data/dotLessons";
import { DRUG_ALCOHOL_LESSONS } from "./data/drugAlcoholLessons";
import { NON_JOB_LESSONS } from "./data/nonJobLessons";
import { SOP_KITS } from "./data/sopKits";
import { TEN_TEST_SCENARIOS } from "../data/tenTestScenarios";

const CERTIFICATION_TRACKS = [
  {
    id: "dna",
    title: "DNA Testing",
    subtitle: "Legal, Kinship, NIPP, Immigration & Post-Mortem",
    color: "primary",
    icon: <BiotechIcon fontSize="small" />,
    lessons: DNA_LESSONS,
  },
  {
    id: "dot",
    title: "DOT Collection (49 CFR Part 40)",
    subtitle: "Urine, BAT, Saliva ASD, Direct Observation & CCFs",
    color: "secondary",
    icon: <LocalShippingIcon fontSize="small" />,
    lessons: DOT_LESSONS,
  },
  {
    id: "drug-alcohol",
    title: "Drug & Alcohol Testing (Non-DOT)",
    subtitle: "Multi-Panel, POCT, Hair, Nail, EtG, PEth & Clinical",
    color: "info",
    icon: <ScienceIcon fontSize="small" />,
    lessons: DRUG_ALCOHOL_LESSONS,
  },
  {
    id: "non-job",
    title: "Non-Job Related Drug & Alcohol",
    subtitle: "Court, Custody, SCRAM, Soberlink, Athletics & Pain Mgmt",
    color: "primary",
    icon: <PersonOutlineIcon fontSize="small" />,
    lessons: NON_JOB_LESSONS,
  },
];

export default function MembersPortal({ user, onSignOut }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(1);

  // Course & Quiz state
  const [selectedTrackId, setSelectedTrackId] = useState(null);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});
  const [completedLessons, setCompletedLessons] = useState({});

  // SOP Audit Checklist state
  const [checkedAuditItems, setCheckedAuditItems] = useState({});

  const displayName = user?.displayName || user?.email || "Member";

  const activeTrack = CERTIFICATION_TRACKS.find((t) => t.id === selectedTrackId) || null;
  const activeLesson = activeTrack ? activeTrack.lessons[selectedLessonIndex] : null;

  const totalLessons = CERTIFICATION_TRACKS.reduce((sum, t) => sum + t.lessons.length, 0);
  const totalCompleted = Object.keys(completedLessons).filter((k) => completedLessons[k]).length;

  const handleOpenTrack = (trackId) => {
    setSelectedTrackId(trackId);
    setSelectedLessonIndex(0);
    setActiveTab(1);
  };

  const handleSelectAnswer = (lessonId, questionIdx, optionIdx) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [lessonId]: {
        ...(prev[lessonId] || {}),
        [questionIdx]: optionIdx,
      },
    }));
  };

  const handleSubmitQuiz = (lesson) => {
    setQuizSubmitted((prev) => ({ ...prev, [lesson.id]: true }));
    setCompletedLessons((prev) => ({ ...prev, [lesson.id]: true }));
  };

  const handleResetQuiz = (lessonId) => {
    setQuizSubmitted((prev) => ({ ...prev, [lessonId]: false }));
    setQuizAnswers((prev) => ({ ...prev, [lessonId]: {} }));
  };

  const handleToggleAuditItem = (sopId, idx) => {
    const key = `${sopId}-${idx}`;
    setCheckedAuditItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getTrackProgress = (track) => {
    const done = track.lessons.filter((l) => completedLessons[l.id]).length;
    return Math.round((done / track.lessons.length) * 100);
  };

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
                Access your Sels Pitts, LLC Pro LMS lessons, 5-question test-prep quizzes, and
                chain-of-custody SOP &amp; Audit Kits.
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
              icon={<BiotechIcon fontSize="small" />}
              iconPosition="start"
              label="10 Test Scenarios"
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

      <Container maxWidth="lg" sx={{ mt: 3.5 }}>
        {/* Prominent Disclaimer */}
        <Alert
          severity="info"
          icon={<InfoOutlinedIcon />}
          sx={{
            mb: 3.5,
            border: "1px solid",
            borderColor: "info.light",
            borderRadius: 2,
          }}
        >
          <Typography variant="body2">
            <strong>Disclaimer:</strong> Sels-Pitts, LLC is not an accrediting organization. These
            lessons are developed from verifiable sources and the quizzes exist as a means of
            personal development, information and test prep.
          </Typography>
        </Alert>

        {/* TAB 0: DASHBOARD */}
        {activeTab === 0 && (
          <Stack spacing={4}>
            <Grid container spacing={3}>
              {[
                {
                  label: "Certification Tracks",
                  value: CERTIFICATION_TRACKS.length,
                  icon: <SchoolIcon color="primary" />,
                },
                {
                  label: "Total LMS Lessons",
                  value: totalLessons,
                  icon: <MenuBookIcon color="secondary" />,
                },
                {
                  label: "Completed Lessons",
                  value: totalCompleted,
                  icon: <CheckCircleIcon color="secondary" />,
                },
                {
                  label: "SOP & Audit Kits",
                  value: SOP_KITS.length,
                  icon: <AssignmentTurnedInIcon color="primary" />,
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
                Pro LMS Training Tracks (10 Lessons Each)
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                Select a track to read verifiable source articles and complete the 5-question
                test-prep quizzes, or open the interactive SOP &amp; Audit Kits.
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
                  onClick={() => setActiveTab(3)}
                >
                  View SOPs &amp; Audit Kits
                </Button>
              </Stack>
            </Paper>
          </Stack>
        )}

        {/* TAB 1: PRO LMS COURSES */}
        {activeTab === 1 && !activeTrack && (
          <Grid container spacing={3}>
            {CERTIFICATION_TRACKS.map((track) => {
              const pct = getTrackProgress(track);
              const doneCount = track.lessons.filter((l) => completedLessons[l.id]).length;
              return (
                <Grid item xs={12} md={6} key={track.id}>
                  <Card
                    elevation={2}
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderTop: "4px solid",
                      borderColor: `${track.color}.main`,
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
                          icon={track.icon}
                          label={track.title}
                          size="small"
                          color={track.color}
                          variant="outlined"
                          sx={{ fontWeight: 700 }}
                        />
                        <Typography variant="caption" color="text.secondary" fontWeight={700}>
                          {track.lessons.length} Lessons &bull; 50 Quiz Questions
                        </Typography>
                      </Stack>
                      <Typography variant="h6" fontWeight={700} gutterBottom>
                        {track.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                        {track.subtitle}
                      </Typography>
                      <Box>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption" fontWeight={600}>
                            Completed: {doneCount} / {track.lessons.length}
                          </Typography>
                          <Typography variant="caption" fontWeight={700} color="primary.main">
                            {pct}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={pct}
                          color={pct === 100 ? "secondary" : "primary"}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                      </Box>
                    </CardContent>
                    <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        color="primary"
                        startIcon={<PlayArrowIcon />}
                        onClick={() => handleOpenTrack(track.id)}
                      >
                        Open 10 Lessons &amp; Quizzes
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}

        {/* TAB 1 (DRILL-DOWN): LESSON & QUIZ VIEW */}
        {activeTab === 1 && activeTrack && activeLesson && (
          <Box>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1.5}
              sx={{ mb: 2.5 }}
            >
              <Button
                variant="text"
                startIcon={<ArrowBackIcon />}
                onClick={() => setSelectedTrackId(null)}
              >
                All Certification Tracks
              </Button>
              <Chip
                icon={activeTrack.icon}
                label={`${activeTrack.title} — Lesson ${selectedLessonIndex + 1} of ${
                  activeTrack.lessons.length
                }`}
                color={activeTrack.color}
                sx={{ fontWeight: 700 }}
              />
            </Stack>

            <Grid container spacing={3} alignItems="flex-start">
              {/* Left Sidebar: 10 Lessons List */}
              <Grid item xs={12} md={4}>
                <Paper
                  elevation={1}
                  sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2 }}
                >
                  <Box sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}>
                    <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                      {activeTrack.title} Lessons
                    </Typography>
                  </Box>
                  <List dense disablePadding>
                    {activeTrack.lessons.map((lesson, idx) => {
                      const isDone = Boolean(completedLessons[lesson.id]);
                      const isSelected = idx === selectedLessonIndex;
                      return (
                        <ListItemButton
                          key={lesson.id}
                          selected={isSelected}
                          onClick={() => setSelectedLessonIndex(idx)}
                          sx={{
                            borderBottom: "1px solid",
                            borderColor: "divider",
                            "&:last-child": { borderBottom: 0 },
                          }}
                        >
                          <ListItemIcon sx={{ minWidth: 34 }}>
                            {isDone ? (
                              <CheckCircleIcon color="secondary" fontSize="small" />
                            ) : (
                              <RadioButtonUncheckedIcon color="action" fontSize="small" />
                            )}
                          </ListItemIcon>
                          <ListItemText
                            primary={`${idx + 1}. ${lesson.title}`}
                            primaryTypographyProps={{
                              variant: "body2",
                              fontWeight: isSelected ? 700 : 500,
                            }}
                          />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Paper>
              </Grid>

              {/* Right Content: Article + 5-Question Quiz */}
              <Grid item xs={12} md={8}>
                <Stack spacing={3}>
                  {/* Reading Material */}
                  <Paper
                    elevation={2}
                    sx={{
                      p: { xs: 2.5, md: 3.5 },
                      borderRadius: 2,
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Chip
                      label={`Source: ${activeLesson.source}`}
                      size="small"
                      variant="outlined"
                      color="primary"
                      sx={{ mb: 1.5, fontWeight: 600 }}
                    />
                    <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
                      {activeLesson.title}
                    </Typography>
                    <Divider sx={{ my: 2 }} />

                    <Stack spacing={2.25}>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={700} color="primary.main">
                          How to Collect &amp; Avoid Errors
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ lineHeight: 1.65 }}
                        >
                          {activeLesson.howToCollect}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography variant="subtitle2" fontWeight={700} color="error.main">
                          Common Errors &amp; DIY Alteration Risks
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ lineHeight: 1.65 }}
                        >
                          {activeLesson.commonErrorsAndDIY}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography variant="subtitle2" fontWeight={700} color="secondary.main">
                          How Chain of Custody Prevents Fraud
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ lineHeight: 1.65 }}
                        >
                          {activeLesson.cocFraudPrevention}
                        </Typography>
                      </Box>

                      <Alert severity="success" icon={<MenuBookIcon fontSize="small" />}>
                        <Typography variant="subtitle2" fontWeight={700}>
                          Real-World Scenario &amp; Sample Weighing
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 0.5, lineHeight: 1.6 }}>
                          {activeLesson.scenario}
                        </Typography>
                        {activeLesson.scenarioLink && (
                          <Box sx={{ mt: 1.5 }}>
                            <Button
                              size="small"
                              variant="contained"
                              color="secondary"
                              onClick={() => navigate(activeLesson.scenarioLink)}
                            >
                              {activeLesson.scenarioLinkLabel || "Try This Scenario"}
                            </Button>
                          </Box>
                        )}
                      </Alert>
                    </Stack>
                  </Paper>

                  {/* 5 Multiple-Choice Questions */}
                  <Paper
                    elevation={2}
                    sx={{
                      p: { xs: 2.5, md: 3.5 },
                      borderRadius: 2,
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                      <QuizIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Lesson Quiz (5 Multiple-Choice Questions)
                      </Typography>
                    </Stack>

                    <Stack spacing={3}>
                      {activeLesson.quiz.map((q, qIdx) => {
                        const selectedOpt = quizAnswers[activeLesson.id]?.[qIdx];
                        const isSubmitted = Boolean(quizSubmitted[activeLesson.id]);
                        const isCorrect = selectedOpt === q.correctIndex;

                        return (
                          <Box
                            key={q.question}
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              bgcolor: "#F8FAFC",
                              border: "1px solid",
                              borderColor: isSubmitted
                                ? isCorrect
                                  ? "secondary.main"
                                  : "error.main"
                                : "divider",
                            }}
                          >
                            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                              Q{qIdx + 1}. {q.question}
                            </Typography>
                            <RadioGroup
                              value={selectedOpt !== undefined ? String(selectedOpt) : ""}
                              onChange={(e) =>
                                handleSelectAnswer(activeLesson.id, qIdx, Number(e.target.value))
                              }
                            >
                              {q.options.map((opt, optIdx) => (
                                <FormControlLabel
                                  key={opt}
                                  value={String(optIdx)}
                                  disabled={isSubmitted}
                                  control={<Radio size="small" />}
                                  label={<Typography variant="body2">{opt}</Typography>}
                                />
                              ))}
                            </RadioGroup>
                            {isSubmitted && (
                              <Typography
                                variant="caption"
                                fontWeight={700}
                                color={isCorrect ? "secondary.main" : "error.main"}
                                sx={{ display: "block", mt: 1 }}
                              >
                                {isCorrect
                                  ? "Correct!"
                                  : `Incorrect. Correct answer: ${q.options[q.correctIndex]}`}
                              </Typography>
                            )}
                          </Box>
                        );
                      })}
                    </Stack>

                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={2}
                      justifyContent="space-between"
                      alignItems={{ xs: "stretch", sm: "center" }}
                      sx={{ mt: 3 }}
                    >
                      {!quizSubmitted[activeLesson.id] ? (
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={() => handleSubmitQuiz(activeLesson)}
                        >
                          Submit Quiz
                        </Button>
                      ) : (
                        <>
                          <Chip
                            color="secondary"
                            label={`Score: ${
                              activeLesson.quiz.filter(
                                (q, idx) => quizAnswers[activeLesson.id]?.[idx] === q.correctIndex
                              ).length
                            } / ${activeLesson.quiz.length}`}
                            sx={{ fontWeight: 700 }}
                          />
                          <Stack direction="row" spacing={1.5}>
                            <Button
                              variant="outlined"
                              onClick={() => handleResetQuiz(activeLesson.id)}
                            >
                              Retry Quiz
                            </Button>
                            {selectedLessonIndex < activeTrack.lessons.length - 1 && (
                              <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => setSelectedLessonIndex((i) => i + 1)}
                              >
                                Next Lesson
                              </Button>
                            )}
                          </Stack>
                        </>
                      )}
                    </Stack>
                  </Paper>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* TAB 2: 10 TEST SCENARIOS */}
        {activeTab === 2 && (
          <Box>
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
                10 Real-World Test Scenarios
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Explore all 10 testing categories with provocative, reassuring case studies.
              </Typography>
            </Box>
            <Grid container spacing={2.5}>
              {TEN_TEST_SCENARIOS.map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                  <Card
                    elevation={2}
                    sx={{ height: "100%", display: "flex", flexDirection: "column" }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Chip
                        label={`#${item.order} • ${item.badge}`}
                        size="small"
                        color="primary"
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="h6" fontWeight={700} gutterBottom>
                        {item.title}
                      </Typography>
                      <Typography variant="subtitle2" color="secondary.main" gutterBottom>
                        {item.hookTitle}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.calmFearTakeaway}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ px: 2.5, pb: 2.5 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        color="secondary"
                        onClick={() => navigate(item.route)}
                      >
                        Open Real-World Scenario
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* TAB 3: SOPS & AUDIT KITS */}
        {activeTab === 3 && (
          <Stack spacing={2.5}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1.5}
            >
              <Box>
                <Typography variant="h5" fontWeight={700} color="primary.main">
                  Standard Operating Procedures &amp; Audit Kits
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Download separate PDF documents for Testing Sites, Requirements &amp; Details, or
                  run an interactive audit checklist below.
                </Typography>
              </Box>
              <Button variant="outlined" startIcon={<PrintIcon />} onClick={() => window.print()}>
                Print / Save as PDF
              </Button>
            </Stack>

            {/* Separate Downloadable PDF Documents */}
            <Paper
              elevation={1}
              sx={{
                p: 2.5,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "#FFFFFF",
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} color="primary.main" gutterBottom>
                Separate PDF Documents (Testing Sites, Requirements &amp; Details)
              </Typography>
              <Grid container spacing={1.5} sx={{ mt: 0.5 }}>
                <Grid item xs={12} sm={6} md={4}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    startIcon={<DownloadIcon />}
                    component="a"
                    href="/pdfs/testing-sites-directory.pdf"
                    download="Sels-Pitts-Testing-Sites-Directory.pdf"
                    sx={{ justifyContent: "flex-start", textAlign: "left" }}
                  >
                    Testing Sites Directory (PDF)
                  </Button>
                </Grid>
                {SOP_KITS.map((kit) => (
                  <Grid item xs={12} sm={6} md={4} key={`${kit.id}-pdf`}>
                    <Button
                      fullWidth
                      variant="outlined"
                      color="secondary"
                      startIcon={<DownloadIcon />}
                      component="a"
                      href={kit.pdfHref}
                      download={kit.pdfFilename}
                      sx={{ justifyContent: "flex-start", textAlign: "left" }}
                    >
                      {kit.category} Requirements (PDF)
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {SOP_KITS.map((kit, idx) => (
              <Accordion
                key={kit.id}
                defaultExpanded={idx === 0}
                disableGutters
                elevation={1}
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "10px !important",
                  overflow: "hidden",
                  "&:before": { display: "none" },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    alignItems="center"
                    flexWrap="wrap"
                    sx={{ width: "100%", pr: 2 }}
                  >
                    <Chip
                      label={kit.category}
                      size="small"
                      color="secondary"
                      sx={{ fontWeight: 700 }}
                    />
                    <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                      {kit.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ml: "auto" }}>
                      {kit.version}
                    </Typography>
                  </Stack>
                </AccordionSummary>
                <AccordionDetails sx={{ bgcolor: "#F8FAFC", p: { xs: 2, md: 3 } }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {kit.summary}
                  </Typography>
                  <Box sx={{ mb: 2.5 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      color="primary"
                      startIcon={<DownloadIcon />}
                      component="a"
                      href={kit.pdfHref}
                      download={kit.pdfFilename}
                    >
                      Download {kit.category} Requirements &amp; Details PDF
                    </Button>
                  </Box>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Paper
                        elevation={0}
                        sx={{ p: 2.5, border: "1px solid", borderColor: "divider" }}
                      >
                        <Typography
                          variant="subtitle2"
                          fontWeight={700}
                          color="primary.main"
                          gutterBottom
                        >
                          Standard Operating Procedure Steps
                        </Typography>
                        <Stack spacing={1.25} sx={{ mt: 1.5 }}>
                          {kit.steps.map((step, sIdx) => (
                            <Typography key={step} variant="body2" color="text.secondary">
                              <strong>{sIdx + 1}.</strong> {step}
                            </Typography>
                          ))}
                        </Stack>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Paper
                        elevation={0}
                        sx={{ p: 2.5, border: "1px solid", borderColor: "divider" }}
                      >
                        <Typography
                          variant="subtitle2"
                          fontWeight={700}
                          color="secondary.main"
                          gutterBottom
                        >
                          Interactive Audit Checklist
                        </Typography>
                        <Stack spacing={0.5} sx={{ mt: 1 }}>
                          {kit.checklist.map((item, cIdx) => {
                            const key = `${kit.id}-${cIdx}`;
                            return (
                              <FormControlLabel
                                key={key}
                                control={
                                  <Checkbox
                                    size="small"
                                    color="secondary"
                                    checked={Boolean(checkedAuditItems[key])}
                                    onChange={() => handleToggleAuditItem(kit.id, cIdx)}
                                  />
                                }
                                label={<Typography variant="body2">{item}</Typography>}
                              />
                            );
                          })}
                        </Stack>
                      </Paper>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        )}

        {/* TAB 4: MY ACCOUNT */}
        {activeTab === 4 && (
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
