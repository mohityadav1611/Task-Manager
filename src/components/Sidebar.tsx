import React from "react";
import {Drawer, List,ListItem,ListItemButton,ListItemIcon, ListItemText, Divider, Typography,
  Box,Avatar} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import TaskIcon from "@mui/icons-material/Task";
import PeopleIcon from "@mui/icons-material/People";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PublicIcon from "@mui/icons-material/Public";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import FlagIcon from "@mui/icons-material/Flag";

const drawerWidth = 240;

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "white",
          color: "black",
          
        },
      }}
    >
      {/* Top Section - Logo */}
      <Box className="flex items-center gap-3 px-4 py-3">
        <Box>
        <Avatar
              alt="User"
              src="task.png"
              sx={{ width: 32, height: 32 }}
            />
            </Box>
            <Box display="flex" flexDirection="column">
        <Typography variant="h6" className="font-bold">
          TaskFlow
        </Typography>    
      
      <Typography
                    variant="subtitle1"
                    color="text.secondary"
                >
              Task Manager
                </Typography>
                </Box>
                </Box>

      <Divider />

      {/* Notification Section */}
      <List>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <NotificationsIcon />
            </ListItemIcon>
            <ListItemText primary="Notification" />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider />

      {/* Main Section */}
      <Typography variant="subtitle2" className="px-4 py-2 text-gray-500">
        Main
      </Typography>
      <List>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <TaskIcon />
            </ListItemIcon>
            <ListItemText primary="Task" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText primary="Users" />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider />

      {/* Settings Section */}
      <Typography variant="subtitle2" className="px-4 py-2 text-gray-500">
        Settings
      </Typography>
      <List>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <PublicIcon />
            </ListItemIcon>
            <ListItemText primary="Country" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <FlagIcon />
            </ListItemIcon>
            <ListItemText primary="State" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <LocationCityIcon />
            </ListItemIcon>
            <ListItemText primary="City" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
