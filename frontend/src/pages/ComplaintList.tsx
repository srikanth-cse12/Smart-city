import { Box, Typography, Chip, Card, CardContent, alpha, useTheme } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { useState, useEffect } from 'react';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'Tracking ID', width: 120, renderCell: (p) => <Typography fontWeight={700} fontSize="0.85rem">{p.value}</Typography> },
  { field: 'category', headerName: 'Incident Type', width: 180 },
  { field: 'description', headerName: 'Narrative', flex: 1, minWidth: 200 },
  { field: 'date', headerName: 'Filed On', width: 130 },
  {
    field: 'priority',
    headerName: 'Severity',
    width: 120,
    renderCell: (params) => {
      const color = params.value === 'Critical' ? 'error' : params.value === 'Warning' ? 'warning' : 'info';
      return <Chip label={params.value} color={color} size="small" variant="filled" sx={{ fontWeight: 800, fontSize: '0.7rem' }} />;
    },
  },
  {
    field: 'status',
    headerName: 'Stage',
    width: 140,
    renderCell: (params: any) => {
      const color = params.value === 'Resolved' ? 'success' : params.value === 'Active' ? 'warning' : 'primary';
      return (
        <Box display="flex" alignItems="center" gap={1}>
           <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: `${color}.main` }} />
           <Typography variant="body2" fontWeight={700}>{params.value}</Typography>
        </Box>
      );
    },
  },
];

const mockRows = [
  { id: 'CITY-2041', category: 'Energy/Grid', description: 'Transformer flickering at North Gate', date: '2024-03-24', priority: 'Critical', status: 'Active' },
  { id: 'CITY-1982', category: 'Transportation', description: 'Pothole restoration required on 5th Ave', date: '2024-03-23', priority: 'Warning', status: 'In Review' },
  { id: 'CITY-1873', category: 'Environment', description: 'Illegal dumping reported in Sector 9', date: '2024-03-22', priority: 'Warning', status: 'Resolved' },
  { id: 'CITY-1562', category: 'Safety', description: 'Hydrant leak on Broadway', date: '2024-03-15', priority: 'Nominal', status: 'Resolved' },
];

const ComplaintList = () => {
  const theme = useTheme();
  const [rows, setRows] = useState(mockRows);

  useEffect(() => {
    const cached = JSON.parse(localStorage.getItem("recent_complaints") || "[]");
    setRows([...cached, ...mockRows]);
  }, []);
  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h3" fontWeight={900} letterSpacing={-2} gutterBottom>
          Case Archive
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review your tracking history and case resolutions.
        </Typography>
      </Box>

      <div>
        <Card sx={{ border: 'none' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ height: 650, width: '100%', '& .MuiDataGrid-root': { border: 'none' } }}>
              <DataGrid
                rows={rows}
                columns={columns}
                initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
                pageSizeOptions={[10, 20]}
                disableRowSelectionOnClick
                sx={{
                  '& .MuiDataGrid-columnHeaders': {
                    bgcolor: 'action.hover',
                    color: 'text.secondary',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em'
                  },
                  '& .MuiDataGrid-cell': {
                    borderColor: 'divider',
                  },
                  '& .MuiDataGrid-row:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.02)
                  }
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </div>
    </Box>
  );
};

export default ComplaintList;
