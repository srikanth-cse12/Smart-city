import { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Link, IconButton, InputAdornment } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { Visibility, VisibilityOff, ArrowForwardRounded } from '@mui/icons-material';
import { useStore } from '../store/useStore.ts';
import heroImg from '../assets/hero.png';

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'USER' | 'ADMIN'>('USER');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Predefined credentials requested by the user
    const users = [
      { email: 'srikanth@gmail.com', password: 'srikanth', name: 'Srikanth' },
      { email: 'dileep@gmail.com', password: 'jaganfan', name: 'Dileep' }
    ];

    const validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
      setUser({
        id: validUser.email,
        name: validUser.name,
        email: validUser.email,
        role: role,
      });
      navigate(role === 'ADMIN' ? '/admin' : '/dashboard');
    } else {
      setError('Invalid credentials. Please check your email and password.');
    }
  };

  return (
    <Box 
      sx={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        bgcolor: 'background.default',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Background Decor */}
      <Box sx={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(170, 59, 255, 0.15) 0%, transparent 70%)' }} />
      <Box sx={{ position: 'absolute', bottom: -100, left: -100, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(192, 132, 252, 0.15) 0%, transparent 70%)' }} />

      <div>
        <Card sx={{ width: { xs: '90vw', sm: 440 }, p: 2, overflow: 'visible' }}>
          <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
            <Box textAlign="center" mb={4}>
              <img 
                src={heroImg} 
                width="80" 
                style={{ marginBottom: 16, marginLeft: 'auto', marginRight: 'auto' }}
              />
              <Typography variant="h4" fontWeight={900} letterSpacing={-1.5}>
                Digital India <span style={{ color: '#FF9933' }}>Hub</span>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Secure access to Smart City infrastructure
              </Typography>
            </Box>

            <form onSubmit={handleLogin}>
              <Box sx={{ mb: 3, p: 0.5, bgcolor: 'action.hover', borderRadius: 2, display: 'flex' }}>
                <Button 
                  fullWidth 
                  variant={role === 'USER' ? 'contained' : 'text'}
                  onClick={() => setRole('USER')}
                  sx={{ borderRadius: 1.5 }}
                >
                  Citizen
                </Button>
                <Button 
                  fullWidth 
                  variant={role === 'ADMIN' ? 'contained' : 'text'}
                  color="secondary"
                  onClick={() => setRole('ADMIN')}
                  sx={{ borderRadius: 1.5 }}
                >
                  Gov Admin
                </Button>
              </Box>

              {error && (
                <Typography color="error" variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center', fontWeight: 600 }}>
                  {error}
                </Typography>
              )}

              <TextField
                fullWidth label="Email Address" variant="outlined" margin="normal" required
                placeholder="citizen@india.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                fullWidth label="Password" type={showPassword ? 'text' : 'password'} variant="outlined" margin="normal" required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit" fullWidth variant="contained" size="large"
                endIcon={<ArrowForwardRounded />}
                sx={{ mt: 4, mb: 2, height: 52, background: 'linear-gradient(45deg, #FF9933 30%, #138808 90%)' }}
              >
                Enter Portal
              </Button>

              <Typography variant="body2" textAlign="center" color="text.secondary" mb={2}>
                New to the city? <Link component={RouterLink} to="/register" fontWeight={700}>Create an account</Link>
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 3, opacity: 0.7 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2px', mr: 1.5 }}>
                  <Box sx={{ width: 24, height: 2, bgcolor: '#FF9933' }} />
                  <Box sx={{ width: 24, height: 2, bgcolor: '#FFFFFF' }} />
                  <Box sx={{ width: 24, height: 2, bgcolor: '#138808' }} />
                </Box>
                <Typography variant="caption" sx={{ letterSpacing: 1.5, fontWeight: 700, color: 'text.secondary' }}>
                  PROUDLY MADE IN INDIA
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>
      </div>
    </Box>
  );
};

export default Login;
