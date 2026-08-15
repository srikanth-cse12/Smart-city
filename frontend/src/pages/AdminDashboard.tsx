import { Box, Typography, Card, CardContent, Chip, Grid, Avatar, alpha, useTheme, Button, IconButton } from '@mui/material';
import { MoreVertRounded, AssignmentIndRounded, SpeedRounded } from '@mui/icons-material';

const stages = ['Dispatch queue', 'On route', 'Field work', 'Final Review'];

const mockComplaints = [
  { id: 'CITY-2041', category: 'Energy/Grid', stage: 'Dispatch queue', severity: 'Critical', reportedBy: 'John D.' },
  { id: 'CITY-2045', category: 'Safety', stage: 'Dispatch queue', severity: 'High', reportedBy: 'Sarah K.' },
  { id: 'CITY-1982', category: 'Transportation', stage: 'Field work', severity: 'Medium', reportedBy: 'Mike L.' },
  { id: 'CITY-1620', category: 'Environment', stage: 'Final Review', severity: 'Low', reportedBy: 'Resident-9' },
];

const KanbanCard = ({ complaint }: any) => {
  const theme = useTheme();
  return (
    <Card sx={{ mb: 2, border: '1px solid', borderColor: 'divider', '&:hover': { transform: 'translateY(-2px)', cursor: 'grab' }, transition: 'all 0.2s' }}>
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box display="flex" justifyContent="space-between" mb={1.5}>
          <Typography variant="caption" fontWeight={800} color="text.secondary">
            {complaint.id}
          </Typography>
          <Chip
            label={complaint.severity}
            size="small"
            sx={{ 
                height: 20, 
                fontSize: 10, 
                fontWeight: 900,
                bgcolor: complaint.severity === 'Critical' ? alpha(theme.palette.error.main, 0.1) : 'action.selected',
                color: complaint.severity === 'Critical' ? 'error.main' : 'text.primary'
            }}
          />
        </Box>
        <Typography variant="body2" fontWeight={700} mb={2}>
          {complaint.category} Issue
        </Typography>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center" gap={1}>
            <Avatar sx={{ width: 22, height: 22, fontSize: 10, bgcolor: 'primary.main' }}>J</Avatar>
            <Typography variant="caption" fontWeight={600} color="text.secondary">{complaint.reportedBy}</Typography>
          </Box>
          <IconButton size="small">
            <MoreVertRounded fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

const AdminDashboard = () => {
  const theme = useTheme();
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h3" fontWeight={900} letterSpacing={-2} gutterBottom>
            Civil Control Center
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Dispatch autonomous units and manage infrastructure responses.
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
           <Button variant="outlined" startIcon={<SpeedRounded />} sx={{ borderRadius: 3, fontWeight: 800 }}>Efficiency Audit</Button>
           <Button variant="contained" startIcon={<AssignmentIndRounded />} sx={{ borderRadius: 3, fontWeight: 800 }}>Auto-Assign All</Button>
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ minHeight: '600px', height: '100%', pb: 4 }}>
        {stages.map((stage) => (
          <Grid size={{ xs: 12, md: 3 }} key={stage} sx={{ height: '100%' }}>
            <Box
              sx={{
                bgcolor: alpha(theme.palette.background.paper, 0.5),
                p: 2,
                borderRadius: 4,
                height: '100%',
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                 <Typography variant="subtitle2" fontWeight={800} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {stage}
                 </Typography>
                 <Chip label={mockComplaints.filter(c => c.stage === stage).length} size="small" variant="outlined" sx={{ fontWeight: 800 }} />
              </Box>

              <Box sx={{ flexGrow: 1, overflowY: 'auto', pr: 0.5 }}>
                {mockComplaints
                  .filter(c => c.stage === stage)
                  .map((complaint) => (
                    <div key={complaint.id}>
                      <KanbanCard complaint={complaint} />
                    </div>
                  ))}
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
