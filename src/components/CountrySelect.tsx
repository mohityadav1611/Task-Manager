import { useState } from "react";
import { TextField, MenuItem } from "@mui/material";

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
];

export default function CountrySelect({ value, onChange }: any) {
  const [country, setCountry] = useState("");

  return (
    <TextField
      select
      size="small"
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      
      variant="outlined"
    >
            <MenuItem value="">
        Select Country
      </MenuItem>

          {countries.map((c) => (
        <MenuItem key={c} value={c}>
          {c}
        </MenuItem>
      ))}
    </TextField>
  );
}
