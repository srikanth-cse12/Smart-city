import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useStore } from '@/store/useStore';
import { Outlet, Navigate } from 'react-router-dom';
import { Topbar } from './Topbar';
import { Sidebar } from './Sidebar';
import BottomNav from './BottomNav.tsx';

const Layout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user } = useStore();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', bgcolor: '#0F172A', overflow: 'hidden' }}>
      <Topbar />
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {!isMobile && <Sidebar />}
        <Box
          component="main"
          sx={{
            flex: 1,
            overflowY: 'auto',
            p: { xs: 2, md: 4 },
            ml: { md: '80px' }, // Offset for the fixed sidebar
            pb: { xs: 15, md: 10 }, // Generous bottom padding to ensure submit visibility
            position: 'relative'
          }}
        >
          <Outlet />
        </Box>
      </Box>
      {isMobile && <BottomNav />}
    </Box>
  );
};

export default Layout;
