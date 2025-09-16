import React from "react";
import { AppBar, Toolbar, Typography, InputBase, IconButton, Avatar, Box } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";

const drawerWidth = 240;

const Navbar = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`, // Sidebar ke width ke hisaab se
        ml: `${drawerWidth}px`,
        backgroundColor: "white",
        color: "black",
        boxShadow: 1,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
      className="px-4"
    >
      <Toolbar className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        {/* Left Side - Search */}
        <Box
          className="flex items-center bg-gray-100 rounded-full px-3 py-1 w-full sm:w-[300px]"
        >
          <SearchIcon className="text-gray-500" />
          <InputBase
            placeholder="Search..."
            className="ml-2 flex-1"
            sx={{ fontSize: "0.9rem" }}
          />
        </Box>

        {/* Right Side - Notification + Avatar + Username */}
        <Box className="flex items-center gap-4 self-end sm:self-auto">
          <IconButton>
            <NotificationsIcon />
          </IconButton>
          <Box className="flex items-center gap-2">
            <Avatar alt="User" src="task.png" sx={{ width: 32, height: 32 }} />
            <Typography variant="body1" className="font-medium text-sm sm:text-base">
              Mohit Yadav
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
