
import { TextField, MenuItem } from "@mui/material";

const cities = [
  "Mumbai",
  "Pune",
  "Bangalore",
  "Chennai",
  "Delhi",
];

export default function CitySelect({ value, onChange, disabled }: any) {
  

  return (
    <TextField
      select
      fullWidth
      size="small"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      variant="outlined"
    >
      <MenuItem value="">
        Select City
      </MenuItem>

      {cities.map((c) => (
        <MenuItem key={c} value={c}>
          {c}
        </MenuItem>
      ))}
    </TextField>
  );
}
