import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ContentCopy, VisibilityOff } from '@mui/icons-material';
import { Card, CardContent, Typography, Avatar } from '@mui/material';
import { ArrowForwardIos } from '@mui/icons-material';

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

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  const gotoConnectionDetails = (dapp: Dapp) => {
    console.log('dappn ', dapp);
    navigate('/connection-details', {
      state: dapp,
    }); // Navigate back to the previous page
  };

  console.log('props', props);

  return (
    <Box
      className="font-mono"
      sx={{
        padding: '1.5rem',
        width: '22.5rem',
        height: '37rem',
        margin: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }}>
      <Box className="flex items-center mb-4">
        <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
          <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
        </Button>
        <p className="text-base font-bold flex justify-center" style={{ color: '#1A202C', width: '80%' }}>
          Settings
        </p>
      </Box>
      <p className="text-sm font-semibold">Connected Dapps</p>
      <div className="space-y-4 mt-4">
        {props.connectedDapps.map((site, index) => (
          <Card
            onClick={() => gotoConnectionDetails(site)}
            variant="outlined"
            key={index}
            className="flex items-center justify-between pl-4"
            sx={{ borderRadius: '12px', height: '4.25rem' }}>
            <div className="flex items-center">
              <Avatar src={site.dappIcon} alt={site.dappName} sx={{ width: 40, height: 40 }} />
              <CardContent className="p-0 flex justify-center flex-col">
                <p className="font-bold">{site.dappName}</p>

                <p>{site.dappURL}</p>
              </CardContent>
            </div>
            <IconButton>
              <ArrowForwardIos sx={{ fontSize: '1rem', color: '#1A202C' }} />
            </IconButton>
          </Card>
        ))}
      </div>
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
