import { useState } from "react";
import {Box, Paper, TextField, Button, Typography, InputAdornment, IconButton,Avatar} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import 'react-toastify/dist/ReactToastify.css';




export default function ResetPassword() {
    const [showPassword, setShowPassword] = useState(false);
    const [confrimShowPassword, setConfirmShowPassword] = useState(false);

    const handleToggle = () => setShowPassword((prev) => !prev);
    const handleCToggle = () => setConfirmShowPassword((prev) => !prev);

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
                    Reset your password
                </Typography>

                <Typography
                    variant="subtitle1"
                    align="center"
                    color="text.secondary"
                    gutterBottom
                >
                    Enter your new password below to reset your account.
                </Typography>

                {/* Password */}
          <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
           New Password <span className="text-red-500">*</span>
          </Typography>
          <TextField
            size="small" placeholder="Enter Your password" type={showPassword ? "text" : "password"} variant="outlined" fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleToggle} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Confirm Password */}
          <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
            Confirm Password <span className="text-red-500">*</span>
          </Typography>
          <TextField
            size="small" placeholder="Enter Your password" type={confrimShowPassword ? "text" : "password"} variant="outlined" fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleCToggle} edge="end">
                    {confrimShowPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
                {/* Reset Pswd Button */}
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        backgroundColor: "teal",
                        "&:hover": { backgroundColor: "blue" },
                        py: 1.5,
                        my:2,
                        fontSize: "1rem",
                        textTransform: "none",
                    }}
                >
                    Reset Password
                </Button>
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
