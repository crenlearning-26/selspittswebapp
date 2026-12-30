import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  AddBusiness as AddBusinessIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import {
  addProviderToDirectory,
  PROVIDER_SERVICE_CHOICES,
  US_STATES_AND_TERRITORIES,
} from "../data/providerStore";
import { isAdminUser } from "../admin/adminConfig";

export default function AddProviderPage({ user, onProviderAdded, embedded }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    service: PROVIDER_SERVICE_CHOICES[0],
    provider: "",
    address: "",
    city: "",
    state: "",
    phone: "",
    email: "",
    contactFirstName: "",
    contactLastName: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [savedProvider, setSavedProvider] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !form.service ||
      !form.provider.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.state ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.contactFirstName.trim() ||
      !form.contactLastName.trim() ||
      !form.notes.trim()
    ) {
      setErrorMsg("Please fill out all required provider and contact fields.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await addProviderToDirectory({
        ...form,
        addedByEmail: user?.email,
      });
      if (onProviderAdded) {
        onProviderAdded(created);
      }
      setSavedProvider(created);
      setForm({
        service: PROVIDER_SERVICE_CHOICES[0],
        provider: "",
        address: "",
        city: "",
        state: "",
        phone: "",
        email: "",
        contactFirstName: "",
        contactLastName: "",
        notes: "",
      });
    } catch (err) {
      setErrorMsg(err?.message || "Unable to save provider. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const formCard = (
    <Paper
      elevation={2}
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {embedded && (
        <Box sx={{ mb: 3 }}>
          <Chip
            icon={<AddBusinessIcon fontSize="small" />}
            label="Member & Admin Provider Submission"
            size="small"
            color="secondary"
            sx={{ fontWeight: 700, mb: 1 }}
          />
          <Typography variant="h5" fontWeight={700} color="primary.main">
            Add Testing Provider to Directory
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Submit a clinic or collection site to feed directly into the Directory Providers table.
          </Typography>
        </Box>
      )}
      {savedProvider && (
        <Alert
          severity="success"
          icon={<CheckCircleIcon />}
          sx={{ mb: 3 }}
          action={
            <Button
              color="inherit"
              size="small"
              startIcon={<SearchIcon />}
              onClick={() => navigate("/directory")}
            >
              View Directory
            </Button>
          }
        >
          <strong>{savedProvider.provider}</strong> ({savedProvider.service} — {savedProvider.state}
          ) has been added to the Directory Providers list!
        </Alert>
      )}

      {errorMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMsg}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={2.5}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel id="provider-service-label">Service</InputLabel>
              <Select
                labelId="provider-service-label"
                label="Service"
                value={form.service}
                onChange={handleChange("service")}
              >
                {PROVIDER_SERVICE_CHOICES.map((svc) => (
                  <MenuItem key={svc} value={svc}>
                    {svc}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              label="Clinic / Provider Name"
              placeholder="e.g., Heartland Compliance & Testing"
              value={form.provider}
              onChange={handleChange("provider")}
            />
          </Grid>

          <Grid item xs={12} sm={5}>
            <TextField
              fullWidth
              required
              label="Address"
              placeholder="Street address & suite"
              value={form.address}
              onChange={handleChange("address")}
            />
          </Grid>

          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              required
              label="City"
              placeholder="e.g., Chicago"
              value={form.city}
              onChange={handleChange("city")}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <FormControl fullWidth required>
              <InputLabel id="provider-state-label">State / Territory</InputLabel>
              <Select
                labelId="provider-state-label"
                label="State / Territory"
                value={form.state}
                onChange={handleChange("state")}
              >
                {US_STATES_AND_TERRITORIES.map((stateName) => (
                  <MenuItem key={stateName} value={stateName}>
                    {stateName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              label="Phone Number (Area Code & Phone)"
              placeholder="(555) 123-4567"
              value={form.phone}
              onChange={handleChange("phone")}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              type="email"
              label="Email Address"
              placeholder="contact@clinic.com"
              value={form.email}
              onChange={handleChange("email")}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              label="Contact First Name"
              value={form.contactFirstName}
              onChange={handleChange("contactFirstName")}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              label="Contact Last Name"
              value={form.contactLastName}
              onChange={handleChange("contactLastName")}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              required
              multiline
              rows={3}
              label="Description"
              placeholder="Describe the testing services offered (e.g., DOT urine & breath alcohol, legal DNA chain of custody, walk-in hours)..."
              value={form.notes}
              onChange={handleChange("notes")}
            />
          </Grid>

          <Grid item xs={12}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                startIcon={<AddBusinessIcon />}
                disabled={submitting}
              >
                {submitting ? "Adding Provider..." : "Add Provider to Directory"}
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                size="large"
                onClick={() => navigate("/directory")}
              >
                View Public Directory
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );

  if (embedded) {
    return formCard;
  }

  return (
    <Box sx={{ bgcolor: "#F4F6F9", flexGrow: 1, pb: 8 }}>
      <Box
        sx={{
          background: "linear-gradient(135deg, #0F3D5E 0%, #16537E 60%, #00695C 100%)",
          color: "#FFFFFF",
          py: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="md">
          <Stack direction="row" spacing={1.5} sx={{ mb: 2 }} flexWrap="wrap">
            <Button
              variant="text"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/members")}
              sx={{ color: "#FFFFFF", pl: 0 }}
            >
              Back to Members Portal
            </Button>
            {isAdminUser(user) && (
              <Button
                variant="text"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/admin")}
                sx={{ color: "#FFFFFF" }}
              >
                Back to Admin Dashboard
              </Button>
            )}
          </Stack>

          <Chip
            icon={<AddBusinessIcon sx={{ color: "#FFFFFF !important" }} fontSize="small" />}
            label="Member & Admin Provider Submission"
            size="small"
            sx={{ bgcolor: "rgba(255,255,255,0.18)", color: "#FFFFFF", fontWeight: 700, mb: 1.5 }}
          />
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Add Testing Provider to Directory
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.88)" }}>
            Submit a clinic or collection site to feed directly into the Directory Providers table.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: 4 }}>
        {formCard}
      </Container>
    </Box>
  );
}

AddProviderPage.propTypes = {
  user: PropTypes.shape({
    uid: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  onProviderAdded: PropTypes.func,
  embedded: PropTypes.bool,
};

AddProviderPage.defaultProps = {
  onProviderAdded: null,
  embedded: false,
};
