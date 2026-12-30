import React, { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Collapse,
  Container,
  Divider,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  AddBusiness as AddBusinessIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  Edit as EditIcon,
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  FolderShared as FolderSharedIcon,
  Logout as LogoutIcon,
  MenuBook as MenuBookIcon,
  People as PeopleIcon,
  Refresh as RefreshIcon,
  Save as SaveIcon,
  School as SchoolIcon,
  Search as SearchIcon,
  Security as SecurityIcon,
  Storefront as StorefrontIcon,
  TableChart as TableChartIcon,
} from "@mui/icons-material";
import { ADMIN_EMAILS, isAdminUser } from "./adminConfig";
import { DNA_LESSONS } from "../members/data/dnaLessons";
import { DOT_LESSONS } from "../members/data/dotLessons";
import { DRUG_ALCOHOL_LESSONS } from "../members/data/drugAlcoholLessons";
import { NON_JOB_LESSONS } from "../members/data/nonJobLessons";
import { TEN_TEST_SCENARIOS } from "../data/tenTestScenarios";
import { COURSE_SCENARIOS } from "../data/courseScenarios";
import {
  aggregateStatsAcrossMembers,
  fetchAllMemberProgress,
  updateMemberRecord,
} from "../members/utils/quizEngine";
import TrackScoreGraphs from "../components/TrackScoreGraphs";
import AddProviderPage from "../pages/AddProviderPage";

const LMS_TRACK_SUMMARY = [
  {
    track: "DNA Testing",
    lessons: DNA_LESSONS.length,
    quizzes: DNA_LESSONS.length * 5,
    scenarios: 5,
    status: "Published",
  },
  {
    track: "DOT Collection (49 CFR Part 40)",
    lessons: DOT_LESSONS.length,
    quizzes: DOT_LESSONS.length * 5,
    scenarios: 6,
    status: "Published",
  },
  {
    track: "Drug & Alcohol Testing (Non-DOT)",
    lessons: DRUG_ALCOHOL_LESSONS.length,
    quizzes: DRUG_ALCOHOL_LESSONS.length * 5,
    scenarios: 8,
    status: "Published",
  },
  {
    track: "Non-Job Related Drug & Alcohol",
    lessons: NON_JOB_LESSONS.length,
    quizzes: NON_JOB_LESSONS.length * 5,
    scenarios: 6,
    status: "Published",
  },
];

const getAreaAvg = (member, trackId) => {
  const st = member?.topicStats?.[trackId];
  return typeof st?.averageScore === "number" ? st.averageScore : -1;
};

const getOverallAvg = (member) => {
  let attempts = 0;
  let totalSum = 0;
  ["dna", "dot", "drug-alcohol", "non-job"].forEach((id) => {
    const st = member?.topicStats?.[id];
    if (st?.attempts) {
      attempts += st.attempts;
      totalSum +=
        typeof st.totalScoreSum === "number" ? st.totalScoreSum : st.averageScore * st.attempts;
    }
  });
  return attempts > 0 ? Math.round(totalSum / attempts) : -1;
};

export default function AdminDashboard({ user, providers, onProviderAdded, onSignOut }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [tablesMenuOpen, setTablesMenuOpen] = useState(true);
  const [formsMenuOpen, setFormsMenuOpen] = useState(true);
  const [providerFilter, setProviderFilter] = useState("");
  const [memberRows, setMemberRows] = useState([]);
  const [nameQuery, setNameQuery] = useState("");
  const [emailQuery, setEmailQuery] = useState("");
  const [roleQuery, setRoleQuery] = useState("");
  const [editingUid, setEditingUid] = useState(null);
  const [editForm, setEditForm] = useState({ fullName: "", email: "", role: "Member" });
  const [sortBy, setSortBy] = useState("currentAverage");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(20);

  useEffect(() => {
    setPage(0);
  }, [nameQuery, emailQuery, roleQuery, sortBy, sortDir, rowsPerPage]);

  const loadMemberData = useCallback(async () => {
    const rows = await fetchAllMemberProgress();
    setMemberRows(rows);
  }, []);

  useEffect(() => {
    if (isAdminUser(user)) {
      loadMemberData();
    }
  }, [user, loadMemberData]);

  const aggregateStats = useMemo(() => aggregateStatsAcrossMembers(memberRows), [memberRows]);

  const handleRequestSort = (col) => {
    const isAsc = sortBy === col && sortDir === "asc";
    setSortDir(isAsc ? "desc" : "asc");
    setSortBy(col);
  };

  const handleStartEdit = (member) => {
    setEditingUid(member.uid);
    setEditForm({
      fullName: member.fullName || member.displayName || "",
      email: member.email || "",
      role: member.role || "Member",
    });
  };

  const handleSaveEdit = async (member) => {
    const updatedMember = {
      ...member,
      fullName: editForm.fullName.trim() || member.fullName || "Member",
      displayName: editForm.fullName.trim() || member.displayName || "Member",
      email: editForm.email.trim() || member.email || "—",
      role: editForm.role || "Member",
    };
    setMemberRows((prev) => prev.map((row) => (row.uid === member.uid ? updatedMember : row)));
    setEditingUid(null);
    await updateMemberRecord(updatedMember);
  };

  const sortedMembers = useMemo(() => {
    const nq = nameQuery.trim().toLowerCase();
    const eq = emailQuery.trim().toLowerCase();
    const rq = roleQuery.trim().toLowerCase();

    const filtered = memberRows.filter((m) => {
      const fullName = (m.fullName || m.displayName || "").toLowerCase();
      const email = (m.email || "").toLowerCase();
      const role = (m.role || "Member").toLowerCase();

      if (nq && !fullName.includes(nq)) return false;
      if (eq && !email.includes(eq)) return false;
      if (rq && !role.includes(rq)) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      let valA;
      let valB;
      switch (sortBy) {
        case "fullName":
          valA = (a.fullName || a.displayName || a.email || "").toLowerCase();
          valB = (b.fullName || b.displayName || b.email || "").toLowerCase();
          return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        case "email":
          valA = (a.email || "").toLowerCase();
          valB = (b.email || "").toLowerCase();
          return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        case "role":
          valA = (a.role || "Member").toLowerCase();
          valB = (b.role || "Member").toLowerCase();
          return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
        case "dna":
          valA = getAreaAvg(a, "dna");
          valB = getAreaAvg(b, "dna");
          break;
        case "dot":
          valA = getAreaAvg(a, "dot");
          valB = getAreaAvg(b, "dot");
          break;
        case "drug-alcohol":
          valA = getAreaAvg(a, "drug-alcohol");
          valB = getAreaAvg(b, "drug-alcohol");
          break;
        case "non-job":
          valA = getAreaAvg(a, "non-job");
          valB = getAreaAvg(b, "non-job");
          break;
        case "currentAverage":
        default:
          valA = getOverallAvg(a);
          valB = getOverallAvg(b);
          break;
      }
      return sortDir === "asc" ? valA - valB : valB - valA;
    });
  }, [memberRows, nameQuery, emailQuery, roleQuery, sortBy, sortDir]);

  if (!isAdminUser(user)) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, flexGrow: 1 }}>
        <Paper elevation={2} sx={{ p: 4, borderRadius: 2, textAlign: "center" }}>
          <SecurityIcon color="error" sx={{ fontSize: 48, mb: 1.5 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Admin Access Restricted
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            This section is restricted to authorized administrators only.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/members")}
          >
            Return to Members Portal
          </Button>
        </Paper>
      </Container>
    );
  }

  const totalLessons =
    DNA_LESSONS.length + DOT_LESSONS.length + DRUG_ALCOHOL_LESSONS.length + NON_JOB_LESSONS.length;
  const totalScenarios = TEN_TEST_SCENARIOS.length + COURSE_SCENARIOS.length;

  const filteredProviders = providers.filter((p) => {
    const q = providerFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      p.provider.toLowerCase().includes(q) ||
      p.service.toLowerCase().includes(q) ||
      p.state.toLowerCase().includes(q)
    );
  });

  return (
    <Box
      sx={{
        bgcolor: "#F4F6F9",
        flexGrow: 1,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: "stretch",
        minHeight: "calc(100vh - 64px)",
      }}
    >
      {/* Left Side Navigation (Full-Height, Flush Left) */}
      <Box
        sx={{
          width: { xs: "100%", sm: 255 },
          flexShrink: 0,
          bgcolor: "#FFFFFF",
          borderRight: { sm: "1px solid" },
          borderBottom: { xs: "1px solid", sm: 0 },
          borderColor: "divider",
        }}
      >
        <Box sx={{ position: { sm: "sticky" }, top: { sm: 64 } }}>
          <Box sx={{ px: 2.5, py: 2, bgcolor: "#0F3D5E", color: "#FFFFFF" }}>
            <Typography variant="subtitle1" fontWeight={700}>
              Admin Navigation
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.78)" }}>
              Sels Pitts, LLC
            </Typography>
          </Box>
          <List component="nav" disablePadding>
            <ListItemButton
              selected={activeTab === 0}
              onClick={() => setActiveTab(0)}
              sx={{ borderBottom: "1px solid", borderColor: "divider" }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DashboardIcon color={activeTab === 0 ? "primary" : "action"} fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Dashboard"
                primaryTypographyProps={{
                  variant: "body2",
                  fontWeight: activeTab === 0 ? 700 : 600,
                }}
              />
            </ListItemButton>

            <ListItemButton
              onClick={() => setTablesMenuOpen((prev) => !prev)}
              sx={{ borderBottom: "1px solid", borderColor: "divider" }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <TableChartIcon color="primary" fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Tables"
                primaryTypographyProps={{ variant: "body2", fontWeight: 700 }}
              />
              {tablesMenuOpen ? (
                <ExpandLessIcon fontSize="small" color="action" />
              ) : (
                <ExpandMoreIcon fontSize="small" color="action" />
              )}
            </ListItemButton>

            <Collapse in={tablesMenuOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton
                  selected={activeTab === 1}
                  onClick={() => setActiveTab(1)}
                  sx={{ pl: 4, borderBottom: "1px solid", borderColor: "divider" }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <PeopleIcon color={activeTab === 1 ? "primary" : "action"} fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary={`Users (${memberRows.length})`}
                    primaryTypographyProps={{
                      variant: "body2",
                      fontWeight: activeTab === 1 ? 700 : 500,
                    }}
                  />
                </ListItemButton>
                <ListItemButton
                  selected={activeTab === 2}
                  onClick={() => setActiveTab(2)}
                  sx={{ pl: 4, borderBottom: "1px solid", borderColor: "divider" }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <StorefrontIcon
                      color={activeTab === 2 ? "primary" : "action"}
                      fontSize="small"
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={`Directory (${providers.length})`}
                    primaryTypographyProps={{
                      variant: "body2",
                      fontWeight: activeTab === 2 ? 700 : 500,
                    }}
                  />
                </ListItemButton>
                <ListItemButton
                  selected={activeTab === 3}
                  onClick={() => setActiveTab(3)}
                  sx={{ pl: 4, borderBottom: "1px solid", borderColor: "divider" }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <SchoolIcon color={activeTab === 3 ? "primary" : "action"} fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary="LMS & Scenarios"
                    primaryTypographyProps={{
                      variant: "body2",
                      fontWeight: activeTab === 3 ? 700 : 500,
                    }}
                  />
                </ListItemButton>
              </List>
            </Collapse>

            <ListItemButton
              onClick={() => setFormsMenuOpen((prev) => !prev)}
              sx={{ borderBottom: "1px solid", borderColor: "divider" }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DescriptionIcon color="primary" fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Forms"
                primaryTypographyProps={{ variant: "body2", fontWeight: 700 }}
              />
              {formsMenuOpen ? (
                <ExpandLessIcon fontSize="small" color="action" />
              ) : (
                <ExpandMoreIcon fontSize="small" color="action" />
              )}
            </ListItemButton>

            <Collapse in={formsMenuOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton
                  component={Link}
                  to="/add-provider"
                  sx={{ pl: 4, borderBottom: "1px solid", borderColor: "divider" }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <AddBusinessIcon color="secondary" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Provider Form"
                    primaryTypographyProps={{
                      variant: "body2",
                      fontWeight: 500,
                    }}
                  />
                </ListItemButton>
              </List>
            </Collapse>

            <ListItemButton
              selected={activeTab === 4}
              onClick={() => setActiveTab(4)}
              sx={{ borderBottom: "1px solid", borderColor: "divider" }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <SecurityIcon color={activeTab === 4 ? "primary" : "action"} fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Admin Access"
                primaryTypographyProps={{
                  variant: "body2",
                  fontWeight: activeTab === 4 ? 700 : 600,
                }}
              />
            </ListItemButton>
          </List>
        </Box>
      </Box>

      {/* Right Main Page Column */}
      <Box sx={{ flexGrow: 1, minWidth: 0, pb: 8 }}>
        {/* Admin Hero Banner */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #061D30 0%, #0F3D5E 60%, #004C40 100%)",
            color: "#FFFFFF",
            py: { xs: 3.5, md: 4 },
            px: { xs: 2, md: 4 },
          }}
        >
          <Grid container spacing={3} alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                <Avatar
                  src={user?.photoURL || undefined}
                  alt={user?.email}
                  sx={{
                    width: 56,
                    height: 56,
                    bgcolor: "rgba(255,255,255,0.2)",
                    border: "2px solid rgba(255,255,255,0.6)",
                    fontSize: "1.35rem",
                    fontWeight: 700,
                  }}
                >
                  {(user?.displayName || user?.email || "A")[0].toUpperCase()}
                </Avatar>
                <Box>
                  <Chip
                    icon={
                      <AdminPanelSettingsIcon
                        sx={{ color: "#FFFFFF !important" }}
                        fontSize="small"
                      />
                    }
                    label="Administrator Dashboard"
                    size="small"
                    sx={{
                      mb: 0.75,
                      bgcolor: "rgba(255, 255, 255, 0.18)",
                      color: "#FFFFFF",
                      fontWeight: 700,
                    }}
                  />
                  <Typography variant="h4" fontWeight={700}>
                    Sels Pitts, LLC Admin Control
                  </Typography>
                </Box>
              </Stack>
              <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.88)", maxWidth: 680 }}>
                Signed in as <strong>{user.email}</strong>. Manage directory providers, review LMS
                curriculum &amp; scenario inventory, and audit authorized admin accounts.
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
                  startIcon={<FolderSharedIcon />}
                  onClick={() => navigate("/members")}
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "primary.main",
                    "&:hover": { bgcolor: "#F0F4F8" },
                  }}
                >
                  Open Members Portal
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
        </Box>

        <Box sx={{ px: { xs: 2, md: 4 }, pt: 3 }}>
          {/* TAB 0: DASHBOARD (ALL GRAPHS + KPIS) */}
          {activeTab === 0 && (
            <Stack spacing={4}>
              <Grid container spacing={3}>
                {[
                  {
                    label: "Tracked Members",
                    value: memberRows.length,
                    icon: <PeopleIcon color="primary" />,
                  },
                  {
                    label: "Directory Providers",
                    value: providers.length,
                    icon: <StorefrontIcon color="secondary" />,
                  },
                  {
                    label: "Pro LMS Lessons",
                    value: totalLessons,
                    icon: <MenuBookIcon color="primary" />,
                  },
                  {
                    label: "Unique Scenarios",
                    value: totalScenarios,
                    icon: <DescriptionIcon color="secondary" />,
                  },
                ].map((stat) => (
                  <Grid item xs={12} sm={6} md={3} key={stat.label}>
                    <Paper
                      elevation={1}
                      sx={{
                        p: 2.5,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                      }}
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

              <TrackScoreGraphs topicStats={aggregateStats} />

              <Paper
                elevation={1}
                sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
              >
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Quick Admin Navigation
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                  Jump directly to public or member-facing sections of the Sels Pitts, LLC platform.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} flexWrap="wrap">
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<PeopleIcon />}
                    onClick={() => setActiveTab(1)}
                  >
                    View All Member Results ({memberRows.length})
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<SearchIcon />}
                    onClick={() => navigate("/directory")}
                  >
                    View Public Directory
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FolderSharedIcon />}
                    onClick={() => navigate("/members")}
                  >
                    View Members Portal
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate("/add-provider")}
                  >
                    + Add Testing Provider
                  </Button>
                  <Button variant="outlined" onClick={() => setActiveTab(2)}>
                    Inspect All {providers.length} Providers
                  </Button>
                  <Button variant="outlined" onClick={() => setActiveTab(3)}>
                    Inspect LMS Inventory
                  </Button>
                </Stack>
              </Paper>
            </Stack>
          )}

          {/* TAB 1: USER RESULTS (SORTABLE REACT TABLE) */}
          {activeTab === 1 && (
            <Paper
              elevation={1}
              sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", md: "center" }}
                spacing={2}
                sx={{ mb: 2.5 }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={700} color="primary.main">
                    Member Quiz &amp; Course Results ({sortedMembers.length} of {memberRows.length})
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Click any column header to sort by member, subject area average, overall score,
                    attempts, or activity.
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1.5}>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setNameQuery("");
                      setEmailQuery("");
                      setRoleQuery("");
                    }}
                  >
                    Clear Search
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<RefreshIcon />}
                    onClick={loadMemberData}
                  >
                    Refresh
                  </Button>
                </Stack>
              </Stack>

              {/* Dynamic Field Search Inputs (Name, Email, Role only) */}
              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Search Full Name"
                    value={nameQuery}
                    onChange={(e) => setNameQuery(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Search Email"
                    value={emailQuery}
                    onChange={(e) => setEmailQuery(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Search Role (Admin, Member)"
                    value={roleQuery}
                    onChange={(e) => setRoleQuery(e.target.value)}
                  />
                </Grid>
              </Grid>

              {/* React Table Top Controls: Entries per page + Quick Actions */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={1.5}
                sx={{ mb: 1.5 }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    Show
                  </Typography>
                  <Select
                    size="small"
                    value={rowsPerPage}
                    onChange={(e) => setRowsPerPage(Number(e.target.value))}
                    sx={{ minWidth: 74, bgcolor: "#FFFFFF" }}
                  >
                    {[10, 20, 50, 100].map((size) => (
                      <MenuItem key={size} value={size}>
                        {size}
                      </MenuItem>
                    ))}
                  </Select>
                  <Typography variant="body2" color="text.secondary">
                    entries
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  {sortedMembers.length === 0
                    ? "Showing 0 entries"
                    : `Showing ${page * rowsPerPage + 1} to ${Math.min(
                        (page + 1) * rowsPerPage,
                        sortedMembers.length
                      )} of ${sortedMembers.length} entries`}
                </Typography>
              </Stack>

              <TableContainer
                component={Paper}
                variant="outlined"
                sx={{ borderColor: "divider", borderRadius: 2, overflowX: "auto" }}
              >
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#0F3D5E" }}>
                      {[
                        { id: "fullName", label: "Full Name" },
                        { id: "email", label: "Email" },
                        { id: "role", label: "Role" },
                        { id: "dna", label: "DNA Testing" },
                        { id: "dot", label: "DOT Collection" },
                        { id: "drug-alcohol", label: "Drug & Alcohol" },
                        { id: "non-job", label: "Non-Job Related" },
                        { id: "currentAverage", label: "Current Average" },
                      ].map((col) => (
                        <TableCell
                          key={col.id}
                          sortDirection={sortBy === col.id ? sortDir : false}
                          sx={{
                            fontWeight: 700,
                            color: "#FFFFFF",
                            bgcolor: "#0F3D5E",
                            whiteSpace: "nowrap",
                            py: 1.5,
                          }}
                        >
                          <TableSortLabel
                            active={sortBy === col.id}
                            direction={sortBy === col.id ? sortDir : "asc"}
                            onClick={() => handleRequestSort(col.id)}
                            sx={{
                              color: "#FFFFFF !important",
                              "& .MuiTableSortLabel-icon": {
                                color: "rgba(255,255,255,0.85) !important",
                              },
                            }}
                          >
                            {col.label}
                          </TableSortLabel>
                        </TableCell>
                      ))}
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          color: "#FFFFFF",
                          bgcolor: "#0F3D5E",
                          py: 1.5,
                        }}
                      >
                        Edit
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {sortedMembers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            No matching members found.
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      sortedMembers
                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        .map((m, rowIdx) => {
                          const currentAvg = getOverallAvg(m);
                          const isEditing = editingUid === m.uid;
                          const renderAreaCell = (trackId) => {
                            const st = m?.topicStats?.[trackId];
                            if (!st || !st.attempts) {
                              return (
                                <Typography variant="caption" color="text.disabled">
                                  —
                                </Typography>
                              );
                            }
                            return (
                              <Stack spacing={0.25}>
                                <Typography variant="body2" fontWeight={700} color="primary.main">
                                  {st.averageScore}%{" "}
                                  <Typography
                                    component="span"
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    ({st.attempts}x)
                                  </Typography>
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  <Box component="span" sx={{ color: "#2E7D32", fontWeight: 700 }}>
                                    H:{st.highScore}%
                                  </Box>{" "}
                                  /{" "}
                                  <Box component="span" sx={{ color: "#D32F2F", fontWeight: 700 }}>
                                    L:{st.lowScore}%
                                  </Box>
                                </Typography>
                              </Stack>
                            );
                          };

                          return (
                            <TableRow
                              key={m.uid}
                              hover
                              sx={{
                                bgcolor: rowIdx % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
                                "&:hover": { bgcolor: "rgba(15, 61, 94, 0.05) !important" },
                              }}
                            >
                              <TableCell sx={{ whiteSpace: "nowrap" }}>
                                {isEditing ? (
                                  <TextField
                                    size="small"
                                    value={editForm.fullName}
                                    onChange={(e) =>
                                      setEditForm((prev) => ({
                                        ...prev,
                                        fullName: e.target.value,
                                      }))
                                    }
                                    sx={{ minWidth: 150 }}
                                  />
                                ) : (
                                  <Typography variant="body2" fontWeight={700}>
                                    {m.fullName || m.displayName || "Member"}
                                  </Typography>
                                )}
                              </TableCell>
                              <TableCell>
                                {isEditing ? (
                                  <TextField
                                    size="small"
                                    value={editForm.email}
                                    onChange={(e) =>
                                      setEditForm((prev) => ({ ...prev, email: e.target.value }))
                                    }
                                    sx={{ minWidth: 180 }}
                                  />
                                ) : (
                                  <Typography variant="body2" color="text.secondary">
                                    {m.email || "—"}
                                  </Typography>
                                )}
                              </TableCell>
                              <TableCell sx={{ whiteSpace: "nowrap" }}>
                                {isEditing ? (
                                  <Select
                                    size="small"
                                    value={editForm.role}
                                    onChange={(e) =>
                                      setEditForm((prev) => ({ ...prev, role: e.target.value }))
                                    }
                                  >
                                    {["Admin", "Member"].map((roleOpt) => (
                                      <MenuItem key={roleOpt} value={roleOpt}>
                                        {roleOpt}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                ) : (
                                  <Chip
                                    size="small"
                                    label={m.role || "Member"}
                                    color={m.role === "Admin" ? "secondary" : "default"}
                                    variant="outlined"
                                    sx={{ fontWeight: 600 }}
                                  />
                                )}
                              </TableCell>
                              <TableCell>{renderAreaCell("dna")}</TableCell>
                              <TableCell>{renderAreaCell("dot")}</TableCell>
                              <TableCell>{renderAreaCell("drug-alcohol")}</TableCell>
                              <TableCell>{renderAreaCell("non-job")}</TableCell>
                              <TableCell>
                                {currentAvg >= 0 ? (
                                  <Chip
                                    size="small"
                                    label={`${currentAvg}%`}
                                    color={currentAvg >= 80 ? "secondary" : "primary"}
                                    sx={{ fontWeight: 700 }}
                                  />
                                ) : (
                                  "—"
                                )}
                              </TableCell>
                              <TableCell sx={{ whiteSpace: "nowrap" }}>
                                {isEditing ? (
                                  <Stack direction="row" spacing={0.5}>
                                    <Tooltip title="Save">
                                      <IconButton
                                        size="small"
                                        color="secondary"
                                        onClick={() => handleSaveEdit(m)}
                                      >
                                        <SaveIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Cancel">
                                      <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => setEditingUid(null)}
                                      >
                                        <CloseIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  </Stack>
                                ) : (
                                  <Tooltip title="Edit Member">
                                    <IconButton
                                      size="small"
                                      color="primary"
                                      onClick={() => handleStartEdit(m)}
                                    >
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                )}
                              </TableCell>
                            </TableRow>
                          );
                        })
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems="center"
                spacing={2}
                sx={{ pt: 2, mt: 1, borderTop: "1px solid", borderColor: "divider" }}
              >
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Page {sortedMembers.length === 0 ? 0 : page + 1} of{" "}
                  {Math.max(1, Math.ceil(sortedMembers.length / rowsPerPage))}
                </Typography>
                <Pagination
                  color="primary"
                  shape="rounded"
                  count={Math.max(1, Math.ceil(sortedMembers.length / rowsPerPage))}
                  page={page + 1}
                  onChange={(_, value) => setPage(value - 1)}
                  showFirstButton
                  showLastButton
                />
              </Stack>
            </Paper>
          )}

          {/* TAB 2: DIRECTORY PROVIDERS */}
          {activeTab === 2 && (
            <Paper
              elevation={1}
              sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", sm: "center" }}
                spacing={2}
                sx={{ mb: 2.5 }}
              >
                <Typography variant="h6" fontWeight={700} color="primary.main">
                  Directory Providers ({filteredProviders.length} of {providers.length})
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                  <TextField
                    size="small"
                    label="Filter by provider, service, or state"
                    value={providerFilter}
                    onChange={(e) => setProviderFilter(e.target.value)}
                    sx={{ minWidth: { sm: 260 } }}
                  />
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => navigate("/add-provider")}
                  >
                    + Add Provider
                  </Button>
                </Stack>
              </Stack>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>Service</TableCell>
                      <TableCell>Clinic / Provider</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell>Phone</TableCell>
                      <TableCell>State</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredProviders.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>{row.id}</TableCell>
                        <TableCell>
                          <Chip label={row.service} size="small" variant="outlined" />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {row.provider}
                          </Typography>
                          {row.address && (
                            <Typography variant="caption" color="text.secondary" display="block">
                              {row.address}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {row.notes || "—"}
                          </Typography>
                        </TableCell>
                        <TableCell>{row.phone}</TableCell>
                        <TableCell>
                          <Chip label={row.state} size="small" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          )}

          {/* TAB 3: LMS & SCENARIOS INVENTORY */}
          {activeTab === 3 && (
            <Paper
              elevation={1}
              sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
            >
              <Typography variant="h6" fontWeight={700} color="primary.main" gutterBottom>
                Pro LMS Curriculum &amp; Scenarios Inventory
              </Typography>
              <TableContainer component={Paper} variant="outlined" sx={{ mt: 2 }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Certification Track</TableCell>
                      <TableCell>Lessons</TableCell>
                      <TableCell>Quiz Questions</TableCell>
                      <TableCell>Linked Scenarios</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {LMS_TRACK_SUMMARY.map((row) => (
                      <TableRow key={row.track}>
                        <TableCell>
                          <Typography variant="body2" fontWeight={700}>
                            {row.track}
                          </Typography>
                        </TableCell>
                        <TableCell>{row.lessons}</TableCell>
                        <TableCell>{row.quizzes}</TableCell>
                        <TableCell>{row.scenarios}</TableCell>
                        <TableCell>
                          <Chip label={row.status} size="small" color="secondary" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          )}

          {/* TAB 4: ADMIN ACCESS */}
          {activeTab === 4 && (
            <Paper
              elevation={1}
              sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2 }}
            >
              <Typography variant="h6" fontWeight={700} color="primary.main" gutterBottom>
                Authorized Administrator Accounts
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Only authenticated Firebase users whose verified email matches this allowlist can
                access <code>/admin</code>.
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Stack spacing={1.25} sx={{ mb: 3 }}>
                {ADMIN_EMAILS.map((email) => (
                  <Stack key={email} direction="row" spacing={1.25} alignItems="center">
                    <CheckCircleIcon color="secondary" fontSize="small" />
                    <Typography variant="body2" fontWeight={600}>
                      {email}
                    </Typography>
                    {user.email?.toLowerCase() === email && (
                      <Chip label="Current Session" size="small" color="primary" />
                    )}
                  </Stack>
                ))}
              </Stack>
              <Alert severity="info">
                Current Firebase UID: <code>{user.uid}</code> &bull; Project:{" "}
                <code>selspittswebapp</code>
              </Alert>
            </Paper>
          )}

          {/* TAB 5: PROVIDER FORM */}
          {activeTab === 5 && (
            <AddProviderPage embedded user={user} onProviderAdded={onProviderAdded} />
          )}
        </Box>
      </Box>
    </Box>
  );
}

AdminDashboard.propTypes = {
  user: PropTypes.shape({
    uid: PropTypes.string,
    email: PropTypes.string,
    displayName: PropTypes.string,
    photoURL: PropTypes.string,
  }).isRequired,
  providers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      service: PropTypes.string.isRequired,
      provider: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
      state: PropTypes.string.isRequired,
    })
  ).isRequired,
  onProviderAdded: PropTypes.func,
  onSignOut: PropTypes.func.isRequired,
};

AdminDashboard.defaultProps = {
  onProviderAdded: null,
};
