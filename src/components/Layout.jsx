import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
    >
      <Box sx={{ flex: 1 }}>
        {children}
      </Box>
    </motion.div>
  );
};

export default Layout;
