import React, { useState, useMemo, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
  Grid,
  Card,
  CardContent,
  CardActions,
  Tooltip,
  IconButton,
  InputAdornment,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Alert,
  Avatar,
  useMediaQuery,
} from "@mui/material";
import {
  Search as SearchIcon,
  Map as MapIcon,
  LocationOn as LocationOnIcon,
  VerifiedUser as VerifiedUserIcon,
  School as SchoolIcon,
  MenuBook as MenuBookIcon,
  Phone as PhoneIcon,
  FilterList as FilterListIcon,
  Clear as ClearIcon,
  Menu as MenuIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  Biotech as BiotechIcon,
  LocalShipping as LocalShippingIcon,
  Science as ScienceIcon,
  PersonOutline as PersonOutlineIcon,
  LockOutlined as LockOutlinedIcon,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
  Logout as LogoutIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
} from "@mui/icons-material";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider, githubProvider } from "./firebase";
import TestingServicesAccordion from "components/TestingServicesAccordion";
import AuthPage from "components/AuthPage";
import MembersPortal from "pages/MembersPortal";
import AdminDashboard from "admin/AdminDashboard";
import { isAdminUser } from "admin/adminConfig";
import { getScenarioRoutes } from "routes/scenarioRoutes";
import AddProviderPage from "pages/AddProviderPage";
import { fetchAllProviders, loadCustomProviders } from "data/providerStore";

// ---------------------------------------------------------------------------
// Material Design Theme Configuration for Sels Pitts, LLC
// ---------------------------------------------------------------------------
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0F3D5E", // Deep clinical/trust navy
      light: "#3B678B",
      dark: "#061D30",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#00796B", // Medical/laboratory teal
      light: "#48A999",
      dark: "#004C40",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F4F6F9",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A2027",
      secondary: "#4A5568",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingLeft: 18,
          paddingRight: 18,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        elevation1: {
          boxShadow: "0px 2px 8px rgba(15, 61, 94, 0.06)",
        },
        elevation2: {
          boxShadow: "0px 4px 16px rgba(15, 61, 94, 0.08)",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: "#EDF2F7",
          color: "#0F3D5E",
          fontWeight: 700,
          fontSize: "0.875rem",
        },
      },
    },
  },
});

// ---------------------------------------------------------------------------
// Service Categories & Sample Directory Dataset
// ---------------------------------------------------------------------------
const SERVICE_CATEGORIES = [
  "All Services",
  "DNA Testing",
  "DOT Collection",
  "Drug and Alcohol Testing",
  "Non-Job Related Drug and Alcohol Testing",
];

export const INITIAL_DIRECTORY_DATA = [
  {
    id: 34,
    service: "Drug and Alcohol Testing",
    provider: "Last Frontier Industrial & Aviation Testing",
    city: "Anchorage",
    phone: "(907) 555-0135",
    state: "Alaska",
    notes: "Remote-site DOT drug screens, breath alcohol testing, and federal chain of custody.",
  },
  {
    id: 19,
    service: "DNA Testing",
    provider: "Natural State Paternity & Legal Labs",
    city: "Little Rock",
    phone: "(501) 555-0158",
    state: "Arkansas",
    notes: "Child support DNA testing, grandparentage analysis, and court-ready documentation.",
  },
  {
    id: 15,
    service: "DNA Testing",
    provider: "Constitution State DNA Diagnostics",
    city: "Hartford",
    phone: "(860) 555-0163",
    state: "Connecticut",
    notes: "Legal kinship testing, estate inheritance verification, and witnessed buccal swabs.",
  },
  {
    id: 31,
    service: "DNA Testing",
    provider: "First State Paternity & Forensic Lab",
    city: "Wilmington",
    phone: "(302) 555-0121",
    state: "Delaware",
    notes: "Legal paternity, estate inheritance DNA verification, and notary-witnessed swabs.",
  },
  {
    id: 8,
    service: "Non-Job Related Drug and Alcohol Testing",
    provider: "ClearPath Private Testing Clinic",
    city: "Miami",
    phone: "(305) 555-0155",
    state: "Florida",
    notes: "Walk-in personal, probation, and legal custody testing without employer order.",
  },
  {
    id: 9,
    service: "DOT Collection",
    provider: "Sunshine State DOT & Maritime Collectors",
    city: "Tampa",
    phone: "(813) 555-0127",
    state: "Florida",
    notes: "USCG and DOT-compliant specimen collection and chain-of-custody documentation.",
  },
  {
    id: 4,
    service: "Non-Job Related Drug and Alcohol Testing",
    provider: "Confidential Personal Lab Services",
    city: "Atlanta",
    phone: "(404) 555-0176",
    state: "Georgia",
    notes: "Court-admissible, family, and personal confidential toxicology panels.",
  },
  {
    id: 7,
    service: "Drug and Alcohol Testing",
    provider: "Peachtree Corporate Toxicology",
    city: "Atlanta",
    phone: "(404) 555-0181",
    state: "Georgia",
    notes: "Pre-employment urine, hair follicle, and breath alcohol testing.",
  },
  {
    id: 26,
    service: "Drug and Alcohol Testing",
    provider: "Aloha Maritime & Aviation Screening",
    city: "Honolulu",
    phone: "(808) 555-0138",
    state: "Hawaii",
    notes: "FAA and DOT drug and alcohol testing, hair follicle panels, and mobile dispatch.",
  },
  {
    id: 24,
    service: "Drug and Alcohol Testing",
    provider: "Gem State Workplace & Court Screening",
    city: "Boise",
    phone: "(208) 555-0116",
    state: "Idaho",
    notes: "Pre-employment drug screening, probation substance monitoring, and MRO services.",
  },
  {
    id: 2,
    service: "DOT Collection",
    provider: "Heartland Compliance & DOT Testing Center",
    city: "Chicago",
    phone: "(312) 555-0192",
    state: "Illinois",
    notes: "FMCSA, FAA, and FTA certified urine & breath alcohol collectors.",
  },
  {
    id: 1,
    service: "DNA Testing",
    provider: "Midwest Forensic & Paternity Diagnostics",
    city: "Chicago",
    phone: "(312) 555-0148",
    state: "Illinois",
    notes: "AABB-accredited legal & informational chain-of-custody DNA collection.",
  },
  {
    id: 11,
    service: "Non-Job Related Drug and Alcohol Testing",
    provider: "Prairie State Individual Wellness & Lab",
    city: "Naperville",
    phone: "(630) 555-0141",
    state: "Illinois",
    notes: "Private individual panels with rapid screening and lab confirmation options.",
  },
  {
    id: 17,
    service: "DNA Testing",
    provider: "Hawkeye Forensic & Lineage Services",
    city: "Des Moines",
    phone: "(515) 555-0132",
    state: "Iowa",
    notes: "USCIS immigration DNA petitions, prenatal paternity, and accredited sample transfers.",
  },
  {
    id: 21,
    service: "DNA Testing",
    provider: "Sunflower Legal & Immigration DNA",
    city: "Wichita",
    phone: "(316) 555-0184",
    state: "Kansas",
    notes: "Embassy-coordinated immigration DNA, legal maternity/paternity, and mobile collection.",
  },
  {
    id: 13,
    service: "DNA Testing",
    provider: "Bluegrass Legal Genetics & Forensics",
    city: "Louisville",
    phone: "(502) 555-0141",
    state: "Kentucky",
    notes: "Court-admissible paternity, sibling, and immigration DNA chain of custody.",
  },
  {
    id: 28,
    service: "Drug and Alcohol Testing",
    provider: "Pine Tree Occupational & Marine Testing",
    city: "Portland",
    phone: "(207) 555-0144",
    state: "Maine",
    notes: "USCG and DOT compliance screens, breath alcohol verification, and MRO review.",
  },
  {
    id: 20,
    service: "Drug and Alcohol Testing",
    provider: "Magnolia Mobile Drug & Alcohol Testing",
    city: "Jackson",
    phone: "(601) 555-0125",
    state: "Mississippi",
    notes: "On-site commercial driver screening, EtG alcohol testing, and rapid lab dispatch.",
  },
  {
    id: 29,
    service: "DNA Testing",
    provider: "Big Sky Legal Genetics & Lineage",
    city: "Billings",
    phone: "(406) 555-0189",
    state: "Montana",
    notes: "Court-admissible paternity, family law DNA profiling, and mobile sample collection.",
  },
  {
    id: 23,
    service: "DNA Testing",
    provider: "Cornhusker Forensic & Kinship Lab",
    city: "Omaha",
    phone: "(402) 555-0191",
    state: "Nebraska",
    notes: "Legal avuncular and sibling DNA profiling, notary-witnessed swabs, and lab transfers.",
  },
  {
    id: 18,
    service: "Drug and Alcohol Testing",
    provider: "Silver State Compliance & Screening",
    city: "Las Vegas",
    phone: "(702) 555-0173",
    state: "Nevada",
    notes: "Random consortium drug pools, hair follicle testing, and court-ordered monitoring.",
  },
  {
    id: 27,
    service: "DNA Testing",
    provider: "Granite State Accredited Forensics",
    city: "Manchester",
    phone: "(603) 555-0177",
    state: "New Hampshire",
    notes: "Legal relationship verification, immigration DNA kits, and certified specimen custody.",
  },
  {
    id: 12,
    service: "Drug and Alcohol Testing",
    provider: "Tri-State Workforce Screening Partners",
    city: "Jersey City",
    phone: "(201) 555-0168",
    state: "New Jersey",
    notes: "Full-service corporate drug-free workplace testing and consortium management.",
  },
  {
    id: 22,
    service: "Drug and Alcohol Testing",
    provider: "Land of Enchantment Safety & Toxicology",
    city: "Albuquerque",
    phone: "(505) 555-0147",
    state: "New Mexico",
    notes: "DOT compliance drug panels, breathalyzer verification, and certified specimen sealing.",
  },
  {
    id: 33,
    service: "DNA Testing",
    provider: "Peace Garden Accredited DNA Services",
    city: "Fargo",
    phone: "(701) 555-0162",
    state: "North Dakota",
    notes: "Legal kinship analysis, immigration DNA petitions, and accredited lab transfers.",
  },
  {
    id: 10,
    service: "DNA Testing",
    provider: "Buckeye Genetic Chain-of-Custody Lab",
    city: "Cleveland",
    phone: "(216) 555-0190",
    state: "Ohio",
    notes: "Observed buccal swab collection with tamper-evident forensic sealing.",
  },
  {
    id: 5,
    service: "DOT Collection",
    provider: "Great Lakes Transport Screening Hub",
    city: "Columbus",
    phone: "(614) 555-0119",
    state: "Ohio",
    notes: "24/7 post-accident and random DOT collection facility.",
  },
  {
    id: 14,
    service: "Drug and Alcohol Testing",
    provider: "Sooner State Occupational Screening",
    city: "Oklahoma City",
    phone: "(405) 555-0182",
    state: "Oklahoma",
    notes: "DOT urine drug testing, breath alcohol analysis, and federal chain of custody.",
  },
  {
    id: 30,
    service: "Drug and Alcohol Testing",
    provider: "Ocean State Compliance & Toxicology",
    city: "Providence",
    phone: "(401) 555-0153",
    state: "Rhode Island",
    notes: "Pre-employment drug panels, court-mandated EtG monitoring, and chain of custody.",
  },
  {
    id: 32,
    service: "Drug and Alcohol Testing",
    provider: "Mount Rushmore Safety & Screening",
    city: "Sioux Falls",
    phone: "(605) 555-0196",
    state: "South Dakota",
    notes: "Commercial fleet DOT testing, random consortium pools, and post-accident dispatch.",
  },
  {
    id: 3,
    service: "Drug and Alcohol Testing",
    provider: "Apex Occupational Health & Screening",
    city: "Dallas",
    phone: "(469) 555-0134",
    state: "Texas",
    notes: "5-panel and 10-panel workplace screenings with MRO verification.",
  },
  {
    id: 6,
    service: "DNA Testing",
    provider: "Lone Star Lineage & Legal DNA",
    city: "Houston",
    phone: "(713) 555-0163",
    state: "Texas",
    notes: "Immigration, court-ordered paternity, and sibling DNA chain of custody.",
  },
  {
    id: 16,
    service: "Drug and Alcohol Testing",
    provider: "Beehive Workplace & Legal Toxicology",
    city: "Salt Lake City",
    phone: "(801) 555-0194",
    state: "Utah",
    notes: "Pre-employment 10-panel drug screens, MRO review, and post-accident testing.",
  },
  {
    id: 35,
    service: "DNA Testing",
    provider: "Green Mountain Legal & Kinship Lab",
    city: "Burlington",
    phone: "(802) 555-0178",
    state: "Vermont",
    notes: "Court-ready paternity documentation, sibling verification, and witnessed collection.",
  },
  {
    id: 25,
    service: "DNA Testing",
    provider: "Mountain State Legal DNA Services",
    city: "Charleston",
    phone: "(304) 555-0169",
    state: "West Virginia",
    notes:
      "Court-ordered paternity testing, inheritance verification, and accredited chain of custody.",
  },
  {
    id: 36,
    service: "Drug and Alcohol Testing",
    provider: "Equality State Energy & Fleet Screening",
    city: "Cheyenne",
    phone: "(307) 555-0114",
    state: "Wyoming",
    notes: "Oilfield and DOT compliance drug testing, hair follicle panels, and MRO review.",
  },
];

// Helper to map service type to subtle color & icon styling
const getServiceBadgeProps = (service) => {
  switch (service) {
    case "DNA Testing":
      return {
        color: "primary",
        icon: <BiotechIcon fontSize="small" />,
      };
    case "DOT Collection":
      return {
        color: "secondary",
        icon: <LocalShippingIcon fontSize="small" />,
      };
    case "Drug and Alcohol Testing":
      return {
        color: "info",
        icon: <ScienceIcon fontSize="small" />,
      };
    case "Non-Job Related Drug and Alcohol Testing":
      return {
        color: "default",
        icon: <PersonOutlineIcon fontSize="small" />,
      };
    default:
      return {
        color: "default",
        icon: null,
      };
  }
};

// ---------------------------------------------------------------------------
// Main Application Component
// ---------------------------------------------------------------------------
export default function App() {
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation & Modal States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login"); // 'login' | 'free' | 'pro'
  const [selectedProviderModal, setSelectedProviderModal] = useState(null);
  const [expandedAccordion, setExpandedAccordion] = useState(null);

  const CATEGORY_TO_ACCORDION_ID = {
    "DNA Testing": "dna-testing",
    "DOT Collection": "dot-collection",
    "Drug and Alcohol Testing": "drug-alcohol-testing",
    "Non-Job Related Drug and Alcohol Testing": "non-job-related-testing",
  };

  const handleOpenAccordionCategory = (category) => {
    const targetId = CATEGORY_TO_ACCORDION_ID[category];
    if (!targetId) return;
    setExpandedAccordion(targetId);
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  // Firebase Auth States
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  // Directory Providers state (initial + member/admin additions)
  const [providers, setProviders] = useState(() => [
    ...INITIAL_DIRECTORY_DATA,
    ...loadCustomProviders(),
  ]);

  useEffect(() => {
    fetchAllProviders(INITIAL_DIRECTORY_DATA).then((all) => {
      if (Array.isArray(all) && all.length > 0) {
        setProviders(all);
      }
    });
  }, []);

  // Directory Filter & Sort States
  const [selectedService, setSelectedService] = useState("");
  const [selectedState, setSelectedState] = useState("All States");
  const [providerSearch, setProviderSearch] = useState("");
  const [orderBy, setOrderBy] = useState("service");
  const [orderDirection, setOrderDirection] = useState("asc");

  // Derive unique states dynamically from dataset
  const availableStates = useMemo(() => {
    const uniqueStates = Array.from(new Set(providers.map((item) => item.state))).sort();
    return ["All States", ...uniqueStates];
  }, [providers]);

  // Handle column sorting
  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && orderDirection === "asc";
    setOrderDirection(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  // Reset all directory filters
  const handleClearFilters = () => {
    setSelectedService("");
    setSelectedState("All States");
    setProviderSearch("");
  };

  const hasActiveFilters =
    selectedService !== "" || selectedState !== "All States" || providerSearch.trim() !== "";

  // Filtered and sorted rows
  const filteredProviders = useMemo(() => {
    if (!hasActiveFilters) {
      return [];
    }

    return providers
      .filter((row) => {
        const matchesService =
          selectedService === "" ||
          selectedService === "All Services" ||
          row.service === selectedService;
        const matchesState = selectedState === "All States" || row.state === selectedState;
        const matchesSearch =
          providerSearch.trim() === "" ||
          row.provider.toLowerCase().includes(providerSearch.toLowerCase()) ||
          row.phone.includes(providerSearch.trim());

        return matchesService && matchesState && matchesSearch;
      })
      .sort((a, b) => {
        const valA = (a[orderBy] || "").toLowerCase();
        const valB = (b[orderBy] || "").toLowerCase();
        if (valA < valB) return orderDirection === "asc" ? -1 : 1;
        if (valA > valB) return orderDirection === "asc" ? 1 : -1;
        return 0;
      });
  }, [
    providers,
    hasActiveFilters,
    selectedService,
    selectedState,
    providerSearch,
    orderBy,
    orderDirection,
  ]);

  // Smooth scroll helper
  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const goToDirectory = () => {
    setMobileMenuOpen(false);
    navigate("/directory");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToHomeSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      scrollToSection(sectionId);
    }
  };

  useEffect(() => {
    if (location.pathname === "/" && location.state?.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 50);
    }
  }, [location]);

  const openPortalDialog = (mode) => {
    setAuthTab(mode);
    setAuthError("");
    setAuthDialogOpen(true);
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      if (isSignUpMode) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      setEmail("");
      setPassword("");
      setAuthDialogOpen(false);
    } catch (err) {
      setAuthError(err.message.replace("Firebase: ", ""));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider) => {
    setAuthError("");
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, provider);
      setAuthDialogOpen(false);
    } catch (err) {
      setAuthError(err.message.replace("Firebase: ", ""));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* =================================================================
            1. HEADER / APPBAR
        ================================================================== */}
        <AppBar
          position="sticky"
          color="default"
          elevation={1}
          sx={{
            backgroundColor: "rgba(255, 255, 255, 0.96)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ justifyContent: "space-between", py: 0.5 }}>
              {/* Brand Identity */}
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }}
                onClick={() => {
                  navigate("/");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(15,61,94,0.25)",
                  }}
                >
                  <VerifiedUserIcon />
                </Box>
                <Box>
                  <Typography
                    variant="h6"
                    component="div"
                    sx={{ color: "primary.main", lineHeight: 1.15, fontWeight: 800 }}
                  >
                    Sels Pitts, LLC
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", display: "block", fontWeight: 500 }}
                  >
                    Chain of Custody &amp; Testing LMS
                  </Typography>
                </Box>
              </Box>

              {/* Desktop Navigation Links */}
              {!isMobile ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <Button color="inherit" onClick={goToDirectory} sx={{ color: "text.primary" }}>
                    Find Services
                  </Button>
                  <Button
                    color="inherit"
                    onClick={() => goToHomeSection("lms-tiers")}
                    sx={{ color: "text.primary" }}
                  >
                    Free Guides
                  </Button>
                  <Button
                    color="inherit"
                    onClick={() => goToHomeSection("lms-tiers")}
                    sx={{ color: "text.primary" }}
                  >
                    Pro LMS Training
                  </Button>
                  <Divider orientation="vertical" flexItem sx={{ mx: 1, my: 1 }} />
                  {currentUser ? (
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar
                        src={currentUser.photoURL || undefined}
                        alt={currentUser.displayName || currentUser.email || "User"}
                        sx={{ width: 30, height: 30, bgcolor: "primary.main", fontSize: "0.85rem" }}
                      >
                        {(currentUser.displayName || currentUser.email || "U")[0].toUpperCase()}
                      </Avatar>
                      <Typography variant="body2" fontWeight={600} color="text.primary">
                        {currentUser.displayName || currentUser.email}
                      </Typography>
                      {isAdminUser(currentUser) && (
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                          startIcon={<AdminPanelSettingsIcon fontSize="small" />}
                          onClick={() => navigate("/admin")}
                        >
                          Admin
                        </Button>
                      )}
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => navigate("/members")}
                      >
                        Members Portal
                      </Button>
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        startIcon={<LogoutIcon fontSize="small" />}
                        onClick={handleSignOut}
                      >
                        Sign Out
                      </Button>
                    </Stack>
                  ) : (
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<LockOutlinedIcon fontSize="small" />}
                        onClick={() => navigate("/login")}
                      >
                        Login
                      </Button>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => navigate("/register")}
                      >
                        Register
                      </Button>
                    </Stack>
                  )}
                </Stack>
              ) : (
                <IconButton
                  edge="end"
                  color="primary"
                  aria-label="Open navigation menu"
                  onClick={() => setMobileMenuOpen(true)}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Toolbar>
          </Container>
        </AppBar>

        {/* Mobile Navigation Drawer */}
        <Drawer anchor="right" open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
          <Box sx={{ width: 260, p: 2 }} role="presentation">
            <Typography variant="h6" sx={{ color: "primary.main", mb: 1, px: 1 }}>
              Sels Pitts, LLC
            </Typography>
            <Divider sx={{ mb: 1 }} />
            <List>
              <ListItem disablePadding>
                <ListItemButton onClick={goToDirectory}>
                  <ListItemText primary="Find Services" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => goToHomeSection("lms-tiers")}>
                  <ListItemText primary="Free Guides" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => goToHomeSection("lms-tiers")}>
                  <ListItemText primary="Pro LMS Training" />
                </ListItemButton>
              </ListItem>
            </List>
            <Divider sx={{ my: 1.5 }} />
            {currentUser ? (
              <Stack spacing={1}>
                <Typography variant="body2" fontWeight={600} color="text.primary" sx={{ px: 1 }}>
                  {currentUser.displayName || currentUser.email}
                </Typography>
                {isAdminUser(currentUser) && (
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    startIcon={<AdminPanelSettingsIcon />}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate("/admin");
                    }}
                  >
                    Admin Dashboard
                  </Button>
                )}
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/members");
                  }}
                >
                  Members Portal
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  startIcon={<LogoutIcon />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleSignOut();
                  }}
                >
                  Sign Out
                </Button>
              </Stack>
            ) : (
              <Stack spacing={1}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  startIcon={<LockOutlinedIcon />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/login");
                  }}
                >
                  Portal Login
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/register");
                  }}
                >
                  Register
                </Button>
              </Stack>
            )}
          </Box>
        </Drawer>

        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* =================================================================
                    2. HERO SECTION (83-Character Public Tagline)
                ================================================================== */}
                <Box
                  sx={{
                    background: "linear-gradient(135deg, #0F3D5E 0%, #16537E 55%, #00695C 100%)",
                    color: "common.white",
                    py: { xs: 6, md: 9 },
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                      <Grid item xs={12} md={8}>
                        <Chip
                          label="Chain of Custody Services Lookup"
                          size="small"
                          sx={{
                            mb: 2.5,
                            bgcolor: "rgba(255, 255, 255, 0.16)",
                            color: "#FFFFFF",
                            fontWeight: 600,
                            backdropFilter: "blur(4px)",
                          }}
                        />
                        {/* Exact 83-Character Tagline */}
                        <Typography
                          variant="h1"
                          sx={{
                            fontSize: { xs: "1.85rem", sm: "2.4rem", md: "2.85rem" },
                            lineHeight: 1.2,
                            mb: 2.5,
                          }}
                        >
                          Discover Chain of Custody Services: Free Testing Lookup And Paid LMS
                          Resources for Professionals Continuing Education.
                        </Typography>

                        <Typography
                          variant="h6"
                          component="p"
                          sx={{
                            fontWeight: 400,
                            color: "rgba(255, 255, 255, 0.9)",
                            fontSize: { xs: "1rem", md: "1.15rem" },
                            lineHeight: 1.6,
                            mb: 4,
                            maxWidth: 720,
                          }}
                        >
                          Locate verified providers for DNA testing, DOT collections, workplace
                          urine drug and alcohol screenings, and private non-job-related
                          tests—backed by free step-by-step preparation guides for individuals and
                          comprehensive paid LMS certification &amp; compliance tools for
                          professionals.
                        </Typography>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                          <Button
                            variant="contained"
                            size="large"
                            onClick={goToDirectory}
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                              bgcolor: "#FFFFFF",
                              color: "primary.main",
                              "&:hover": {
                                bgcolor: "#F0F4F8",
                              },
                            }}
                          >
                            Browse Testing Directory
                          </Button>
                          <Button
                            variant="outlined"
                            size="large"
                            onClick={() => scrollToSection("lms-tiers")}
                            sx={{
                              borderColor: "rgba(255, 255, 255, 0.7)",
                              color: "#FFFFFF",
                              "&:hover": {
                                borderColor: "#FFFFFF",
                                bgcolor: "rgba(255, 255, 255, 0.1)",
                              },
                            }}
                          >
                            Explore Free &amp; Paid LMS
                          </Button>
                        </Stack>
                      </Grid>

                      {/* Quick At-a-Glance Summary Card */}
                      <Grid item xs={12} md={4}>
                        <Paper
                          elevation={3}
                          sx={{
                            p: 3,
                            bgcolor: "rgba(255, 255, 255, 0.97)",
                            color: "text.primary",
                            borderRadius: 3,
                          }}
                        >
                          <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            color="primary.main"
                            gutterBottom
                          >
                            Available Testing Categories
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            Select any category below to find information on test in a category
                          </Typography>
                          <Stack spacing={1}>
                            {SERVICE_CATEGORIES.slice(1).map((category) => {
                              const badge = getServiceBadgeProps(category);
                              const accordionId = CATEGORY_TO_ACCORDION_ID[category];
                              return (
                                <Button
                                  key={category}
                                  fullWidth
                                  variant={
                                    expandedAccordion === accordionId ? "contained" : "outlined"
                                  }
                                  color="primary"
                                  size="small"
                                  startIcon={badge.icon}
                                  onClick={() => handleOpenAccordionCategory(category)}
                                  sx={{
                                    justifyContent: "flex-start",
                                    textAlign: "left",
                                    py: 1,
                                  }}
                                >
                                  {category}
                                </Button>
                              );
                            })}
                          </Stack>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Container>
                </Box>

                {/* =================================================================
                    4. TWO-CARD LMS TIER COMPARISON (FREE INDIVIDUAL vs. PAID PRO LMS)
                ================================================================== */}
                <Box
                  id="lms-tiers"
                  sx={{
                    bgcolor: "#EAEFF5",
                    py: { xs: 6, md: 8 },
                    borderTop: "1px solid",
                    borderColor: "divider",
                    scrollMarginTop: "72px",
                  }}
                >
                  <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 5 }}>
                      <Typography
                        variant="h2"
                        sx={{ fontSize: { xs: "1.6rem", md: "2.1rem" }, mb: 1.5 }}
                      >
                        One Platform for Public Access &amp; Professional Mastery
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        Need court-admissible Chain of Custody tests? Find tests, sites, and info
                        for individuals, collectors, DERs, and compliance facilities.
                      </Typography>
                    </Box>

                    <Grid container spacing={4} alignItems="stretch">
                      {/* Card 1: Free Individual Assistance & Guides */}
                      <Grid item xs={12} md={6}>
                        <Card
                          elevation={2}
                          sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            borderTop: "5px solid",
                            borderColor: "secondary.main",
                          }}
                        >
                          <CardContent sx={{ p: { xs: 3, md: 4 }, flexGrow: 1 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2,
                              }}
                            >
                              <Chip
                                icon={<MenuBookIcon fontSize="small" />}
                                label="FREE PUBLIC & INDIVIDUAL TIER"
                                color="secondary"
                                size="small"
                                sx={{ fontWeight: 700 }}
                              />
                              <Typography variant="h5" fontWeight={800} color="secondary.main">
                                $0 / Free
                              </Typography>
                            </Box>

                            <Typography variant="h5" gutterBottom>
                              Free Individual Assistance &amp; Guides
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                              Designed for individuals, donors, and families seeking clear guidance
                              on finding and completing chain-of-custody testing services without
                              confusion.
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Stack spacing={1.5}>
                              {[
                                "Full access to the searchable DNA, DOT, and Drug Testing directory",
                                "Step-by-step donor preparation & ID requirements checklists",
                                "Plain-language guides explaining DOT vs. Non-DOT & personal testing",
                                "Chain-of-custody overview so you know what happens to your specimen",
                              ].map((benefit) => (
                                <Box
                                  key={benefit}
                                  sx={{ display: "flex", alignItems: "flex-start", gap: 1.25 }}
                                >
                                  <CheckCircleOutlineIcon
                                    color="secondary"
                                    fontSize="small"
                                    sx={{ mt: 0.25 }}
                                  />
                                  <Typography variant="body2">{benefit}</Typography>
                                </Box>
                              ))}
                            </Stack>
                          </CardContent>

                          <CardActions sx={{ p: { xs: 3, md: 4 }, pt: 0 }}>
                            <Button
                              fullWidth
                              component="a"
                              href="/free-individual-guides.pdf"
                              download="Sels-Pitts-Free-Individual-Guides.pdf"
                              variant="outlined"
                              color="secondary"
                              size="large"
                            >
                              Access Free Individual Guides
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>

                      {/* Card 2: Paid LMS Training & Support Products */}
                      <Grid item xs={12} md={6}>
                        <Card
                          elevation={2}
                          sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            borderTop: "5px solid",
                            borderColor: "primary.main",
                          }}
                        >
                          <CardContent sx={{ p: { xs: 3, md: 4 }, flexGrow: 1 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2,
                              }}
                            >
                              <Chip
                                icon={<SchoolIcon fontSize="small" />}
                                label="PAID PRO LMS & RESOURCES"
                                color="primary"
                                size="small"
                                sx={{ fontWeight: 700 }}
                              />
                              <Typography variant="h5" fontWeight={800} color="primary.main">
                                $149.00 / Pro LMS
                              </Typography>
                            </Box>

                            <Typography variant="h5" gutterBottom>
                              Paid LMS Training &amp; Support Products
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                              Built for specimen collectors, Designated Employer Representatives
                              (DERs), and testing clinics needing structured courses, SOPs, and
                              support tools.
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Stack spacing={1.5}>
                              {[
                                "Self-paced LMS modules on 49 CFR Part 40 DOT & forensic DNA protocols",
                                "Downloadable chain-of-custody audit templates, forms, and SOP kits",
                                "Mock collection evaluations, collector refresher courses, and certificates",
                                "Priority compliance support products and facility onboarding resources",
                              ].map((benefit) => (
                                <Box
                                  key={benefit}
                                  sx={{ display: "flex", alignItems: "flex-start", gap: 1.25 }}
                                >
                                  <CheckCircleOutlineIcon
                                    color="primary"
                                    fontSize="small"
                                    sx={{ mt: 0.25 }}
                                  />
                                  <Typography variant="body2">{benefit}</Typography>
                                </Box>
                              ))}
                            </Stack>
                          </CardContent>

                          <CardActions sx={{ p: { xs: 3, md: 4 }, pt: 0 }}>
                            <Button
                              fullWidth
                              variant="contained"
                              color="primary"
                              size="large"
                              onClick={() => openPortalDialog("pro")}
                            >
                              Explore Pro LMS &amp; Support Products
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    </Grid>
                  </Container>
                </Box>
                <TestingServicesAccordion
                  expandedCategory={expandedAccordion}
                  onToggleCategory={(id) =>
                    setExpandedAccordion((prev) => (prev === id ? null : id))
                  }
                />
              </>
            }
          />
          <Route
            path="/directory"
            element={
              <Container
                id="service-directory"
                maxWidth="lg"
                sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: "72px" }}
              >
                <Box sx={{ mb: 2 }}>
                  <Button
                    variant="text"
                    color="primary"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => {
                      navigate("/");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Back to Home
                  </Button>
                </Box>
                <Box sx={{ mb: 3.5 }}>
                  <Typography variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2.1rem" }, mb: 1 }}>
                    Chain of Custody Service Directory
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Search and filter testing locations across the country. No account is required
                    to look up service providers or access individual preparation checklists.
                  </Typography>
                </Box>

                {/* Filter & Search Control Bar */}
                <Paper
                  elevation={1}
                  sx={{ p: { xs: 2, md: 3 }, mb: 3, border: "1px solid", borderColor: "divider" }}
                >
                  <Grid container spacing={2} alignItems="center">
                    {/* Search by Provider Name */}
                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Search Provider Name or Phone"
                        placeholder="e.g., Heartland, Forensic, (312)..."
                        value={providerSearch}
                        onChange={(e) => setProviderSearch(e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon color="action" fontSize="small" />
                            </InputAdornment>
                          ),
                          endAdornment: providerSearch ? (
                            <InputAdornment position="end">
                              <IconButton
                                size="small"
                                aria-label="Clear search"
                                onClick={() => setProviderSearch("")}
                              >
                                <ClearIcon fontSize="small" />
                              </IconButton>
                            </InputAdornment>
                          ) : null,
                        }}
                      />
                    </Grid>

                    {/* Filter by Service Desired Dropdown */}
                    <Grid item xs={12} sm={6} md={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel id="service-filter-label">Service Desired</InputLabel>
                        <Select
                          labelId="service-filter-label"
                          value={selectedService}
                          label="Service Desired"
                          onChange={(e) => setSelectedService(e.target.value)}
                        >
                          {SERVICE_CATEGORIES.map((service) => (
                            <MenuItem key={service} value={service}>
                              {service}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    {/* Filter by State Dropdown */}
                    <Grid item xs={12} sm={6} md={2.5}>
                      <FormControl fullWidth size="small">
                        <InputLabel id="state-filter-label">State</InputLabel>
                        <Select
                          labelId="state-filter-label"
                          value={selectedState}
                          label="State"
                          onChange={(e) => setSelectedState(e.target.value)}
                        >
                          {availableStates.map((st) => (
                            <MenuItem key={st} value={st}>
                              {st}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    {/* Reset Filters Button */}
                    <Grid item xs={12} md={1.5}>
                      <Button
                        fullWidth
                        variant="outlined"
                        color="secondary"
                        disabled={!hasActiveFilters}
                        onClick={handleClearFilters}
                        startIcon={<ClearIcon fontSize="small" />}
                        sx={{ height: 40 }}
                      >
                        Reset
                      </Button>
                    </Grid>
                  </Grid>

                  {/* Quick Service Filter Chips */}
                  <Box
                    sx={{
                      mt: 2.5,
                      pt: 2,
                      borderTop: "1px solid",
                      borderColor: "divider",
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{ display: "flex", alignItems: "center", mr: 1, color: "text.secondary" }}
                    >
                      <FilterListIcon fontSize="small" sx={{ mr: 0.5 }} />
                      <Typography variant="caption" fontWeight={600}>
                        Quick Filter:
                      </Typography>
                    </Box>
                    {SERVICE_CATEGORIES.map((service) => {
                      const isSelected = selectedService === service;
                      return (
                        <Chip
                          key={service}
                          label={service}
                          size="small"
                          clickable
                          color={isSelected ? "primary" : "default"}
                          variant={isSelected ? "filled" : "outlined"}
                          onClick={() => setSelectedService(service)}
                        />
                      );
                    })}
                  </Box>
                </Paper>

                {/* Results Summary Bar */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1.5,
                    px: 0.5,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Showing <strong>{filteredProviders.length}</strong> of{" "}
                    <strong>{INITIAL_DIRECTORY_DATA.length}</strong> listed providers
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Click any column header to sort
                  </Typography>
                </Box>

                {/* Material UI Directory Table with Exact Requested Columns */}
                <TableContainer
                  component={Paper}
                  elevation={2}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    overflowX: "auto",
                  }}
                >
                  <Table
                    aria-label="Chain of Custody Services Directory Table"
                    sx={{ minWidth: 780 }}
                  >
                    <TableHead>
                      <TableRow>
                        {/* Column 1: Service Desired */}
                        <TableCell sortDirection={orderBy === "service" ? orderDirection : false}>
                          <TableSortLabel
                            active={orderBy === "service"}
                            direction={orderBy === "service" ? orderDirection : "asc"}
                            onClick={() => handleRequestSort("service")}
                          >
                            Service Desired
                          </TableSortLabel>
                        </TableCell>

                        {/* Column 2: Name of Provider */}
                        <TableCell sortDirection={orderBy === "provider" ? orderDirection : false}>
                          <TableSortLabel
                            active={orderBy === "provider"}
                            direction={orderBy === "provider" ? orderDirection : "asc"}
                            onClick={() => handleRequestSort("provider")}
                          >
                            Name of Provider
                          </TableSortLabel>
                        </TableCell>

                        {/* Column 3: Phone Number */}
                        <TableCell sortDirection={orderBy === "phone" ? orderDirection : false}>
                          <TableSortLabel
                            active={orderBy === "phone"}
                            direction={orderBy === "phone" ? orderDirection : "asc"}
                            onClick={() => handleRequestSort("phone")}
                          >
                            Phone Number
                          </TableSortLabel>
                        </TableCell>

                        {/* Column 4: State */}
                        <TableCell sortDirection={orderBy === "state" ? orderDirection : false}>
                          <TableSortLabel
                            active={orderBy === "state"}
                            direction={orderBy === "state" ? orderDirection : "asc"}
                            onClick={() => handleRequestSort("state")}
                          >
                            State
                          </TableSortLabel>
                        </TableCell>

                        {/* Column 5: Google Map (Inactive at this time) */}
                        <TableCell align="right">Google Map</TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {filteredProviders.length > 0 ? (
                        filteredProviders.map((row) => {
                          const badge = getServiceBadgeProps(row.service);
                          return (
                            <TableRow
                              key={row.id}
                              hover
                              sx={{
                                "&:last-child td, &:last-child th": { border: 0 },
                                transition: "background-color 0.15s ease",
                              }}
                            >
                              {/* 1. Service Desired */}
                              <TableCell sx={{ width: "28%" }}>
                                <Chip
                                  icon={badge.icon}
                                  label={row.service}
                                  color={badge.color}
                                  size="small"
                                  variant="outlined"
                                  sx={{ fontWeight: 600 }}
                                />
                              </TableCell>

                              {/* 2. Name of Provider */}
                              <TableCell sx={{ width: "32%" }}>
                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  color="primary.main"
                                  sx={{
                                    cursor: "pointer",
                                    "&:hover": { textDecoration: "underline" },
                                  }}
                                  onClick={() => setSelectedProviderModal(row)}
                                >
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
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  display="block"
                                >
                                  {row.notes}
                                </Typography>
                              </TableCell>

                              {/* 3. Phone Number */}
                              <TableCell sx={{ width: "16%", whiteSpace: "nowrap" }}>
                                <Box
                                  component="a"
                                  href={`tel:${row.phone.replace(/[^0-9]/g, "")}`}
                                  sx={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 0.75,
                                    color: "text.primary",
                                    textDecoration: "none",
                                    fontWeight: 500,
                                    fontSize: "0.875rem",
                                    "&:hover": {
                                      color: "primary.main",
                                      textDecoration: "underline",
                                    },
                                  }}
                                >
                                  <PhoneIcon fontSize="inherit" color="action" />
                                  {row.phone}
                                </Box>
                              </TableCell>

                              {/* 4. State */}
                              <TableCell sx={{ width: "8%" }}>
                                <Chip
                                  label={row.state}
                                  size="small"
                                  sx={{
                                    fontWeight: 700,
                                    bgcolor: "#EDF2F7",
                                    color: "text.primary",
                                  }}
                                />
                              </TableCell>

                              {/* 5. Google Map (Explicitly Inactive / Disabled) */}
                              <TableCell align="right" sx={{ width: "16%", whiteSpace: "nowrap" }}>
                                <Tooltip
                                  title="Google Map link is inactive at this time"
                                  arrow
                                  placement="left"
                                >
                                  <span>
                                    <Button
                                      size="small"
                                      variant="outlined"
                                      disabled
                                      startIcon={<LocationOnIcon fontSize="small" />}
                                      aria-label={`Google Map link for ${row.provider} (not active at this time)`}
                                      sx={{
                                        fontSize: "0.78rem",
                                        borderStyle: "dashed",
                                      }}
                                    >
                                      Map Link Coming Soon
                                    </Button>
                                  </span>
                                </Tooltip>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                            {!hasActiveFilters ? (
                              <>
                                <Typography variant="h6" color="text.secondary" gutterBottom>
                                  Select a service or search to view providers
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Choose a Service Desired, State, or enter a provider name or phone
                                  number above.
                                </Typography>
                              </>
                            ) : (
                              <>
                                <Typography variant="h6" color="text.secondary" gutterBottom>
                                  No matching providers found
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                  Try adjusting your service category, state selection, or provider
                                  search term.
                                </Typography>
                                <Button variant="outlined" onClick={handleClearFilters}>
                                  Clear All Filters
                                </Button>
                              </>
                            )}
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Container>
            }
          />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          {getScenarioRoutes({ authChecked, currentUser })}
          <Route
            path="/add-provider"
            element={
              !authChecked ? null : currentUser ? (
                <AddProviderPage
                  user={currentUser}
                  onProviderAdded={(newProv) => setProviders((prev) => [...prev, newProv])}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/admin/*"
            element={
              !authChecked ? null : currentUser ? (
                <AdminDashboard
                  user={currentUser}
                  providers={providers}
                  onProviderAdded={(newProv) => setProviders((prev) => [...prev, newProv])}
                  onSignOut={handleSignOut}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/members/*"
            element={
              !authChecked ? null : currentUser ? (
                <MembersPortal user={currentUser} providers={providers} onSignOut={handleSignOut} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* =================================================================
            FOOTER
        ================================================================== */}
        <Box
          component="footer"
          sx={{
            bgcolor: "#0B2940",
            color: "rgba(255, 255, 255, 0.8)",
            py: 4,
            mt: "auto",
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={2} justifyContent="space-between" alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" fontWeight={700} color="#FFFFFF">
                  Sels Pitts, LLC
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  Discover Chain of Custody Services: Free Testing Lookup And Paid LMS Resources for
                  Professionals Continuing Education.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6} sx={{ textAlign: { xs: "left", md: "right" } }}>
                <Typography variant="caption" display="block">
                  &copy; {new Date().getFullYear()} Sels Pitts, LLC. All rights reserved.
                </Typography>
                <Typography variant="caption" color="rgba(255, 255, 255, 0.6)">
                  Public Service Directory &bull; Individual Testing Assistance &bull; Professional
                  Compliance LMS
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* =================================================================
            INTERACTIVE DIALOGS (Provider Details & LMS Portal Preview)
        ================================================================== */}
        {/* Provider Quick-View Dialog */}
        <Dialog
          open={Boolean(selectedProviderModal)}
          onClose={() => setSelectedProviderModal(null)}
          maxWidth="sm"
          fullWidth
        >
          {selectedProviderModal && (
            <>
              <DialogTitle sx={{ pb: 1 }}>
                <Chip
                  label={selectedProviderModal.service}
                  size="small"
                  color="primary"
                  sx={{ mb: 1 }}
                />
                <Typography variant="h6" fontWeight={700}>
                  {selectedProviderModal.provider}
                </Typography>
              </DialogTitle>
              <DialogContent dividers>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                      SERVICE DETAILS
                    </Typography>
                    <Typography variant="body2">{selectedProviderModal.notes}</Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>
                        PHONE NUMBER
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {selectedProviderModal.phone}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>
                        STATE
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {selectedProviderModal.state}
                      </Typography>
                    </Grid>
                  </Grid>
                  <Alert severity="info" icon={<MapIcon fontSize="small" />}>
                    Google Map location links are currently inactive while regional geocoding is
                    being finalized. Please call the provider directly to confirm collection hours.
                  </Alert>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ px: 3, py: 2 }}>
                <Button onClick={() => setSelectedProviderModal(null)}>Close</Button>
                <Button
                  variant="contained"
                  startIcon={<PhoneIcon />}
                  href={`tel:${selectedProviderModal.phone.replace(/[^0-9]/g, "")}`}
                >
                  Call Provider
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* LMS Portal / Login Preview Dialog */}
        <Dialog
          open={authDialogOpen}
          onClose={() => setAuthDialogOpen(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>
            {authTab === "login" &&
              (isSignUpMode ? "Create Sels Pitts, LLC Account" : "Sels Pitts, LLC Portal Login")}
            {authTab === "free" && "Free Individual Testing Guides"}
            {authTab === "pro" && "Pro LMS Training & Support Products"}
          </DialogTitle>
          <DialogContent dividers>
            {authTab === "login" && (
              <Stack component="form" onSubmit={handleEmailAuth} spacing={2} sx={{ pt: 0.5 }}>
                <Typography variant="body2" color="text.secondary">
                  {isSignUpMode
                    ? "Create an account to access your saved checklists and Pro LMS compliance courses."
                    : "Sign in to access your saved free testing checklists or your enrolled Pro LMS compliance courses."}
                </Typography>
                {authError && <Alert severity="error">{authError}</Alert>}
                <TextField
                  fullWidth
                  required
                  size="small"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                  fullWidth
                  required
                  size="small"
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="primary"
                  disabled={authLoading}
                >
                  {isSignUpMode ? "Create Account" : "Sign In with Email"}
                </Button>
                <Button
                  size="small"
                  color="primary"
                  onClick={() => {
                    setIsSignUpMode((prev) => !prev);
                    setAuthError("");
                  }}
                >
                  {isSignUpMode
                    ? "Already have an account? Sign In"
                    : "Don't have an account? Create one"}
                </Button>
                <Divider>or</Divider>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<GoogleIcon />}
                  disabled={authLoading}
                  onClick={() => handleOAuthSignIn(googleProvider)}
                >
                  Continue with Google
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<GitHubIcon />}
                  disabled={authLoading}
                  onClick={() => handleOAuthSignIn(githubProvider)}
                >
                  Continue with GitHub
                </Button>
              </Stack>
            )}
            {authTab === "free" && (
              <Stack spacing={1.5}>
                <Typography variant="body2">
                  Our individual assistance library is completely free—no payment required.
                </Typography>
                <Alert severity="success">
                  Includes: Donor Photo ID Checklist, Chain-of-Custody Step-by-Step Guide, and
                  Understanding DOT vs. Non-Job Related Testing.
                </Alert>
              </Stack>
            )}
            {authTab === "pro" && (
              <Stack spacing={1.5}>
                <Typography variant="body2">
                  Equip your team with accredited chain-of-custody training courses, specimen
                  collection SOP templates, and compliance support kits —{" "}
                  <strong>$149.00 one-time cost</strong>.
                </Typography>
                {currentUser ? (
                  <Alert severity="success">
                    Signed in as <strong>{currentUser.displayName || currentUser.email}</strong>.
                    Your Pro LMS workspace access is active.
                  </Alert>
                ) : (
                  <Alert severity="info">
                    Sign in with Email, Google, or GitHub to access the Pro LMS workspace.
                  </Alert>
                )}
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={() => setAuthDialogOpen(false)}>Close</Button>
            {authTab === "pro" && currentUser && (
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  setAuthDialogOpen(false);
                  navigate("/members");
                }}
              >
                Go to Members Portal
              </Button>
            )}
            {authTab === "pro" && !currentUser && (
              <Button
                variant="contained"
                color="primary"
                onClick={() => {
                  setAuthDialogOpen(false);
                  navigate("/login");
                }}
              >
                Sign In to Pro LMS
              </Button>
            )}
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}
