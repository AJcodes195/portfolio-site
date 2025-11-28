import React from 'react';
import { Box, Container, Typography, Button, Stack, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ArrowDownIcon from '@mui/icons-material/ArrowDownward';
import CodeIcon from '@mui/icons-material/Code';

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #121212 0%, #1e1e1e 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #fafafa 100%)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Hero Section */}
          <Stack spacing={4} alignItems="center" textAlign="center">
            <motion.div variants={itemVariants}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 3,
                  py: 1,
                  borderRadius: '50px',
                  backgroundColor: 'rgba(66, 165, 245, 0.1)',
                  border: '1px solid rgba(66, 165, 245, 0.3)',
                }}
              >
                <CodeIcon sx={{ color: 'primary.main', fontSize: '1.2rem' }} />
                <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                  Full-Stack Java Developer
                </Typography>
              </Box>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                  fontWeight: 800,
                  background: 'linear-gradient(45deg, #1976d2, #42a5f5, #f73378)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                }}
              >
                Hi, I'm Ajay S Gowda
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h5"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 600,
                  lineHeight: 1.8,
                  fontSize: { xs: '1rem', sm: '1.25rem' },
                }}
              >
                Crafting scalable web applications with Spring Boot, React, and modern architecture. Passionate about clean code, microservices, and creating exceptional user experiences.
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 2 }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/projects')}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                    }}
                  >
                    View My Projects
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/contact')}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      borderWidth: 2,
                    }}
                  >
                    Get In Touch
                  </Button>
                </motion.div>
              </Stack>
            </motion.div>

            {/* Stats Section */}
            <motion.div variants={itemVariants} style={{ width: '100%', marginTop: '2rem' }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={4}
                justifyContent="center"
                sx={{
                  pt: 4,
                  borderTop: `1px solid ${theme.palette.divider}`,
                }}
              >
                {[
                  { label: 'Projects', value: '4+' },
                  { label: 'Technologies', value: '15+' },
                  { label: 'Experience', value: '1.5+ yrs' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Box textAlign="center">
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </motion.div>
                ))}
              </Stack>
            </motion.div>
          </Stack>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ textAlign: 'center', marginTop: '3rem' }}
          >
            <ArrowDownIcon sx={{ color: 'primary.main', fontSize: '2rem' }} />
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Home;
