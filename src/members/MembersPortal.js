import React, { useEffect, useState } from "react";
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
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Typography,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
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
  ShoppingCart as ShoppingCartIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";
import { DNA_LESSONS } from "./data/dnaLessons";
import { DOT_LESSONS } from "./data/dotLessons";
import { DRUG_ALCOHOL_LESSONS } from "./data/drugAlcoholLessons";
import { NON_JOB_LESSONS } from "./data/nonJobLessons";
import { SOP_KITS } from "./data/sopKits";
import { TEN_TEST_SCENARIOS } from "../data/tenTestScenarios";
import { INITIAL_DIRECTORY_DATA } from "../App";
import {
  buildSubjectQuestionPool,
  drawFiveQuestionsWithRotation,
  loadTopicStats,
  recordTopicQuizScore,
  syncMemberProgress,
} from "./utils/quizEngine";
import TrackScoreGraphs from "../components/TrackScoreGraphs";

const SCENARIO_BADGE_COLORS = {
  DNA: { bgcolor: "#1565C0", color: "#FFFFFF" }, // Blue
  DOT: { bgcolor: "#2E7D32", color: "#FFFFFF" }, // Green
  "Drug and Alcohol": { bgcolor: "#D32F2F", color: "#FFFFFF" }, // Red
  "Non-Job": { bgcolor: "#ED6C02", color: "#FFFFFF" }, // Orange
};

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

export default function MembersPortal({ user, providers, onSignOut }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  // Course & Quiz state
  const [selectedTrackId, setSelectedTrackId] = useState(null);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});
  const [completedLessons, setCompletedLessons] = useState({});

  // Subject Area 15-Question Pool (5 random at a time) & Running Score Record
  const [topicStats, setTopicStats] = useState(() => loadTopicStats(user?.uid));
  const [topicQuizTrackId, setTopicQuizTrackId] = useState(null);
  const [topicQuizQuestions, setTopicQuizQuestions] = useState([]);
  const [topicQuizAnswers, setTopicQuizAnswers] = useState({});
  const [topicQuizSubmitted, setTopicQuizSubmitted] = useState(false);

  // SOP Audit Checklist & Section Navigation state
  const [checkedAuditItems, setCheckedAuditItems] = useState({});
  const [expandedSopId, setExpandedSopId] = useState("testing-sites-directory");
  const [scenarioTrackFilter, setScenarioTrackFilter] = useState("All");
  const [spaOfferOpen, setSpaOfferOpen] = useState(false);

  const handleJumpToSopSection = (sectionId) => {
    setExpandedSopId(sectionId);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  const displayName = user?.displayName || user?.email || "Member";

  const activeTrack = CERTIFICATION_TRACKS.find((t) => t.id === selectedTrackId) || null;
  const activeLesson = activeTrack ? activeTrack.lessons[selectedLessonIndex] : null;

  const totalLessons = CERTIFICATION_TRACKS.reduce((sum, t) => sum + t.lessons.length, 0);
  const totalCompleted = Object.keys(completedLessons).filter((k) => completedLessons[k]).length;

  useEffect(() => {
    if (user?.uid) {
      syncMemberProgress({ user, topicStats, completedLessonsCount: totalCompleted });
    }
  }, [user, topicStats, totalCompleted]);

  const handleOpenTrack = (trackId) => {
    setTopicQuizTrackId(null);
    setSelectedTrackId(trackId);
    setSelectedLessonIndex(0);
    setActiveTab(1);
  };

  const handleStartTopicQuiz = (trackId) => {
    const track = CERTIFICATION_TRACKS.find((t) => t.id === trackId);
    if (!track) return;
    const pool = buildSubjectQuestionPool(track);
    const fiveQuestions = drawFiveQuestionsWithRotation(pool, user?.uid);
    setSelectedTrackId(null);
    setTopicQuizTrackId(trackId);
    setTopicQuizQuestions(fiveQuestions);
    setTopicQuizAnswers({});
    setTopicQuizSubmitted(false);
    setActiveTab(1);
  };

  const handleSelectTopicAnswer = (qIdx, optionIdx) => {
    setTopicQuizAnswers((prev) => ({ ...prev, [qIdx]: optionIdx }));
  };

  const handleSubmitTopicQuiz = () => {
    if (!topicQuizTrackId || topicQuizQuestions.length === 0) return;
    const correctCount = topicQuizQuestions.filter(
      (q, idx) => topicQuizAnswers[idx] === q.correctIndex
    ).length;
    const scorePct = Math.round((correctCount / topicQuizQuestions.length) * 100);
    const updated = recordTopicQuizScore(user?.uid, topicQuizTrackId, scorePct);
    setTopicStats(updated);
    setTopicQuizSubmitted(true);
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
    if (activeTrack && Array.isArray(lesson.quiz) && lesson.quiz.length > 0) {
      const correctCount = lesson.quiz.filter(
        (q, idx) => quizAnswers[lesson.id]?.[idx] === q.correctIndex
      ).length;
      const scorePct = Math.round((correctCount / lesson.quiz.length) * 100);
      const updated = recordTopicQuizScore(user?.uid, activeTrack.id, scorePct);
      setTopicStats(updated);
    }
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
                flexWrap="wrap"
              >
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<ShoppingCartIcon />}
                  onClick={() => setSpaOfferOpen(true)}
                  sx={{ fontWeight: 700 }}
                >
                  Single Page Apps for Sale — $29.00
                </Button>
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
              label={`${TEN_TEST_SCENARIOS.length} Test Scenarios`}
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
            <strong>Disclaimer:</strong> Sels-Pitts, LLC is not an accredited institution or
            accrediting organization. While these lessons are compiled from verifiable sources, all
            instructional materials and quizzes are intended exclusively for informational, personal
            enrichment, and exam-preparation purposes, and do not confer formal academic credit or
            professional certification.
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

            <TrackScoreGraphs topicStats={topicStats} />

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
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => navigate("/add-provider")}
                >
                  + Add Testing Provider
                </Button>
              </Stack>
            </Paper>
          </Stack>
        )}

        {/* TAB 1: PRO LMS COURSES */}
        {activeTab === 1 && !activeTrack && !topicQuizTrackId && (
          <Grid container spacing={3}>
            {CERTIFICATION_TRACKS.map((track) => {
              const pct = getTrackProgress(track);
              const doneCount = track.lessons.filter((l) => completedLessons[l.id]).length;
              const stats = topicStats[track.id];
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

                      {/* Running Record per Topic Area: Average, High, Low */}
                      <Box
                        sx={{
                          mt: 2,
                          p: 1.5,
                          borderRadius: 1.5,
                          bgcolor: "#F8FAFC",
                          border: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        <Typography
                          variant="caption"
                          fontWeight={700}
                          color="primary.main"
                          sx={{ display: "block", mb: 0.75 }}
                        >
                          Topic Quiz Record (15-Question Pool &bull; 5 Drawn Randomly)
                        </Typography>
                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                          <Chip
                            size="small"
                            label={`Avg: ${stats ? `${stats.averageScore}%` : "—"}`}
                            color="primary"
                            variant="outlined"
                            sx={{ fontWeight: 700 }}
                          />
                          <Chip
                            size="small"
                            label={`High: ${stats ? `${stats.highScore}%` : "—"}`}
                            color="secondary"
                            variant="outlined"
                            sx={{ fontWeight: 700 }}
                          />
                          <Chip
                            size="small"
                            label={`Low: ${stats ? `${stats.lowScore}%` : "—"}`}
                            color="default"
                            variant="outlined"
                            sx={{ fontWeight: 700 }}
                          />
                          <Chip
                            size="small"
                            label={`Attempts: ${stats ? stats.attempts : 0}`}
                            variant="outlined"
                          />
                        </Stack>
                      </Box>
                    </CardContent>
                    <CardActions sx={{ px: 3, pb: 3, pt: 0, gap: 1.5 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        color="primary"
                        startIcon={<PlayArrowIcon />}
                        onClick={() => handleOpenTrack(track.id)}
                      >
                        Open 10 Lessons
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        color="secondary"
                        startIcon={<QuizIcon />}
                        onClick={() => handleStartTopicQuiz(track.id)}
                      >
                        Topic Quiz (5 of 15)
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}

        {/* TAB 1 (DRILL-DOWN): TOPIC AREA QUIZ (5 RANDOM FROM 15, 3-ROTATION ANSWERS) */}
        {activeTab === 1 &&
          topicQuizTrackId &&
          (() => {
            const quizTrack = CERTIFICATION_TRACKS.find((t) => t.id === topicQuizTrackId);
            const stats = topicStats[topicQuizTrackId];
            const correctCount = topicQuizQuestions.filter(
              (q, idx) => topicQuizAnswers[idx] === q.correctIndex
            ).length;

            return (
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
                    onClick={() => setTopicQuizTrackId(null)}
                  >
                    All Certification Tracks
                  </Button>
                  {quizTrack && (
                    <Chip
                      icon={quizTrack.icon}
                      label={`${quizTrack.title} — 5 of 15 Random Quiz`}
                      color={quizTrack.color}
                      sx={{ fontWeight: 700 }}
                    />
                  )}
                </Stack>

                {/* Running Score Record Banner */}
                <Paper
                  elevation={1}
                  sx={{
                    p: 2.5,
                    mb: 3,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", md: "center" }}
                    spacing={2}
                  >
                    <Box>
                      <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                        Running Score Record — {quizTrack?.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Each attempt draws 5 random questions from the 15-question pool and rotates
                        answer choices so they never repeat in the same order for 3 rotations.
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap>
                      <Chip
                        label={`Average: ${stats ? `${stats.averageScore}%` : "—"}`}
                        color="primary"
                        sx={{ fontWeight: 700 }}
                      />
                      <Chip
                        label={`High: ${stats ? `${stats.highScore}%` : "—"}`}
                        color="secondary"
                        sx={{ fontWeight: 700 }}
                      />
                      <Chip
                        label={`Low: ${stats ? `${stats.lowScore}%` : "—"}`}
                        variant="outlined"
                        sx={{ fontWeight: 700 }}
                      />
                      <Chip label={`Attempts: ${stats ? stats.attempts : 0}`} variant="outlined" />
                    </Stack>
                  </Stack>
                </Paper>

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
                      Topic Assessment (5 Random Questions from 15-Question Pool)
                    </Typography>
                  </Stack>

                  <Stack spacing={3}>
                    {topicQuizQuestions.map((q, qIdx) => {
                      const selectedOpt = topicQuizAnswers[qIdx];
                      const isCorrect = selectedOpt === q.correctIndex;
                      return (
                        <Box
                          key={q.id}
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: "#F8FAFC",
                            border: "1px solid",
                            borderColor: topicQuizSubmitted
                              ? isCorrect
                                ? "secondary.main"
                                : "error.main"
                              : "divider",
                          }}
                        >
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Topic: {q.lessonTitle}
                          </Typography>
                          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                            Q{qIdx + 1}. {q.question}
                          </Typography>
                          <RadioGroup
                            value={selectedOpt !== undefined ? String(selectedOpt) : ""}
                            onChange={(e) => handleSelectTopicAnswer(qIdx, Number(e.target.value))}
                          >
                            {q.options.map((opt, optIdx) => (
                              <FormControlLabel
                                key={opt}
                                value={String(optIdx)}
                                disabled={topicQuizSubmitted}
                                control={<Radio size="small" />}
                                label={<Typography variant="body2">{opt}</Typography>}
                              />
                            ))}
                          </RadioGroup>
                          {topicQuizSubmitted && (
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
                    {!topicQuizSubmitted ? (
                      <Button variant="contained" color="primary" onClick={handleSubmitTopicQuiz}>
                        Submit 5-Question Quiz
                      </Button>
                    ) : (
                      <>
                        <Chip
                          color="secondary"
                          label={`Score: ${correctCount} / ${
                            topicQuizQuestions.length
                          } (${Math.round((correctCount / topicQuizQuestions.length) * 100)}%)`}
                          sx={{ fontWeight: 700 }}
                        />
                        <Stack direction="row" spacing={1.5}>
                          <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => handleStartTopicQuiz(topicQuizTrackId)}
                          >
                            Draw New 5 Questions (Rotate Answers)
                          </Button>
                          <Button variant="outlined" onClick={() => setTopicQuizTrackId(null)}>
                            Back to Subject Areas
                          </Button>
                        </Stack>
                      </>
                    )}
                  </Stack>
                </Paper>
              </Box>
            );
          })()}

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

        {/* TAB 2: 25 TEST SCENARIOS */}
        {activeTab === 2 && (
          <Box>
            <Box sx={{ mb: 3 }}>
              <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
                {TEN_TEST_SCENARIOS.length} Real-World Test Scenarios
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Explore all {TEN_TEST_SCENARIOS.length} real-world case studies across DNA, DOT,
                Drug &amp; Alcohol, and Non-Job tracks.
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {["All", "DNA", "DOT", "Drug and Alcohol", "Non-Job"].map((trackKey) => {
                  const count =
                    trackKey === "All"
                      ? TEN_TEST_SCENARIOS.length
                      : TEN_TEST_SCENARIOS.filter((s) => s.track === trackKey).length;
                  const isSelected = scenarioTrackFilter === trackKey;
                  const badgeStyle = SCENARIO_BADGE_COLORS[trackKey];
                  return (
                    <Chip
                      key={trackKey}
                      clickable
                      label={`${trackKey} (${count})`}
                      onClick={() => setScenarioTrackFilter(trackKey)}
                      variant={isSelected ? "filled" : "outlined"}
                      sx={{
                        fontWeight: 700,
                        ...(isSelected && badgeStyle
                          ? badgeStyle
                          : badgeStyle
                          ? { borderColor: badgeStyle.bgcolor, color: badgeStyle.bgcolor }
                          : {}),
                      }}
                    />
                  );
                })}
              </Stack>
            </Box>
            <Grid container spacing={2.5}>
              {TEN_TEST_SCENARIOS.filter(
                (item) => scenarioTrackFilter === "All" || item.track === scenarioTrackFilter
              ).map((item) => {
                const badgeColors = SCENARIO_BADGE_COLORS[item.track] || {
                  bgcolor: "#0F3D5E",
                  color: "#FFFFFF",
                };
                return (
                  <Grid item xs={12} sm={6} md={4} key={item.id}>
                    <Card
                      elevation={2}
                      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
                    >
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Chip
                          label={`#${item.order} • ${item.track} • ${item.badge.replace(
                            /^Scenario \d+ • /,
                            ""
                          )}`}
                          size="small"
                          sx={{
                            mb: 1,
                            fontWeight: 700,
                            ...badgeColors,
                          }}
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
                );
              })}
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

            {/* Quick Section Navigation (Testing Sites, Requirements & Details) */}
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
                Testing Sites, Requirements &amp; Details Sections
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                Select a section below to jump directly to its on-page details, checklist, and
                matching PDF download.
              </Typography>
              <Grid container spacing={1.5} sx={{ mt: 0.5 }}>
                <Grid item xs={12} sm={6} md={4}>
                  <Button
                    fullWidth
                    variant={expandedSopId === "testing-sites-directory" ? "contained" : "outlined"}
                    color="primary"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => handleJumpToSopSection("testing-sites-directory")}
                    sx={{ justifyContent: "space-between", textAlign: "left" }}
                  >
                    Testing Sites Directory
                  </Button>
                </Grid>
                {SOP_KITS.map((kit) => (
                  <Grid item xs={12} sm={6} md={4} key={`${kit.id}-jump`}>
                    <Button
                      fullWidth
                      variant={expandedSopId === kit.id ? "contained" : "outlined"}
                      color="secondary"
                      endIcon={<ArrowForwardIcon />}
                      onClick={() => handleJumpToSopSection(kit.id)}
                      sx={{ justifyContent: "space-between", textAlign: "left" }}
                    >
                      {kit.category} Requirements
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Testing Sites Directory Section */}
            <Accordion
              id="testing-sites-directory"
              expanded={expandedSopId === "testing-sites-directory"}
              onChange={() =>
                setExpandedSopId((prev) =>
                  prev === "testing-sites-directory" ? null : "testing-sites-directory"
                )
              }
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
              <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  alignItems="center"
                  flexWrap="wrap"
                  sx={{ width: "100%", pr: 2 }}
                >
                  <Chip label="Directory" size="small" color="primary" sx={{ fontWeight: 700 }} />
                  <Typography variant="subtitle1" fontWeight={700} color="primary.main">
                    Testing Sites Directory &amp; Provider Reference
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ ml: "auto" }}>
                    DIR-2026.1
                  </Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: "#F8FAFC", p: { xs: 2, md: 3 } }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Complete chain-of-custody testing provider directory listing service category,
                  provider name, scope description, phone number, and state.
                </Typography>
                <Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ mb: 2.5 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="primary"
                    startIcon={<DownloadIcon />}
                    component="a"
                    href="/pdfs/testing-sites-directory.pdf"
                    download="Sels-Pitts-Testing-Sites-Directory.pdf"
                  >
                    Download Testing Sites Directory PDF
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    color="secondary"
                    onClick={() => navigate("/add-provider")}
                  >
                    + Add Testing Provider
                  </Button>
                </Stack>
                <Stack spacing={2.5}>
                  {Object.entries(
                    [...(providers && providers.length > 0 ? providers : INITIAL_DIRECTORY_DATA)]
                      .sort(
                        (a, b) =>
                          (a.state || "").localeCompare(b.state || "") ||
                          (a.city || a.address || "").localeCompare(b.city || b.address || "") ||
                          (a.provider || "").localeCompare(b.provider || "")
                      )
                      .reduce((groups, row) => {
                        if (!groups[row.state]) {
                          groups[row.state] = [];
                        }
                        groups[row.state].push(row);
                        return groups;
                      }, {})
                  ).map(([stateName, clinics]) => (
                    <Paper
                      key={stateName}
                      elevation={0}
                      sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        overflow: "hidden",
                        bgcolor: "#FFFFFF",
                      }}
                    >
                      <Box
                        sx={{
                          px: 2,
                          py: 1.25,
                          bgcolor: "#0F3D5E",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Typography variant="subtitle2" fontWeight={700}>
                          {stateName}
                        </Typography>
                        <Chip
                          label={`${clinics.length} ${clinics.length === 1 ? "Clinic" : "Clinics"}`}
                          size="small"
                          sx={{
                            bgcolor: "rgba(255,255,255,0.18)",
                            color: "#FFFFFF",
                            fontWeight: 600,
                            height: 22,
                          }}
                        />
                      </Box>
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ bgcolor: "#EDF2F7" }}>
                              <TableCell
                                sx={{ fontWeight: 700, color: "primary.main", width: "16%" }}
                              >
                                City
                              </TableCell>
                              <TableCell
                                sx={{ fontWeight: 700, color: "primary.main", width: "26%" }}
                              >
                                Clinic / Provider
                              </TableCell>
                              <TableCell
                                sx={{ fontWeight: 700, color: "primary.main", width: "20%" }}
                              >
                                Service
                              </TableCell>
                              <TableCell sx={{ fontWeight: 700, color: "primary.main" }}>
                                Description
                              </TableCell>
                              <TableCell
                                sx={{ fontWeight: 700, color: "primary.main", width: "14%" }}
                              >
                                Phone
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {clinics.map((row) => (
                              <TableRow key={row.id} hover>
                                <TableCell sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                                  {row.city || row.address || "—"}
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" fontWeight={600}>
                                    {row.provider}
                                  </Typography>
                                  {row.address && (
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      display="block"
                                    >
                                      {row.address}
                                    </Typography>
                                  )}
                                </TableCell>
                                <TableCell sx={{ whiteSpace: "nowrap" }}>{row.service}</TableCell>
                                <TableCell>{row.notes}</TableCell>
                                <TableCell sx={{ whiteSpace: "nowrap" }}>{row.phone}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Paper>
                  ))}
                </Stack>
              </AccordionDetails>
            </Accordion>

            {SOP_KITS.map((kit) => (
              <Accordion
                key={kit.id}
                id={kit.id}
                expanded={expandedSopId === kit.id}
                onChange={() => setExpandedSopId((prev) => (prev === kit.id ? null : kit.id))}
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

      <Dialog open={spaOfferOpen} onClose={() => setSpaOfferOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Single Page Apps for Sale — $29.00</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={1.5}>
            <Typography variant="body2">
              Purchase ready-to-launch Single Page Applications (SPAs) for <strong>$29.00</strong>.
            </Typography>
            <Alert severity="info">
              Online checkout for Single Page Apps ($29.00) is coming soon.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button variant="contained" onClick={() => setSpaOfferOpen(false)}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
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
  providers: PropTypes.arrayOf(PropTypes.object),
  onSignOut: PropTypes.func.isRequired,
};

MembersPortal.defaultProps = {
  providers: null,
};
