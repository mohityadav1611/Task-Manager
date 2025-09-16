import { Card, CardContent, Typography, Box } from "@mui/material";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";

const Calendar = () => {
  return (
    <Card sx={{ mt: 1 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Calendar
        </Typography>
        <Box sx={{ height:250}}>
        <DateCalendar defaultValue={dayjs()} sx={{ height: "100%" }} />
        </Box>
      </CardContent>
    </Card>
  );
};

export default Calendar;
