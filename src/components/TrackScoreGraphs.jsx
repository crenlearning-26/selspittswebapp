import React from "react";
import PropTypes from "prop-types";
import { Box, Chip, Grid, Paper, Stack, Typography } from "@mui/material";

const TRACK_DEFINITIONS = [
  { id: "dna", title: "DNA Testing" },
  { id: "dot", title: "DOT Collection (49 CFR Part 40)" },
  { id: "drug-alcohol", title: "Drug & Alcohol Testing (Non-DOT)" },
  { id: "non-job", title: "Non-Job Related Drug & Alcohol" },
];

const SERIES_CONFIG = [
  { key: "highScore", label: "High", fullLabel: "High Score", color: "#2E7D32" }, // Green
  { key: "averageScore", label: "Average", fullLabel: "Average Score", color: "#1976D2" }, // Blue
  { key: "lowScore", label: "Low", fullLabel: "Low Score", color: "#D32F2F" }, // Red
];

export default function TrackScoreGraphs({ topicStats }) {
  return (
    <Paper
      elevation={1}
      sx={{
        p: { xs: 2.5, md: 3 },
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={1.5}
        sx={{ mb: 2.5 }}
      >
        <Box>
          <Typography variant="h6" fontWeight={700} color="primary.main">
            Subject Area Quiz Performance Graphs
          </Typography>
          <Typography variant="body2" color="text.secondary">
            High Score (Green), Average Score (Blue), and Low Score (Red) for each track.
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
          {SERIES_CONFIG.map((s) => (
            <Stack key={s.key} direction="row" spacing={0.75} alignItems="center">
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "3px",
                  bgcolor: s.color,
                }}
              />
              <Typography variant="caption" fontWeight={700} color="text.secondary">
                {s.fullLabel}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>

      <Grid container spacing={2.5}>
        {TRACK_DEFINITIONS.map((track) => {
          const stats = topicStats?.[track.id];
          const attempts = stats?.attempts || 0;
          const chartHeight = 100;
          const topPad = 20;
          const bottomY = topPad + chartHeight; // 120

          return (
            <Grid item xs={12} md={6} key={track.id}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.25,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  bgcolor: "#F8FAFC",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={1}
                  sx={{ mb: 1.5 }}
                >
                  <Typography variant="subtitle2" fontWeight={700} color="primary.main">
                    {track.title}
                  </Typography>
                  <Chip
                    size="small"
                    variant="outlined"
                    label={`${attempts} ${attempts === 1 ? "Attempt" : "Attempts"}`}
                    sx={{ fontWeight: 600 }}
                  />
                </Stack>

                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    p: 1.5,
                  }}
                >
                  <svg
                    viewBox="0 0 320 148"
                    width="100%"
                    height="165"
                    role="img"
                    aria-label={`${track.title} High, Average, and Low score bar chart`}
                  >
                    {/* Y-axis horizontal gridlines & labels */}
                    {[0, 25, 50, 75, 100].map((pct) => {
                      const y = bottomY - pct;
                      return (
                        <g key={pct}>
                          <line
                            x1="36"
                            y1={y}
                            x2="306"
                            y2={y}
                            stroke={pct === 0 ? "#CBD5E1" : "#E2E8F0"}
                            strokeDasharray={pct === 0 ? undefined : "3 3"}
                            strokeWidth="1"
                          />
                          <text
                            x="30"
                            y={y + 3}
                            textAnchor="end"
                            fontSize="9.5"
                            fill="#64748B"
                            fontFamily="Inter, Roboto, sans-serif"
                          >
                            {pct}%
                          </text>
                        </g>
                      );
                    })}

                    {/* 3 Bars: High (Green), Average (Blue), Low (Red) */}
                    {SERIES_CONFIG.map((series, idx) => {
                      const rawValue = stats?.[series.key];
                      const hasValue = typeof rawValue === "number";
                      const barH = hasValue ? Math.max(4, rawValue) : 6;
                      const barX = 68 + idx * 82;
                      const barY = bottomY - barH;
                      const barW = 42;

                      return (
                        <g key={series.key}>
                          <rect
                            x={barX}
                            y={barY}
                            width={barW}
                            height={barH}
                            rx="5"
                            fill={series.color}
                            fillOpacity={hasValue ? 1 : 0.22}
                          />
                          <text
                            x={barX + barW / 2}
                            y={barY - 6}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fill={hasValue ? series.color : "#64748B"}
                            fontFamily="Inter, Roboto, sans-serif"
                          >
                            {hasValue ? `${rawValue}%` : "0%"}
                          </text>
                          <text
                            x={barX + barW / 2}
                            y={bottomY + 18}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fill="#334155"
                            fontFamily="Inter, Roboto, sans-serif"
                          >
                            {series.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Paper>
  );
}

TrackScoreGraphs.propTypes = {
  topicStats: PropTypes.objectOf(
    PropTypes.shape({
      attempts: PropTypes.number,
      averageScore: PropTypes.number,
      highScore: PropTypes.number,
      lowScore: PropTypes.number,
    })
  ),
};

TrackScoreGraphs.defaultProps = {
  topicStats: {},
};
