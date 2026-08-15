import { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Link, Stepper, Step, StepLabel } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowBackRounded, ArrowForwardRounded } from '@mui/icons-material';

const steps = ['Account Details', 'Personal Info', 'Complete'];

const Register = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  return (
    <Box 
      sx={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        bgcolor: 'background.default',
        p: 2
      }}
    >
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <Card sx={{ width: { xs: '100%', sm: 500 }, borderRadius: 4 }}>
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            <Box mb={4} textAlign="center">
              <Typography variant="h4" fontWeight={900} gutterBottom>Join the City</Typography>
              <Typography variant="body2" color="text.secondary">Step up and help shape your community</Typography>
            </Box>

            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}><StepLabel>{label}</StepLabel></Step>
              ))}
            </Stepper>

            {activeStep === 0 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                <TextField fullWidth label="Full Name" margin="normal" variant="outlined" />
                <TextField fullWidth label="Email Address" margin="normal" variant="outlined" />
              </motion.div>
            )}

            {activeStep === 1 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                <TextField fullWidth label="Residential Address" margin="normal" variant="outlined" multiline rows={2} />
                <TextField fullWidth label="Phone Number" margin="normal" variant="outlined" />
              </motion.div>
            )}

            {activeStep === 2 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                <Box textAlign="center">
                  <Typography variant="h6" gutterBottom>Almost there!</Typography>
                  <Typography variant="body2" color="text.secondary" mb={4}>
                    By clicking finish, you agree to our SmartCity Community Guidelines.
                  </Typography>
                  <Button fullWidth variant="contained" size="large" onClick={() => navigate('/login')}>
                    Finish & Get Started
                  </Button>
                </Box>
              </motion.div>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button disabled={activeStep === 0 || activeStep === 2} onClick={handleBack} startIcon={<ArrowBackRounded />}>
                Back
              </Button>
              {activeStep < 2 && (
                <Button variant="contained" onClick={handleNext} endIcon={<ArrowForwardRounded />}>
                  Next
                </Button>
              )}
            </Box>

            <Box textAlign="center" mt={4}>
              <Link component={RouterLink} to="/login" variant="body2" fontWeight={700}>
                Already registered? Sign In
              </Link>
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default Register;
