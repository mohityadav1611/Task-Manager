import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import { AccessTime, CheckCircle, Warning, People } from "@mui/icons-material";
import { green } from "@mui/material/colors";

const stats = [
  { label: "Pending Tasks", value: 24, icon: <AccessTime />, color: "orange" },
  { label: "Completed Tasks", value: 142, icon: <CheckCircle />, color: "green" },
  { label: "Overdue Tasks", value: 7, icon: <Warning />, color: "red" },
  { label: "Active Users", value: 18, icon: <People />, color: "blue" },
];

const CardComponent = () => {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Welcome back, Mohit!
      </Typography>
      <Typography variant="body2" sx={{ mb: 3 }}>
        Here’s what’s happening today in your workspace.
      </Typography>

      <Grid container spacing={2}>
        {stats.map((item, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Card sx={{ display: "flex", alignItems: "center",justifyContent:"space-between", p: 2 }}>
              
              {/* Text Content */}
              <CardContent sx={{ p: 0 }}>
                <Typography variant="body2"  color="textSecondary">{item.label}</Typography>
                <Typography variant="h6"  className="!font-bold" color="textPrimary">
                  {item.value}
                </Typography>
              </CardContent>
              {/* Icon Box */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",                  
                  // width: 50,
                  // height: 50,
                  borderRadius: "50%",
                  backgroundColor: green, // light background color
                  color: item.color,
                  fontSize: 30,
                }}
              >
                {item.icon}
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CardComponent;
