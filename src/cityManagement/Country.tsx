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
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Delete, Edit } from "@mui/icons-material";

const countries = [
  { id: 1, name: "India" },
  { id: 2, name: "United States" },
  { id: 3, name: "United Kingdom" },
  { id: 4, name: "Canada" },
  { id: 5, name: "Germany" },
  { id: 6, name: "France" },
  { id: 7, name: "Australia" },
  { id: 8, name: "Japan" },
  { id: 9, name: "Brazil" },
  { id: 10, name: "South Africa" },
];

const Country = () => {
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

  return (
    <Box sx={{ p: 2 }}  className="bg-slate-200" >
      {/* Navbar */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: "white" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ color: "black", fontWeight: 600 }}>
            Countries
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Button
            onClick={() => setOpenAdd(true)}
            variant="contained"
            color="primary"
            sx={{ textTransform: "none", borderRadius: "8px" }}
          >
            + Add Country
          </Button>
        </Toolbar>
      </AppBar>

      {/* Search Bar */}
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

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: "10px" }}>
        <Table>
          {/* Table Head */}
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Country Name</TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
            {countries
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((country) => (
                <TableRow key={country.id}>
                  <TableCell>{country.name}</TableCell>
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
          count={countries.length}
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

export default Country;
