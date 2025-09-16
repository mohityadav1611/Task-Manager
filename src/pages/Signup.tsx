import { Box, Paper, Typography, TextField, Button, Avatar, InputAdornment, IconButton, Grid } from "@mui/material";
import { useState } from "react";
import CountrySelect from "../components/CountrySelect";
import StateSelect from "../components/StateSelect";
import CitySelect from "../components/CitySelect";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link } from "react-router-dom";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [ConfirmshowPassword, setConfirmShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleToggle = () => setShowPassword((prev) => !prev);
  const handleCToggle = () => setConfirmShowPassword((prev) => !prev);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ firstName, lastName, email, address, country, state, city, zip, password, confirmPassword });
    // Reset form
    setFirstName(""); setLastName(""); setEmail(""); setAddress(""); setZip("");
    setCountry(""); setState(""); setCity(""); setPassword(""); setConfirmPassword("");
  };

  return (
    <Box className="flex flex-col justify-center items-center min-h-screen bg-gray-100 p-2">
      <Paper elevation={3} sx={{ p: 4, width: { xs: "100%", sm: 400 }, borderRadius: 3 }}>
        {/* Logo */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 1 }}>
          <Avatar src="/task.png" alt="Logo" sx={{ width: 80, height: 80 }} />
        </Box>

        {/* Heading */}
        <Typography variant="h5" textAlign="center" fontWeight="bold" gutterBottom>
          Create your account
        </Typography>
        <Typography variant="subtitle1" align="center" color="text.secondary" gutterBottom>
          Sign up to start managing tasks with your team.
        </Typography>

        {/* Form */}
        <Box component="form" noValidate onSubmit={handleSubmit}>
          {/* First Name + Last Name */}
          <Grid container spacing={2} mb={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="!font-medium" gutterBottom>
                First Name <span className="text-red-500">*</span>
              </Typography>
              <TextField
                fullWidth size="small" variant="outlined" type="text"
                value={firstName} onChange={(e) => setFirstName(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="!font-medium" gutterBottom>
                Last Name <span className="text-red-500">*</span>
              </Typography>
              <TextField
                fullWidth size="small" variant="outlined" type="text"
                value={lastName} onChange={(e) => setLastName(e.target.value)}
              />
            </Grid>
          </Grid>

          {/* Email */}
          <Typography variant="subtitle1" className="!font-medium" gutterBottom>
            Email Address <span className="text-red-500">*</span>
          </Typography>
          <TextField
            fullWidth size="small" type="email" variant="outlined"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />

          {/* Address */}
          <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
            Address
          </Typography>
          <TextField
            fullWidth size="small" type="text" variant="outlined"
            value={address} onChange={(e) => setAddress(e.target.value)}
          />

          {/* Country */}
          <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
            Country
          </Typography>
          <CountrySelect value={country} onChange={setCountry} />

          {/* State + City */}
          <Grid container spacing={2} mb={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                State
              </Typography>
              <StateSelect value={state} onChange={setState} disabled={!country} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                City
              </Typography>
              <CitySelect value={city} onChange={setCity} disabled={!state} />
            </Grid>
          </Grid>

          {/* ZIP Code */}
          <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
            ZIP Code
          </Typography>
          <TextField
            fullWidth size="small" type="text" variant="outlined"
            value={zip} onChange={(e) => setZip(e.target.value)}
          />

          {/* Password */}
          <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
            Password <span className="text-red-500">*</span>
          </Typography>
          <TextField
            size="small" placeholder="Enter Your password" type={showPassword ? "text" : "password"} variant="outlined" fullWidth
            value={password} onChange={(e) => setPassword(e.target.value)}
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
            size="small" placeholder="Enter Your password" type={ConfirmshowPassword ? "text" : "password"} variant="outlined" fullWidth
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleCToggle} edge="end">
                    {ConfirmshowPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Submit */}
          <Button type="submit" fullWidth className="!bg-teal-500 hover:!bg-blue-700" variant="contained" sx={{ mt: 3, borderRadius: 2 }}>
            Create Account
          </Button>

          <Box sx={{ display: "flex", justifyContent: "center" }} className="mt-2">
            <Link to="/" className="text-teal-500 hover:underline">Back to Login</Link>
          </Box>
        </Box>
      </Paper>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
        @ Task Manager 2025
      </Typography>
    </Box>
  );
}
