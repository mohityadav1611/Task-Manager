import { useState } from "react";
import {Box, Paper, TextField, Button, Typography, InputAdornment, Avatar} from "@mui/material";
import { Link } from "react-router-dom";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import CachedIcon from '@mui/icons-material/Cached';
import 'react-toastify/dist/ReactToastify.css';




export default function ExpiredLink() {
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
                    Task Manager
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>
                    <Avatar
                        src="/warning-sign.png" // public folder se
                        alt="Logo"
                        sx={{ width: 80, height: 80 }}
                    />
                </Box>

                <Typography
                    variant="h4"
                    align="center"
                    gutterBottom
                    sx={{ fontWeight: 600, whiteSpace: { xs: "normal", sm: "nowrap" }, overflow: "visible", textOverflow: "clip" }}
                >
                    Invalid or Expired Link
                </Typography>

                <Typography
                    variant="subtitle1"
                    align="center"
                    color="text.secondary"
                    gutterBottom
                >
                    Your resest link is invalid or has expired
                </Typography>

                <Typography
                    variant="subtitle1"
                    align="center"
                    color="text.secondary"
                    gutterBottom
                >
                    Please try again or request a new reset link.
                </Typography>

                
                {/* Reset  Button */}
                <Link to="/">
                <Button   
                    variant="contained"
                    fullWidth
                    startIcon={<KeyboardBackspaceIcon />}
                    sx={{
                        backgroundColor: "teal",
                        "&:hover": { backgroundColor: "blue" },
                        py: 1.5,
                        my:2,
                        fontSize: "1rem",
                        textTransform: "none",
                    }}
                >
                    Back to Login
                </Button>
                </Link>

                     <Button   
                    variant="contained"
                    fullWidth
                     startIcon={<CachedIcon />}
                    sx={{
                        backgroundColor: "lightgray",
                        color:"black",
                        "&:hover": { backgroundColor: "skyblue" },
                        py: 1.5,
                           
                        fontSize: "1rem",
                        textTransform: "none",
                    }}
                >
                    Request New Link
                </Button>
                
            </Paper>

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1, textAlign: "center" }}
            >
                Need help?{""} <Link to="#" className="text-blue-600">Contact Support</Link>
            </Typography>

            {/* Footer Text */}
            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 1, textAlign: "center" }}
            >
                @ Task Manager 2025
            </Typography>
            
        </Box>
    );
}
