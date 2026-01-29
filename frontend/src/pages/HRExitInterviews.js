import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  AppBar,
  Toolbar,
  Button,
  Container,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import LogoutIcon from '@mui/icons-material/Logout';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ArticleIcon from '@mui/icons-material/Article';

const HRExitInterviews = () => {
  const [responses, setResponses] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axiosInstance.get("/admin/exit_responses", {
          headers: { Authorization: token },
        });

        setResponses(response.data.data || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to fetch exit interview responses."
        );
      }
    };

    fetchResponses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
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
          <AdminPanelSettingsIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            HR Dashboard
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => navigate("/hr-dashboard")}
            sx={{ 
              mr: 2,
              textTransform: "none",
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            Resignations
          </Button>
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

      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: "#333" }}>
            Exit Interview Responses
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Review feedback from employees who have completed their exit interviews
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        {responses.length > 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {responses.map((response, idx) => (
              <Paper
                key={response.employeeId?._id || idx}
                elevation={3}
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  transition: "all 0.3s",
                  "&:hover": {
                    boxShadow: "0 6px 25px rgba(102, 126, 234, 0.15)",
                  },
                }}
              >
                <Box 
                  sx={{ 
                    p: 3,
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <ArticleIcon sx={{ fontSize: 32, color: "white" }} />
                    <Box>
                      <Typography variant="h6" sx={{ color: "white", fontWeight: 600 }}>
                        {response.employeeId?.username || "Unknown Employee"}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
                        Exit Interview Response
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ p: 3 }}>
                  {response.responses?.length > 0 ? (
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                      {response.responses.map((item, index) => (
                        <Card 
                          key={index}
                          variant="outlined"
                          sx={{ 
                            borderRadius: 2,
                            borderColor: "#e0e0e0",
                            transition: "all 0.2s",
                            "&:hover": {
                              borderColor: "#667eea",
                              boxShadow: "0 2px 8px rgba(102, 126, 234, 0.1)",
                            },
                          }}
                        >
                          <CardContent>
                            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1 }}>
                              <Chip 
                                label={`Q${index + 1}`} 
                                size="small"
                                sx={{ 
                                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                  color: "white",
                                  fontWeight: 600,
                                }}
                              />
                              <Typography 
                                variant="subtitle1" 
                                sx={{ 
                                  fontWeight: 600,
                                  color: "#333",
                                  flex: 1,
                                }}
                              >
                                {item.questionText}
                              </Typography>
                            </Box>
                            <Typography 
                              variant="body1" 
                              sx={{ 
                                color: "#555",
                                pl: 5,
                                lineHeight: 1.7,
                              }}
                            >
                              {item.response || "No response provided."}
                            </Typography>
                          </CardContent>
                        </Card>
                      ))}
                    </Box>
                  ) : (
                    <Alert severity="info" sx={{ borderRadius: 2 }}>
                      No responses submitted.
                    </Alert>
                  )}
                </Box>
              </Paper>
            ))}
          </Box>
        ) : (
          <Paper
            elevation={3}
            sx={{
              p: 8,
              borderRadius: 3,
              textAlign: "center",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <ArticleIcon sx={{ fontSize: 80, color: "#ccc", mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              No exit interview responses found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Responses will appear here once employees complete their exit interviews
            </Typography>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default HRExitInterviews;
