import React from 'react';
import { Box, Container, Typography, Link, IconButton, Stack, useTheme } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { motion } from 'framer-motion';

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: GitHubIcon, url: 'https://github.com', label: 'GitHub' },
    { icon: LinkedInIcon, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: EmailIcon, url: 'mailto:ajaygoudar21@gmail.com', label: 'Email' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Box
        component="footer"
        sx={{
          py: 4,
          px: 2,
          mt: 8,
          backgroundColor: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f5f5f5',
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={3} alignItems="center">
            {/* Social Links */}
            <Stack direction="row" spacing={2}>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.div
                    key={social.label}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconButton
                      component="a"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: 'primary.main',
                        '&:hover': {
                          backgroundColor: 'rgba(66, 165, 245, 0.1)',
                        },
                      }}
                    >
                      <Icon />
                    </IconButton>
                  </motion.div>
                );
              })}
            </Stack>

            {/* Links */}
            <Stack direction="row" spacing={3}>
              <Link
                href="/"
                sx={{
                  textDecoration: 'none',
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Home
              </Link>
              <Link
                href="/projects"
                sx={{
                  textDecoration: 'none',
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Projects
              </Link>
              <Link
                href="/about"
                sx={{
                  textDecoration: 'none',
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                About
              </Link>
              <Link
                href="/contact"
                sx={{
                  textDecoration: 'none',
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Contact
              </Link>
            </Stack>

            {/* Copyright */}
            <Typography variant="body2" color="text.secondary" textAlign="center">
              © {currentYear} Ajay S Gowda. All rights reserved. | Built with React + Material UI
            </Typography>
          </Stack>
        </Container>
      </Box>
    </motion.div>
  );
};

export default Footer;
