import { AppBar, Toolbar, IconButton, Typography, Box, Badge, Avatar, useTheme, alpha } from '@mui/material';
import { Menu, Notifications, Brightness4, Brightness7, Search } from '@mui/icons-material';
import { useStore } from '../../store/useStore.ts';

const Navbar = () => {
  const { toggleSidebar, themeMode, toggleTheme, user } = useStore();
  const theme = useTheme();

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1, 
        backgroundColor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: 'blur(12px)',
        color: 'text.primary',
        boxShadow: 'none',
        borderBottom: `1px solid ${theme.palette.divider}`
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleSidebar}
            sx={{ mr: 2, bgcolor: themeMode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}
          >
            <Menu />
          </IconButton>
          
          <Typography variant="h5" noWrap component="div" sx={{ fontWeight: 800, background: 'linear-gradient(45deg, #aa3bff, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: -1 }}>
            SmartCity Hub
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', px: 2, py: 0.5, borderRadius: 2, bgcolor: 'action.hover', border: '1px solid', borderColor: 'divider', mr: 2 }}>
            <Search sx={{ fontSize: 20, color: 'text.secondary', mr: 1 }} />
            <Typography variant="body2" color="text.secondary">Search complaints...</Typography>
          </Box>

          <IconButton onClick={toggleTheme} color="inherit">
            {themeMode === 'dark' ? <Brightness7 fontSize="small" /> : <Brightness4 fontSize="small" />}
          </IconButton>
          
          <IconButton color="inherit">
            <Badge badgeContent={4} color="primary">
              <Notifications fontSize="small" />
            </Badge>
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 1, pl: 2, borderLeft: '1px solid', borderColor: 'divider' }}>
            <Box textAlign="right" sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>{user?.name}</Typography>
              <Typography variant="caption" color="text.secondary">{user?.role === 'ADMIN' ? 'Governor' : 'Verified Citizen'}</Typography>
            </Box>
            <Avatar 
              sx={{ 
                bgcolor: 'primary.main', 
                width: 38, 
                height: 38,
                boxShadow: '0 4px 12px rgba(170, 59, 255, 0.3)'
              }}
            >
              {user?.name?.charAt(0)}
            </Avatar>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
