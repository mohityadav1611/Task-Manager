import { useState } from "react";
import { TextField, MenuItem } from "@mui/material";

const states = [
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Gujarat",
];

export default function StateSelect({ value, onChange, disabled }: any) {
  const [state, setState] = useState("");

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
        Select State
      </MenuItem>

      {states.map((s) => (
        <MenuItem key={s} value={s}>
          {s}
        </MenuItem>
      ))}
    </TextField>
  );
}
