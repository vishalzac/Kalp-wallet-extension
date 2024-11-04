import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, Snackbar, Alert } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, Avatar } from '@mui/material';
import { ArrowForwardIos } from '@mui/icons-material';
import { ConnectedDappsImg, Tick } from './assets/pin-wallet';
// Define a type for each Dapp
interface Dapp {
  dappName: string;
  dappURL: string;
  dappIcon: string;
}

// Define the props type, including the connectedDapps array
interface ConnectedDappsProps {
  connectedDapps: Dapp[];
}

const ConnectedDapps: React.FC<ConnectedDappsProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const location = useLocation(); // Access the location to get state

  // Initialize the success message state based on the flag passed via navigate
  const [showSuccessMessage, setShowSuccessMessage] = useState(location.state?.showSuccessMessage || false);

  // Handle redirect with success message
  const gotoConnectionDetails = (dapp: Dapp) => {
    // setShowSuccessMessage(true); // Show success message
    navigate('/connection-details', {
      state: dapp,
    });
  };

  const handleBackClick = () => {
    navigate('/Settings'); // Navigate back to the previous page
  };

  return (
    <Box
      className="clearsans"
      sx={{
        padding: '1.5rem',
        width: '22.5rem',
        height: '37rem',
        margin: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }}>
      {/* Success message shown at the top */}
      {showSuccessMessage && (
        <Box
          sx={{
            position: 'absolute',
            width: '90%',
            top: '3rem',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#E1F7E8', // light green background
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            padding: '10px', // padding for space around the content
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // slight shadow for depth
          }}>
          <Tick />
          <p style={{ marginLeft: '10px', fontSize: '12px', width: '100%', fontWeight: 800, color: '#0cab7c' }}>
            DApp Disconnected Successfully.
          </p>
        </Box>
      )}

      <Box className="flex items-center mb-4">
        <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
          <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
        </Button>
        <p className="text-base font-bold flex justify-center" style={{ color: '#1A202C', width: '80%' }}>
          Settings
        </p>
      </Box>
      <p className="text-sm font-semibold">Connected Dapps</p>

      {props.connectedDapps.length === 0 ? (
        // Show this if no dapps are connected
        <div className="flex flex-col h-3/4 justify-center items-center mt-4">
          <ConnectedDappsImg />
          <p className="text-base mt-2 font-bold" style={{ color: '#1A202C' }}>
            No dapps connected
          </p>
        </div>
      ) : (
        // Show the list of connected dapps if they exist
        <div className="space-y-4 mt-4">
          {props.connectedDapps.map((site, index) => (
            <Card
              onClick={() => gotoConnectionDetails(site)}
              variant="outlined"
              key={index}
              className="flex items-center justify-between pl-4 pr-4 cursor-pointer overflow-hidden"
              sx={{ borderRadius: '0.75rem', height: '4.25rem' }}>
              <div className="flex items-center overflow-hidden">
                <Avatar src={site.dappIcon} alt={site.dappName} sx={{ width: 40, height: 40 }} />
                <CardContent className="p-0 flex justify-center flex-col overflow-hidden">
                  <p className="font-bold truncate">{site.dappName}</p>
                  <p className="truncate">{site.dappURL}</p>
                </CardContent>
              </div>

              <IconButton sx={{ minWidth: '2.5rem' }}>
                <ArrowForwardIos sx={{ fontSize: '1rem', color: '#1A202C' }} />
              </IconButton>
            </Card>
          ))}
        </div>
      )}
    </Box>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    seedPhrase: state.passwordReducer.seedPhrase,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    connectedDapps: state.passwordReducer.connectedDapps, // connectedDapps added to props
  };
};

export default connect(mapStateToProps, null)(ConnectedDapps);
