import React from 'react';
import {
  Container,
  Box,
  Typography,
  Stack,
  Grid,
  Card,
  CardContent,
  useTheme,
  Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import CodeIcon from '@mui/icons-material/Code';
import { skillsData } from '../data/projectsData';

const About = () => {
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

  const sections = [
    {
      title: 'About Me',
      icon: WorkIcon,
      content: (
        <Stack spacing={2}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
            I'm a Java developer with hands-on experience in building scalable, full-stack web applications. With a strong foundation in Core Java, Spring Boot, and modern frontend technologies like React, I create dynamic and performance-optimized solutions.
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
            My passion lies in crafting clean, maintainable code and designing microservices architectures that solve real-world problems. I'm continuously learning and adapting to new technologies to stay ahead in the fast-evolving tech landscape.
          </Typography>
        </Stack>
      ),
    },
    {
      title: 'Education',
      icon: SchoolIcon,
      content: (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
              Bachelor of Computer Applications (BCA)
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              JMJ BCA College, Sirsi • Karnataka University of Dharwad
            </Typography>
            <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
              Grade: 77.67% • 2022 – 2024
            </Typography>
          </CardContent>
        </Card>
      ),
    },
    {
      title: 'Experience',
      icon: CodeIcon,
      content: (
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
              Internship - ZETACODING INNOVATIVE SOLUTION
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Duration: 08/05/2024 – 20/06/2024
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
              Developed web applications with focus on responsive UI design, backend development, and API integration. Gained hands-on experience in full-stack development using HTML, CSS, JavaScript, PHP, and MySQL.
            </Typography>
          </CardContent>
        </Card>
      ),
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
          <Box sx={{ mb: 8, textAlign: 'center' }}>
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
              About Me
            </Typography>
          </Box>
        </motion.div>

        {/* Sections */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Stack spacing={6}>
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div key={section.title} variants={itemVariants}>
                  <Stack spacing={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Icon sx={{ fontSize: '2rem', color: 'primary.main' }} />
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        {section.title}
                      </Typography>
                    </Box>
                    {section.content}
                  </Stack>
                </motion.div>
              );
            })}
          </Stack>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: '4rem' }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              mb: 4,
              textAlign: 'center',
            }}
          >
            Skills & Technologies
          </Typography>

          <Grid container spacing={3}>
            {[
              { title: 'Languages', skills: skillsData.languages },
              { title: 'Frameworks', skills: skillsData.frameworks },
              { title: 'Databases', skills: skillsData.databases },
              { title: 'Tools & Platforms', skills: skillsData.tools },
              { title: 'Concepts', skills: skillsData.concepts },
            ].map((category, index) => (
              <Grid item xs={12} sm={6} md={4} key={category.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card variant="outlined" sx={{ height: '100%' }}>
                    <CardContent>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          mb: 2,
                          color: 'primary.main',
                        }}
                      >
                        {category.title}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                        {category.skills.map((skill) => (
                          <Chip
                            key={skill}
                            label={skill}
                            variant="outlined"
                            size="small"
                            sx={{
                              fontWeight: 500,
                            }}
                          />
                        ))}
                      </Stack>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: '4rem', textAlign: 'center' }}
        >
          <Box
            sx={{
              p: 4,
              borderRadius: 2,
              backgroundColor: 'rgba(66, 165, 245, 0.1)',
              border: '1px solid rgba(66, 165, 245, 0.3)',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Let's Work Together
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              I'm always interested in hearing about new projects and opportunities.
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default About;
