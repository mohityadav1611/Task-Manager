import React, { useEffect, useState } from "react";
import {Dialog,DialogTitle, DialogContent,DialogActions,Button,Box,Grid,Typography,
  TextField,InputAdornment,IconButton,
  Avatar,} from "@mui/material";
import CountrySelect from "../components/CountrySelect";
import StateSelect from "../components/StateSelect";
import CitySelect from "../components/CitySelect";
import { Visibility, VisibilityOff } from "@mui/icons-material";

interface UserModalProps {
  openAdd: boolean;
  openEdit: boolean;
  onClose: () => void;
  selectedUser?: any;
  onSave: (data: any) => void;
}

const UserModal = ({
  openAdd,
  openEdit,
  onClose,
  selectedUser,
  onSave,
}: UserModalProps) => {
  // Add User States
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
  const [showPassword, setShowPassword] = useState(false);
  const [ConfirmshowPassword, setConfirmShowPassword] = useState(false);

  const handleToggle = () => setShowPassword((prev) => !prev);
  const handleCToggle = () => setConfirmShowPassword((prev) => !prev);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      firstName,
      lastName,
      email,
      address,
      zip,
      country,
      state,
      city,
      password,
    });

    // Reset
    setFirstName("");
    setLastName("");
    setEmail("");
    setAddress("");
    setZip("");
    setCountry("");
    setState("");
    setCity("");
    setPassword("");
    setConfirmPassword("");
  };

  // ---------- Edit Modal Logic ----------
  const [editData, setEditData] = useState<any>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    country: "",
    state: "",
    city: "",
    zip: "",
  });

  useEffect(() => {
    if (openEdit && selectedUser) {
      setEditData(selectedUser);
    }
  }, [openEdit, selectedUser]);

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSave = () => {
    onSave(editData);
    onClose();
  };

  return (
    <div>
      {/* ADD USER DIALOG */}
      <Dialog
        open={openAdd}
        onClose={onClose}
        PaperProps={{
          sx: {
            width: "800px",
            maxWidth: "none",
            height: "600px",
          },
        }}
      >
        <DialogTitle>Add User</DialogTitle>
        <DialogContent>
          <Box component="form" noValidate onSubmit={handleSubmit}>
            {/* First Name + Last Name */}
            <Grid container spacing={2} mb={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  First Name <span className="text-red-500">*</span>
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  variant="outlined"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  Last Name <span className="text-red-500">*</span>
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  variant="outlined"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </Grid>
            </Grid>

            {/* Email */}
            <Typography variant="subtitle1" gutterBottom>
              Email Address <span className="text-red-500">*</span>
            </Typography>
            <TextField
              fullWidth
              size="small"
              type="email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* Address */}
            <Typography variant="subtitle1" gutterBottom>
              Address
            </Typography>
            <TextField
              fullWidth
              size="small"
              type="text"
              variant="outlined"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <Grid container spacing={2} mb={2}>
              {/* Country */}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  Country
                </Typography>
                <CountrySelect value={country} onChange={setCountry} />
              </Grid>
              {/* State */}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  State
                </Typography>
                <StateSelect
                  value={state}
                  onChange={setState}
                  disabled={!country}
                />
              </Grid>
              {/* City */}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  City
                </Typography>
                <CitySelect value={city} onChange={setCity} disabled={!state} />
              </Grid>
              {/* ZIP */}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  ZIP Code
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  type="text"
                  variant="outlined"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                />
              </Grid>

              {/* Password */}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  Password <span className="text-red-500">*</span>
                </Typography>
                <TextField
                  size="small"
                  placeholder="Enter Your password"
                  type={showPassword ? "text" : "password"}
                  variant="outlined"
                  fullWidth
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
              </Grid>

              {/* Confirm Password */}
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>
                  Confirm Password <span className="text-red-500">*</span>
                </Typography>
                <TextField
                  size="small"
                  placeholder="Enter Your password"
                  type={ConfirmshowPassword ? "text" : "password"}
                  variant="outlined"
                  fullWidth
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={handleCToggle} edge="end">
                          {ConfirmshowPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>

            <DialogActions>
              <Button variant="contained" color="primary" type="submit">
                Save
              </Button>
              <Button onClick={onClose}>Cancel</Button>
            </DialogActions>
          </Box>
        </DialogContent>
      </Dialog>

      
     {/* EDIT USER DIALOG */}
<Dialog
  open={openEdit}
  onClose={onClose}
  PaperProps={{
    sx: {
      width: { sm: "400px", md: "800px" },
      maxWidth: "none",
      height: "auto",
    },
  }}
>
  <DialogTitle>Edit User</DialogTitle>

  <DialogContent dividers>
    {/* Main Flex Container */}
    <Box display="flex" gap={4} flexDirection={{ xs: "column", md: "row" }}>
      
      {/* LEFT SIDE - FORM */}
      <Box flex={1}>
        <Grid container spacing={2}>
          {/* First Name + Last Name */}
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle1" gutterBottom>
              First Name <span className="text-red-500">*</span>
            </Typography>
            <TextField
              fullWidth
              size="small"
              name="firstName"
              value={editData.firstName}
              onChange={handleEditChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle1" gutterBottom>
              Last Name <span className="text-red-500">*</span>
            </Typography>
            <TextField
              fullWidth
              size="small"
              name="lastName"
              value={editData.lastName}
              onChange={handleEditChange}
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12}>
            <Typography variant="subtitle1" gutterBottom>
              Email ID <span className="text-red-500">*</span>
            </Typography>
            <TextField
              fullWidth
              size="small"
              type="email"
              name="email"
              value={editData.email}
              onChange={handleEditChange}
            />
          </Grid>

          {/* Address */}
          <Grid item xs={12}>
            <Typography variant="subtitle1" gutterBottom>
              Address
            </Typography>
            <TextField
              fullWidth
              size="small"
              name="address"
              value={editData.address}
              onChange={handleEditChange}
            />
          </Grid>

          {/* Country / State / City */}
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>
              Country
            </Typography>
            <CountrySelect
              value={editData.country}
              onChange={(val: any) => setEditData({ ...editData, country: val })}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>
              State
            </Typography>
            <StateSelect
              value={editData.state}
              onChange={(val:any) => setEditData({ ...editData, state: val })}
              disabled={!editData.country}
            />
          </Grid>

          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>
              City
            </Typography>
            <CitySelect
              value={editData.city}
              onChange={(val:any) => setEditData({ ...editData, city: val })}
              disabled={!editData.state}
            />
          </Grid>

          {/* ZIP */}
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" gutterBottom>
              ZIP Code
            </Typography>
            <TextField
              fullWidth
              size="small"
              name="zip"
              value={editData.zip}
              onChange={handleEditChange}
            />
          </Grid>

          {/* Change Password */}
          <Grid item xs={12}>
            <Box display="flex" alignItems="center" gap={1}>
              <input
                type="checkbox"
                checked={editData.changePassword || false}
                onChange={(e) =>
                  setEditData({ ...editData, changePassword: e.target.checked })
                }
              />
              <Typography>Change Password</Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Actions */}
        <Box mt={2} display="flex" gap={2}>
          <Button onClick={onClose} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleEditSave} color="primary" variant="contained">
            Save Changes
          </Button>
        </Box>
      </Box>

      {/* RIGHT SIDE - PROFILE IMAGE */}
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="flex-start"
        flexShrink={0}
        width={{ xs: "100%", md: "200px" }}
      >
        <Avatar
              src={editData.profileImage || undefined} // agar image nahi to default letter show hoga
              alt="Profile"
              sx={{
                width: 120,
                height: 120,
                mb: 1.5, // margin bottom
              }}
        />

        <Button variant="outlined" component="label" size="small">
          Upload New
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = () =>
                  setEditData({
                    ...editData,
                    profileImage: reader.result as string,
                  });
                reader.readAsDataURL(file);
              }
            }}
          />
        </Button>

        <Button
              color="error"
              size="small"
              sx={{ mt: 1 }}
              disabled={!editData.profileImage} // <- image na ho to disable
              onClick={() => setEditData({ ...editData, profileImage: "" })}
            >
              Remove
          </Button>

      </Box>
    </Box>
  </DialogContent>
</Dialog>

    </div>
  );
};

export default UserModal;
