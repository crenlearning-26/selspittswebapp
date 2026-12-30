import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  GitHub as GitHubIcon,
  Google as GoogleIcon,
  LockOutlined as LockOutlinedIcon,
  PersonAddOutlined as PersonAddOutlinedIcon,
  PlayCircleOutline as PlayCircleOutlineIcon,
} from "@mui/icons-material";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, githubProvider, googleProvider } from "../firebase";

export default function AuthPage({ mode = "login" }) {
  const navigate = useNavigate();
  const isRegister = mode === "register";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Set your video URL here (e.g., "/videos/intro.mp4" in public/ or a YouTube embed URL)
  const videoSrc = "/codetouse.mp4";

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      setEmail("");
      setPassword("");
      navigate("/members");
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
      navigate("/members");
    } catch (err) {
      setAuthError(err.message.replace("Firebase: ", ""));
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <Box sx={{ bgcolor: "#F4F6F9", py: { xs: 4, md: 7 }, flexGrow: 1 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 3 }}>
          <Button
            variant="text"
            color="primary"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
        </Box>

        <Grid container spacing={4} alignItems="stretch">
          {/* Left Column: Dedicated Video Section */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={2}
              sx={{
                height: "100%",
                p: { xs: 3, md: 4 },
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "linear-gradient(135deg, #0F3D5E 0%, #16537E 60%, #00695C 100%)",
                color: "#FFFFFF",
              }}
            >
              <Box sx={{ mb: 3 }}>
                <Typography variant="h4" fontWeight={700} gutterBottom>
                  {isRegister
                    ? "Welcome to Sels Pitts, LLC Registration"
                    : "Welcome Back to Sels Pitts, LLC"}
                </Typography>
                <Typography variant="body1" sx={{ color: "rgba(255, 255, 255, 0.88)" }}>
                  {isRegister
                    ? "Watch the walkthrough below to learn how to register for free testing checklists and Pro LMS compliance courses."
                    : "Watch the portal overview below or sign in on the right to access your account and Pro LMS resources."}
                </Typography>
              </Box>

              {/* 16:9 Responsive Video Container */}
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  pt: "56.25%",
                  borderRadius: 2,
                  overflow: "hidden",
                  bgcolor: "rgba(6, 29, 48, 0.85)",
                  border: "1px dashed rgba(255, 255, 255, 0.4)",
                }}
              >
                {videoSrc ? (
                  <Box
                    component="video"
                    src={videoSrc}
                    autoPlay
                    muted
                    playsInline
                    controls
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 3,
                      textAlign: "center",
                    }}
                  >
                    <PlayCircleOutlineIcon sx={{ fontSize: 64, mb: 1.5, opacity: 0.9 }} />
                    <Typography variant="h6" fontWeight={600}>
                      {isRegister ? "Registration Video Space" : "Login Video Space"}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255, 255, 255, 0.78)", maxWidth: 400, mt: 0.5 }}
                    >
                      Add your video file to <code>public/</code> or set <code>videoSrc</code> in{" "}
                      <code>src/components/AuthPage.js</code>.
                    </Typography>
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Right Column: Login or Registration Card */}
          <Grid item xs={12} md={5}>
            <Card
              elevation={2}
              sx={{
                height: "100%",
                borderRadius: 3,
                borderTop: "5px solid",
                borderColor: isRegister ? "secondary.main" : "primary.main",
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 1.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: isRegister ? "secondary.main" : "primary.main",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isRegister ? <PersonAddOutlinedIcon /> : <LockOutlinedIcon />}
                  </Box>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      {isRegister ? "Create Account" : "Portal Login"}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {isRegister
                        ? "Register with Email, Google, or GitHub"
                        : "Sign in with Email, Google, or GitHub"}
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ my: 2.5 }} />

                <Stack component="form" onSubmit={handleEmailAuth} spacing={2}>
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
                    size="large"
                    variant="contained"
                    color={isRegister ? "secondary" : "primary"}
                    disabled={authLoading}
                  >
                    {isRegister ? "Create Account" : "Sign In with Email"}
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

                  <Divider sx={{ pt: 1 }} />

                  <Button
                    fullWidth
                    variant="text"
                    color="primary"
                    onClick={() => {
                      setAuthError("");
                      navigate(isRegister ? "/login" : "/register");
                    }}
                  >
                    {isRegister
                      ? "Already have an account? Sign In"
                      : "Don't have an account? Register"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

AuthPage.propTypes = {
  mode: PropTypes.oneOf(["login", "register"]),
};
