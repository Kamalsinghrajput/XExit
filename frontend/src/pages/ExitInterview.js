import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  Container,
  Alert,
  Paper,
  Divider,
} from "@mui/material";
import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import LogoutIcon from '@mui/icons-material/Logout';
import QuizIcon from '@mui/icons-material/Quiz';
import SendIcon from '@mui/icons-material/Send';

const ExitInterview = () => {
  const [responses, setResponses] = useState([
    { questionText: "What motivated you to resign?", response: "" },
    { questionText: "What could the company improve?", response: "" },
    {
      questionText: "Would you recommend this company to others?",
      response: "",
    },
  ]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const navigate = useNavigate();

  const handleInputChange = (index, value) => {
    const newResponses = [...responses];
    newResponses[index].response = value;
    setResponses(newResponses);
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      await axiosInstance.post(
        "/user/responses",
        { responses },
        { headers: { Authorization: token } }
      );

      setMessage("Exit interview submitted successfully.");
      setMessageType("success");
      setTimeout(() => navigate("/employee-dashboard"), 2000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Error submitting exit interview."
      );
      setMessageType("error");
    }
  };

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
          <QuizIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Exit Interview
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

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Paper
          elevation={3}
          sx={{
            p: 5,
            borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <QuizIcon sx={{ fontSize: 60, color: "#667eea", mb: 2 }} />
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: "#333" }}>
              Exit Interview Questionnaire
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Please take a moment to share your feedback. Your responses will help us improve.
            </Typography>
          </Box>

          <Divider sx={{ my: 4 }} />

          {message && (
            <Alert 
              severity={messageType} 
              sx={{ mb: 3, borderRadius: 2 }}
            >
              {message}
            </Alert>
          )}

          <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {responses.map((item, index) => (
              <Card 
                key={index} 
                sx={{ 
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  transition: "all 0.3s",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.15)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom 
                    sx={{ 
                      fontWeight: 600,
                      color: "#333",
                      mb: 2,
                    }}
                  >
                    {index + 1}. {item.questionText}
                    <span style={{ color: "#f44336" }}>&nbsp;*</span>
                  </Typography>
                  <TextField
                    value={item.response}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    multiline
                    rows={4}
                    fullWidth
                    required
                    placeholder="Type your response here..."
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
                </CardContent>
              </Card>
            ))}
          </Box>

          <Button
            variant="contained"
            onClick={handleSubmit}
            fullWidth
            size="large"
            endIcon={<SendIcon />}
            sx={{
              mt: 4,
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
            Submit Exit Interview
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default ExitInterview;
