import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material'; // MUI components for loader and text
import logoImage from './../assets/Logo-MaiLabs2.png'; // Import the logo image

const LoadingScreen: React.FC = () => {
  return (
    <Box
      className="clearsans flex justify-center items-center h-screen"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#fff',
        borderRadius: '24px', // Rounded edges
        boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)',
        padding: '20px',
        width: '90%', // Optionally restrict width for smaller devices
        maxWidth: '400px', // Maximum width to control how large the card gets
        margin: '0 auto', // Center it horizontally
      }}>
      {/* Container for loader and logo */}
      <Box sx={{ position: 'relative', display: 'inline-flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* Circular progress loader */}
        <CircularProgress
          size={80}
          thickness={4}
          style={{ color: '#FF8040' }} // Customize the color as per your design
        />

        {/* Logo inside the loader */}
        <Box
          sx={{
            position: 'absolute',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
          }}>
          <img
            src={logoImage} // Using the imported logo image
            alt="MaiLabs Logo"
            style={{ width: '40px', height: '40px' }} // Adjust size as needed
          />
        </Box>
      </Box>

      {/* Loading text */}
      <Typography variant="h6" sx={{ color: '#FF8040', fontWeight: '500', marginTop: '20px' }}>
        Loading...
      </Typography>
    </Box>
  );
};

export default LoadingScreen;
