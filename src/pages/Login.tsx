import { useState } from "react";
import {Box, Paper, TextField, Button, Typography, InputAdornment, IconButton, FormGroup,
    FormControlLabel, Checkbox, Avatar} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';




export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const handleToggle = () => setShowPassword((prev) => !prev);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleLogin = () => {
  // Email validation
  if (!email) return toast.error("Email is required");
  if (!emailRegex.test(email)) return toast.error("Invalid email format");

  // Password validation
  if (!password) return toast.error("Password is required");
  if (password.length < 6) return toast.error("Password must be at least 6 characters");
  if (password.length > 20) return toast.error("Password must be less than 20 characters");

  // Mock login check
  if (email === "mohit123@gmail.com" && password === "123456") {
    toast.success("Login successful!");
  } else {
    toast.error("Invalid credentials");
  }
};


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
                    Sign in to Task Manager
                </Typography>

                <Typography
                    variant="subtitle1"
                    align="center"
                    color="text.secondary"
                    gutterBottom
                >
                    Welcome back! Please enter your details.
                </Typography>

                {/* Email */}
                <Box mb={3} mt={2}>
                <Typography variant="subtitle1" className="!font-medium" gutterBottom>
                Email Address <span className="text-red-500">*</span>
                </Typography>
                    <TextField
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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

                {/* Password */}
                <Box mb={2}>
                 <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                Password <span className="text-red-500">*</span>
                </Typography>
                    <TextField
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                        size="small"
                        placeholder="Enter Your password"
                        type={showPassword ? "text" : "password"}
                        variant="outlined"
                        fullWidth
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockIcon />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleToggle} edge="end">
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>

                {/* Remember me + Forgot password */}
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <FormGroup>
                        <FormControlLabel control={<Checkbox />} label="Remember me" />
                    </FormGroup>
                    <Link to="/ForgotPassword" className="text-teal-600 hover:underline text-sm">
                        Forgot password?
                    </Link>
                </Box>

                {/* Sign in Button */}
                <Button
                    onClick={handleLogin}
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
                    Sign in
                </Button>

                {/* Signup Link */}
                <Box display="flex" justifyContent="center" mt={3}>
                    <Typography variant="body2">
                        Don't have an account?{" "}
                        <Link to="/Signup" className="text-teal-500 hover:underline">
                            Sign up
                        </Link>
                    </Typography>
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
            <ToastContainer position="top-right" autoClose={3000} />
        </Box>
    );
}
