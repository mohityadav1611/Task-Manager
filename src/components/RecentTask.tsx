import {Table,TableBody,TableCell,TableHead,TableRow,Typography, Box, Paper,} from "@mui/material";

const tasks = [
  { name: "Update user interface", due: "Dec 28, 2025", priority: "High", status: "In Progress" },
  { name: "Database optimization", due: "Dec 30, 2025", priority: "Medium", status: "Pending" },
  { name: "Security audit", due: "Jan 5, 2025", priority: "High", status: "Completed" },
];

const RecentTasks = () => {
  return (
    <Box sx={{ mt: 1 }}>
        <Paper  elevation={1} sx={{p:2}} >
      <Typography variant="h6" gutterBottom>
        Recent Tasks
      </Typography></Paper>

      <Paper elevation={3} sx={{ overflowX: "auto", p: 2, boxShadow: "0px 2px 4px rgba(0,0,0,0.1), 0px 4px 6px rgba(0,0,0,0.1)", }}>
        <Table>
          <TableHead >
            <TableRow>
              <TableCell sx={{color:"text.secondary" }}>Task Name</TableCell>
              <TableCell sx={{color:"text.secondary" }} >Due Date</TableCell>
              <TableCell sx={{color:"text.secondary" }} >Priority</TableCell>
              <TableCell sx={{color:"text.secondary" }} >Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((task, idx) => (
              <TableRow
                key={idx}
                sx={{
                  "&:hover": { backgroundColor: "action.hover", cursor: "pointer" },
                }}
              >
                <TableCell>{task.name}</TableCell>
                <TableCell>{task.due}</TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      color:
                        task.priority === "High"
                          ? "red"
                          : task.priority === "Medium"
                          ? "orange"
                          : "green",
                    }}
                  >
                    {task.priority}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      color:
                        task.status === "Completed"
                          ? "green"
                          : task.status === "In Progress"
                          ? "blue"
                          : "orange",
                    }}
                  >
                    {task.status}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default RecentTasks;
