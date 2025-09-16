import React from 'react'
import { Box,Typography,TextField,Button,Checkbox,Paper,Grid, FormGroup,Avatar, FormControlLabel, } from '@mui/material'
import CitySelect from '../components/CitySelect'
import StateSelect from '../components/StateSelect'
import CountrySelect from '../components/CountrySelect'

const Profile = () => {
  return (
    <Box className="flex flex-col justify-center items-center min-h-screen bg-gray-100 p-2">
        
    <Box 
    sx={{width:800,
    height: 100,
    background: "linear-gradient(135deg, #2196F3 0%, #009688 100%)",
    borderRadius: "16px 16px 0 0",
    display:"flex",alignItems:"center"
    }}
    >
      <Box>
      <Avatar sx={{width:80,height:80,m:1,ml:4 }}>

      </Avatar>
      </Box>
      <Box display="flex" flexDirection="column">
      <Box>
        <Typography color='white' fontWeight="bold" variant="h5" sx={{ml:1}}>My Profile</Typography>
      </Box>
      <Box>
        <Typography className="text-gray-200"  variant="subtitle2"  sx={{ml:1}}>
          Manage Your account setting</Typography>
      </Box>
      </Box>
    </Box>
      <Paper elevation={3} sx={{ p: 4, width: { xs: "100%", sm: 400,md:800 },borderRadius: "0 0 16px 16px" }} >

{/* Form */}
        <Box component="form" noValidate>
          {/* First Name + Last Name */}
          <Grid container spacing={6} mb={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="!font-medium" gutterBottom>
                First Name <span className="text-red-500">*</span>
              </Typography>
              <TextField
                fullWidth size="small" variant="outlined" type="text"  
              />
              <Typography variant="subtitle2" color='textSecondary' className="!font-light" gutterBottom>
                Max 50 characters 
              </Typography>

            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="!font-medium" gutterBottom>
                Last Name <span className="text-red-500">*</span>
              </Typography>
              <TextField
                fullWidth size="small" variant="outlined" type="text"   
              />
              <Typography variant="subtitle2" color='textSecondary' className="!font-light" gutterBottom>
                Max 50 characters 
              </Typography>
            </Grid>
          </Grid>
          </Box>
          <Typography gutterBottom>
            Email Address <span className="text-red-600">*</span>
          </Typography>
          <TextField fullWidth size='small'variant='outlined'type='text'/>

        <Typography gutterBottom sx={{mt:2}}>
             Address 
          </Typography>
          <TextField fullWidth size='small'variant='outlined'type='text'/>
          <Typography variant="subtitle2" color='textSecondary' className="!font-light" gutterBottom>
                Max 100 characters 
              </Typography>

               {/* Country */}
                    
              
                        {/* State + City */}
                        <Grid container spacing={2} mb={2}>
                            <Grid item xs={12} sm={6} md={4}>
                            <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                          Country
                        </Typography>
                        <CountrySelect/>
                            </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                              State
                            </Typography>
                            <StateSelect />
                          </Grid>
                          <Grid item xs={12} sm={6} md={4}>
                            <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                              City
                            </Typography>
                            <CitySelect/>
                          </Grid>
                          {/* ZIP Code */}
                          <Grid item xs={12} sm={6} md={6}>
                        <Typography variant="subtitle1" className="!font-medium !mt-3" gutterBottom>
                          ZIP Code
                        </Typography>
                        
                        <TextField
                           size="small" type="text" variant="outlined"
                        />
                        <Typography variant="subtitle2" color='textSecondary' className="!font-light" gutterBottom>
                        3-4 digit 
                        </Typography>
                        </Grid>
                        </Grid>
                        <hr></hr>
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <FormGroup>
                        <FormControlLabel control={<Checkbox />} label="Change Password" />
                    </FormGroup>
                </Box>

                {/* Sign in Button */}
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={6}>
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
                    Update Profile
                </Button>
                </Grid>
                 <Grid item xs={12} sm={6} md={6}>
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        backgroundColor: "gray",
                        "&:hover": { backgroundColor: "blue" },
                        py: 1.5,
                        fontSize: "1rem",
                        textTransform: "none",
                    }}
                >
                   Cancel
                </Button>
                </Grid>
                </Grid>

              
                        


      </Paper>
    </Box>
  )
}

export default Profile
