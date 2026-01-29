import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Alert,
  AppBar,
  Toolbar,
  Container,
  Paper,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import VisibilityIcon from '@mui/icons-material/Visibility';

const HRDashboard = () => {
  const [resignations, setResignations] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResignations = async () => {
      try {
        const res = await axiosInstance.get("/admin/resignations", {
          headers: { Authorization: localStorage.getItem("token") },
        });
        setResignations(res.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch resignation requests."
        );
      }
    };

    fetchResignations();
  }, []);

  const handleAction = async (resignationId, approved, lwd) => {
    try {
      await axiosInstance.put(
        "/admin/conclude_resignation",
        { resignationId, approved, lwd },
        { headers: { Authorization: localStorage.getItem("token") } }
      );

      setResignations((prev) =>
        prev.map((r) =>
          r._id === resignationId
            ? { ...r, status: approved ? "approved" : "rejected" }
            : r
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Action failed. Please try again."
      );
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
          <AdminPanelSettingsIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            HR Dashboard
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => navigate("/exit-responses")}
            sx={{ 
              mr: 2,
              textTransform: "none",
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            Exit Interviews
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
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 4, color: "#333" }}>
          Resignation Requests
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        <Paper 
          elevation={3} 
          sx={{ 
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#f8f9ff" }}>
                <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>Employee</TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>Last Working Day</TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {resignations.length > 0 ? (
                resignations.map((resignation) => (
                  <TableRow 
                    key={resignation._id}
                    sx={{ 
                      "&:hover": { bgcolor: "#f8f9ff" },
                      transition: "background-color 0.2s",
                    }}
                  >
                    <TableCell sx={{ fontWeight: 500 }}>
                      {resignation.employeeId?.username || "Unknown"}
                    </TableCell>
                    <TableCell>
                      {resignation.lwd 
                        ? new Date(resignation.lwd).toLocaleDateString()
                        : "Not specified"}
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={resignation.status?.toUpperCase() || "UNKNOWN"}
                        color={getStatusColor(resignation.status)}
                        size="small"
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>
                      {resignation.status === "pending" ? (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Tooltip title="Approve">
                            <Button
                              variant="contained"
                              size="small"
                              color="success"
                              onClick={() =>
                                handleAction(resignation._id, true, resignation.lwd)
                              }
                              startIcon={<CheckCircleIcon />}
                              sx={{ 
                                textTransform: "none",
                                borderRadius: 2,
                              }}
                            >
                              Approve
                            </Button>
                          </Tooltip>
                          <Tooltip title="Reject">
                            <Button
                              variant="contained"
                              size="small"
                              color="error"
                              onClick={() => handleAction(resignation._id, false, null)}
                              startIcon={<CancelIcon />}
                              sx={{ 
                                textTransform: "none",
                                borderRadius: 2,
                              }}
                            >
                              Reject
                            </Button>
                          </Tooltip>
                        </Box>
                      ) : resignation.status === "approved" ? (
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => navigate("/exit-responses")}
                          startIcon={<VisibilityIcon />}
                          sx={{ 
                            textTransform: "none",
                            borderRadius: 2,
                            borderColor: "#667eea",
                            color: "#667eea",
                            "&:hover": {
                              borderColor: "#764ba2",
                              bgcolor: "rgba(102, 126, 234, 0.04)",
                            },
                          }}
                        >
                          View Interviews
                        </Button>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No actions available
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                      No resignation requests found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </Box>
  );
};

export default HRDashboard;
