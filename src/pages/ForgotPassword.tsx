import { useState } from "react";
import {Box, Paper, TextField, Button, Typography, InputAdornment,  Avatar} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import { Link } from "react-router-dom";

import 'react-toastify/dist/ReactToastify.css';




export default function ForgotPassword() {
    return (
        <Box
            className="flex flex-col justify-center items-center min-h-screen bg-gray-100  p-2"
        >
            <Paper
                elevation={3}
                sx={{
                    p: 3,
                    width: { xs: "100%", sm: 400, md: 500 }, // responsive width
                    maxWidth: "100%",
                    borderRadius: 3,
                }}
            >

                <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>
                    <Avatar
                        src="/task.png" // public folder se
                        alt="Logo"
                        sx={{ width: 80, height: 80 }}
                    />
                </Box>


                {/* Heading */}
                <Typography
                    variant="h4"
                    align="center"
                    gutterBottom
                    sx={{ fontWeight: 600, whiteSpace: { xs: "normal", sm: "nowrap" }, overflow: "visible", textOverflow: "clip" }}
                >
                    Forgot your password?
                </Typography>

                <Typography
                    variant="subtitle1"
                    align="center"
                    color="text.secondary"
                    gutterBottom
                >
                    Enter your register email address and we'll send you a reset link
                </Typography>

                {/* Email */}
                <Box mb={3} mt={2}>
                <Typography variant="subtitle1" className="!font-medium" gutterBottom>
                Email Address
              </Typography>
                    <TextField
                    size="small"
                        placeholder="Enter Your email"
                        variant="outlined"
                        fullWidth
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <EmailIcon />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>
                
                {/* Reset  Button */}
                <Button   
                    variant="contained"
                    fullWidth
                    sx={{
                        backgroundColor: "teal",
                        "&:hover": { backgroundColor: "blue" },
                        py: 1.5,
                        fontSize: "1rem",
                        textTransform: "none",
                    }}
                >
                    Send Reset Link
                </Button>

                {/* Login Link */}
                <Box display="flex" justifyContent="center" mt={3}>
                    
                        <Link to="/" className="text-teal-500 hover:underline">
                            Back to Login
                        </Link>
                    
                </Box>
            </Paper>

            {/* Footer Text */}
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 3, textAlign: "center" }}
            >
                @ Task Manager 2025
            </Typography>
            
        </Box>
    );
}
