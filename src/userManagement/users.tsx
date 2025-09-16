import React, { useState } from "react";
import {Box,Button,Typography,TextField,Grid, Table, TableHead, TableRow,TableCell,
  TableBody, Avatar, IconButton, Pagination,} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import CitySelect from "../components/CitySelect";
import StateSelect from "../components/StateSelect";
import CountrySelect from "../components/CountrySelect";
import Sidebar from "../components/Sidebar";
import UserModal from "./UserModal";

const usersData = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    address: "123 Main Street",
    city: "New York, NY, USA",
    zip: "10001",
    avatar: "https://i.pravatar.cc/40?img=1",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@email.com",
    address: "456 Oak Avenue",
    city: "Los Angeles, CA, USA",
    zip: "90210",
    avatar: "https://i.pravatar.cc/40?img=2",
  },
  {
    id: 3,
    name: "David Rodriguez",
    email: "david.rodriguez@email.com",
    address: "789 Pine Road",
    city: "Chicago, IL, USA",
    zip: "60601",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
];

const UserListPage = () => {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  // const [open,setOpen] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
const [openEdit, setOpenEdit] = useState(false);
const [selectedUser, setSelectedUser] = useState<any>(null);


  // Filter logic
  const filteredUsers = usersData.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box p={3}>
      <Sidebar />
      {/* Header */}
      <Box sx={{ flexGrow: 1, ml:"236px"}}>
      <Box display="flex"  justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h6" fontWeight="bold">
            Users
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your team members and user accounts
          </Typography>
        </Box>
        <Button onClick={()=>{setOpenAdd(true)}} variant="contained"  color="primary">
          + Add User
        </Button>
      </Box>

      {/* Filters */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        
            <Grid container spacing={2} mb={2}>
                 <Grid item xs={12} sm={6} md={2}>
                <TextField
          size="small"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        /></Grid>
            <Grid item xs={12} sm={6} md={2}>
            <CountrySelect
            value={country} 
            onChange={(val: string) => setCountry(val)} 
            disabled={false}
            />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
            <StateSelect
            value={state} 
            onChange={(val: string) => setState(val)} 
            disabled={false}
            /></Grid>
            <Grid item xs={12} sm={6} md={2}>
            <CitySelect
            value={city} 
            onChange={(val: string) => setCity(val)} 
            disabled={false}
            />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
            <Button
            variant="contained"
          onClick={() => {
            setSearch("");
            setCity("");
            setState("");
            setCountry("");
          }}
        >
          Clear Filters
        </Button>
        </Grid>
            </Grid>
        
      </Box>

      {/* Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>City</TableCell>
            <TableCell>Zip</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredUsers.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <Box display="flex" alignItems="center" gap={1}>
                  <Avatar src={user.avatar} alt={user.name} />
                  {user.name}
                </Box>
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.address}</TableCell>
              <TableCell>{user.city}</TableCell>
              <TableCell>{user.zip}</TableCell>
              <TableCell align="center">
                <IconButton  color="primary"
                onClick={()=>{
                  setSelectedUser(user);
                  setOpenEdit(true)
                }}>
                  <Edit fontSize="small" />
                </IconButton>
                <IconButton color="error">
                  <Delete fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
        <Typography variant="body2">
          Showing {filteredUsers.length} of {usersData.length} results
        </Typography>
        <Pagination count={2} color="primary" />
      </Box>
      </Box>
      <UserModal 
      openAdd= {openAdd} 
      openEdit={openEdit} 
      onClose={()=>{
          setOpenAdd(false);
          setOpenEdit(false);
      }} 
       selectedUser={selectedUser}
    onSave={(data) => {
    console.log("Saved User", data);
    setOpenAdd(false);
    setOpenEdit(false);
    }}
      />
    </Box>
  );
};

export default UserListPage;
