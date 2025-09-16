import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  TextField,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Delete, Edit } from "@mui/icons-material";

const states = [
  // India
  { id: 1, country: "India", name: "Maharashtra" },
  { id: 2, country: "India", name: "Karnataka" },
  { id: 3, country: "India", name: "Rajasthan" },

  // United States
  { id: 4, country: "United States", name: "California" },
  { id: 5, country: "United States", name: "Texas" },
  { id: 6, country: "United States", name: "New York" },

  // United Kingdom
  { id: 7, country: "United Kingdom", name: "England" },
  { id: 8, country: "United Kingdom", name: "Scotland" },
  { id: 9, country: "United Kingdom", name: "Wales" },

  // Canada
  { id: 10, country: "Canada", name: "Ontario" },
  { id: 11, country: "Canada", name: "Quebec" },
  { id: 12, country: "Canada", name: "British Columbia" },

  // Australia
  { id: 13, country: "Australia", name: "New South Wales" },
  { id: 14, country: "Australia", name: "Victoria" },
  { id: 15, country: "Australia", name: "Queensland" },
];


const State = () => {
  const [openAdd, setOpenAdd] = useState(false);

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Pagination handlers
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

//   city drop down
const countries = [...new Set(states.map((s) => s.country))];
const [selectedCountry, setSelectedCountry] = useState("All");
const filteredStates =
  selectedCountry === "All"
    ? states
    : states.filter((s) => s.country === selectedCountry);



  return (
    <Box sx={{ p: 2 }}  className="bg-slate-200" >
      {/* Navbar */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: "white" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ color: "black", fontWeight: 600 }}>
            States
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button
            onClick={() => setOpenAdd(true)}
            variant="contained"
            color="primary"
            sx={{ textTransform: "none", borderRadius: "8px" }}
          >
            + Add State
          </Button>
        </Toolbar>
      </AppBar>

      {/* Search Bar */}
      <Box display="flex">
      <Box sx={{ my: 2 }}>
        <TextField
          variant="outlined"
          placeholder="Search countries..."
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>
      <Box sx={{mt:2}}>

    <FormControl size="small" sx={{ minWidth: 180, ml: 2 }} variant="outlined"> 
        <Select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            displayEmpty
        >
    <MenuItem value="All">All Countries</MenuItem>
    {countries.map((c) => (
      <MenuItem key={c} value={c}>
        {c}
      </MenuItem>
    ))}
  </Select>
</FormControl>

      </Box>
      </Box>

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: "10px" }}>
        <Table>
          {/* Table Head */}
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>State Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Country Name</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
  {filteredStates
    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    .map((state) => (
      <TableRow key={state.id}>
        <TableCell>{state.name}</TableCell>
        <TableCell>{state.country}</TableCell>
        <TableCell align="right">
          <IconButton color="primary" size="small">
            <Edit fontSize="small" />
          </IconButton>
          <IconButton sx={{ color: "red" }} size="small">
            <Delete fontSize="small" />
          </IconButton>
        </TableCell>
      </TableRow>
    ))}
</TableBody>

        </Table>

        {/* Pagination */}
<TablePagination
  component="div"
  count={filteredStates.length} // <-- yaha change
  page={page}
  onPageChange={handleChangePage}
  rowsPerPage={rowsPerPage}
  onRowsPerPageChange={handleChangeRowsPerPage}
  rowsPerPageOptions={[5, 10, 25]}
/>

      </TableContainer>
    </Box>
  );
};

export default State;
