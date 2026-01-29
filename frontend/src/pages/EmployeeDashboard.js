import React, { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  TextField,
  Alert,
  Card,
  CardContent,
  Chip,
  AppBar,
  Toolbar,
  Container,
  Paper,
  Grid,
} from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EventIcon from '@mui/icons-material/Event';

const EmployeeDashboard = () => {
  const [resignation, setResignation] = useState(null);
  const [lwd, setLwd] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResignation = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Authentication required. Please log in.");
        return;
      }

      try {
        const res = await axiosInstance.get("/user/resign", {
          headers: { Authorization: token },
        });
        setResignation(res.data.data || null);
      } catch (err) {
        if (err.response?.status === 401) {
          setError("Session expired. Please log in again.");
          localStorage.removeItem("token");
        } else {
          setError(
            err.response?.data?.message ||
              "Failed to fetch resignation details."
          );
        }
      }
    };

    fetchResignation();
  }, []);

  const handleResignationSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await axiosInstance.post(
        "/user/resign",
        { lwd },
        { headers: { Authorization: localStorage.getItem("token") } }
      );
      setResignation(res.data.data.resignation);
      setSuccess("Resignation submitted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit resignation.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success";
      case "rejected":
        return "error";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa" }}>
      <AppBar 
        position="static" 
        sx={{ 
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar>
          <AssignmentIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Employee Dashboard
          </Typography>
          <Button 
            color="inherit" 
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{ 
              textTransform: "none",
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>{success}</Alert>}

        {!resignation ? (
          <Paper
            elevation={3}
            sx={{
              p: 5,
              borderRadius: 3,
              maxWidth: 600,
              mx: "auto",
              background: "linear-gradient(to bottom, #ffffff 0%, #f8f9ff 100%)",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <EventIcon sx={{ fontSize: 60, color: "#667eea", mb: 2 }} />
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: "#333" }}>
                Submit Resignation
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Please select your intended last working day
              </Typography>
            </Box>

            <Box
              component="form"
              onSubmit={handleResignationSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <TextField
                label="Last Working Day"
                type="date"
                value={lwd}
                onChange={(e) => setLwd(e.target.value)}
                InputLabelProps={{ shrink: true }}
                required
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                    },
                  },
                }}
              />
              <Button 
                type="submit" 
                variant="contained" 
                size="large"
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  textTransform: "none",
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                  },
                }}
              >
                Submit Resignation
              </Button>
            </Box>
          </Paper>
        ) : (
          <Paper
            elevation={3}
            sx={{
              p: 5,
              borderRadius: 3,
              maxWidth: 700,
              mx: "auto",
            }}
          >
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
              Resignation Status
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Last Working Day
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "#667eea" }}>
                      {new Date(resignation.lwd).toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Status
                    </Typography>
                    <Chip 
                      label={resignation.status.toUpperCase()}
                      color={getStatusColor(resignation.status)}
                      sx={{ 
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        px: 1,
                      }}
                    />
                  </CardContent>
                </Card>
              </Grid>

              {resignation.status === "approved" && (
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    onClick={() => navigate("/exit-interview")}
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      fontSize: "1rem",
                      fontWeight: 600,
                      textTransform: "none",
                      boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                        boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                      },
                    }}
                  >
                    Complete Exit Interview
                  </Button>
                </Grid>
              )}
            </Grid>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default EmployeeDashboard;
