import React, { useEffect, useState } from 'react';
import { Box, Button, Avatar, Card, CardContent } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

// Define a type for each Dapp
interface Dapp {
  dappName: string;
  dappURL: string;
  dappIcon: string;
}

// Define the props type, including the connectedDapp array
interface ConnectedDappProps {
  connectedDapps: Dapp[];
}

const ConnectedDapp: React.FC<ConnectedDappProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const location = useLocation();

  const [dapp, setDapp] = useState<Dapp | null>(null); // Ensure type safety with Dapp or null

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  useEffect(() => {
    const data = location.state as Dapp; // Ensure data is typed as Dapp
    console.log(data);
    if (data) {
      setDapp(data);
    } else {
      console.warn('No dapp data found in location state.');
    }
  });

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
          Connection Details
        </p>
      </Box>

      {dapp ? (
        <div className="space-y-4 mt-4">
          <Card
            variant="outlined"
            className="flex items-center justify-between pl-4"
            sx={{ borderRadius: '12px', height: '4.25rem' }}>
            <div className="flex items-center">
              <Avatar src={dapp.dappIcon || ''} alt={dapp.dappName || 'Dapp Icon'} sx={{ width: 40, height: 40 }} />
              <CardContent className="p-0 flex justify-center flex-col">
                <p className="font-bold">{dapp.dappName || 'Unknown Dapp'}</p>
                <p>{dapp.dappURL || 'No URL available'}</p>
              </CardContent>
            </div>
          </Card>
        </div>
      ) : (
        <p>No Dapp connected or selected.</p> // Render fallback if no dapp
      )}
      <Card
        variant="outlined"
        className="flex items-center justify-between pl-4 mt-4"
        sx={{ borderRadius: '12px', height: '4.25rem' }}>
        <div className="flex items-center w-full">
          <CardContent className="p-0 w-full flex flex-col">
            {/* <div className="flex justify-between text-sm">
              <p className="font-bold">Wallet</p>
              <p>Main Wallet 1</p>
            </div> */}

            <div className="flex justify-between text-sm mt-2">
              <p className="font-bold">Connected</p>
              <p>Main Wallet 1</p>
            </div>
          </CardContent>
        </div>
      </Card>
      <button
        type="submit"
        // onClick={}
        style={{
          background: 'linear-gradient(to right, #EF5F14, #E88947)',
        }}
        className="flex w-full mt-8 items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        Disconnect
      </button>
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

export default connect(mapStateToProps, null)(ConnectedDapp);
