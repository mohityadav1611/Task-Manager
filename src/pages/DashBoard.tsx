import React from "react";
import Navbar from "../components/NavBar";
import Sidebar from "../components/Sidebar";
import { Box,Grid } from "@mui/material";
import CardComponent from "../components/CardComponent";
import RecentTask from "../components/RecentTask";
import Calendar from "../components/Calendar";
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const DashBoard = () => {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* Navbar */}
        <Navbar />
        <Box sx={{p:2,mt:"64px"}}>
          <CardComponent/>
        </Box>
         <Grid container spacing={2} sx={{p:2}}>
            <Grid item xs={12} md={8}>
              <RecentTask/>
            </Grid>
            <Grid item xs={12} md={4}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Calendar/>
              </LocalizationProvider>
            </Grid>
          </Grid>
      </Box>
    </Box>
  );
};

export default DashBoard;
