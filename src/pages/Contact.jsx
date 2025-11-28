import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';

const Contact = () => {
  const theme = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create mailto link
    const mailtoLink = `mailto:ajaygoudar21@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: EmailIcon,
      title: 'Email',
      value: 'ajaygoudar21@gmail.com',
      href: 'mailto:ajaygoudar21@gmail.com',
    },
    {
      icon: PhoneIcon,
      title: 'Phone',
      value: '+91 9353794677',
      href: 'tel:+919353794677',
    },
    {
      icon: LocationOnIcon,
      title: 'Location',
      value: 'Dharwad, Karnataka, India',
      href: '#',
    },
  ];

  return (
    <Box sx={{ py: 8, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ mb: 6, textAlign: 'center' }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                mb: 2,
                background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Get In Touch
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
              Have a project in mind? Feel free to reach out and let's discuss how I can help you.
            </Typography>
          </Box>
        </motion.div>

        {/* Content */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 4,
          }}
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Stack spacing={3}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                  Contact Information
                </Typography>
              </Box>

              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={info.title}
                    whileHover={{ x: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Box
                      component="a"
                      href={info.href}
                      sx={{
                        display: 'flex',
                        gap: 3,
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: 'rgba(66, 165, 245, 0.05)',
                        transition: 'all 0.3s ease',
                        textDecoration: 'none',
                        color: 'inherit',
                        '&:hover': {
                          backgroundColor: 'rgba(66, 165, 245, 0.15)',
                        },
                      }}
                    >
                      <Icon sx={{ color: 'primary.main', fontSize: '2rem', flexShrink: 0 }} />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {info.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {info.value}
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                );
              })}

              {/* Social Links */}
              <Box sx={{ pt: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Connect With Me
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="outlined"
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                  >
                    GitHub
                  </Button>
                  <Button
                    variant="outlined"
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                  >
                    LinkedIn
                  </Button>
                </Stack>
              </Box>
            </Stack>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                p: 3,
                borderRadius: 2,
                backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#f9f9f9',
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              {submitted && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  Thanks for your message! Opening your email client...
                </Alert>
              )}

              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                />

                <TextField
                  fullWidth
                  label="Your Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                />

                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                />

                <TextField
                  fullWidth
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  multiline
                  rows={4}
                />

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    endIcon={<SendIcon />}
                    sx={{
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                    }}
                  >
                    Send Message
                  </Button>
                </motion.div>
              </Stack>
            </Box>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
