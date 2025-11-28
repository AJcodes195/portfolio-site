import React from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Stack,
  Chip,
  useTheme,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { projectsData } from '../data/projectsData';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const project = projectsData.find((p) => p.id === parseInt(id));
  const moreProjects = projectsData.filter((p) => p.id !== parseInt(id)).slice(0, 3);

  if (!project) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" color="error">
          Project not found
        </Typography>
        <Button onClick={() => navigate('/projects')} sx={{ mt: 2 }}>
          Back to Projects
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ py: 8, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/projects')}
            sx={{ mb: 3 }}
          >
            Back to Projects
          </Button>
        </motion.div>

        <Grid container spacing={4}>
          {/* Image */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Box
                component="img"
                src={project.image}
                alt={project.title}
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                }}
              />
            </motion.div>
          </Grid>

          {/* Content */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Stack spacing={3}>
                {/* Header */}
                <Box>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {project.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {project.year}
                  </Typography>
                </Box>

                {/* Description */}
                <Typography variant="body1" sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                  {project.longDescription}
                </Typography>

                {/* Technologies */}
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Technologies
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {project.technologies.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        variant="filled"
                        sx={{
                          fontWeight: 500,
                          backgroundColor: 'rgba(66, 165, 245, 0.1)',
                          color: 'primary.main',
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                {/* Tags */}
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Tags
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                    {project.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Stack>
                </Box>

                {/* Actions */}
                <Stack direction="row" spacing={2} sx={{ pt: 2 }}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="contained"
                      startIcon={<GitHubIcon />}
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      fullWidth
                    >
                      View Repository
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outlined"
                      startIcon={<OpenInNewIcon />}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      fullWidth
                    >
                      Live Demo
                    </Button>
                  </motion.div>
                </Stack>
              </Stack>
            </motion.div>
          </Grid>
        </Grid>

        {/* More Projects */}
        {moreProjects.length > 0 && (
          <Box sx={{ mt: 10 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  mb: 4,
                  textAlign: 'center',
                }}
              >
                More Projects
              </Typography>

              <Grid container spacing={3}>
                {moreProjects.map((proj, index) => (
                  <Grid item xs={12} sm={6} md={4} key={proj.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      onClick={() => navigate(`/project/${proj.id}`)}
                      style={{ cursor: 'pointer' }}
                    >
                      <Card sx={{ height: '100%' }}>
                        <CardContent>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                            {proj.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {proj.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ProjectDetails;
