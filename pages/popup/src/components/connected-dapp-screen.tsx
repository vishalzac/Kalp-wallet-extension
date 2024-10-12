import React, { useEffect, useState } from 'react';
import { Box, Button, Avatar, Card, CardContent, SwipeableDrawer, CircularProgress } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Global } from '@emotion/react';
import { removeDapp } from '@src/Action/passwordAction';

// Define a type for each Dapp
interface Dapp {
  dappName: string;
  dappURL: string;
  dappIcon: string;
  connectedTime: string;
}
const drawerBleeding = 56;

// Define the props type, including the connectedDapp array
interface ConnectedDappProps {
  window?: () => Window;
  connectedDapps: Dapp[];
  removeDapp: (dappName: string) => void;
}

const ConnectedDapp: React.FC<ConnectedDappProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const location = useLocation();

  const [dapp, setDapp] = useState<Dapp | null>(null); // Ensure type safety with Dapp or null

  const handleBackClick = () => {
    navigate('/connected-dapps'); // Navigate back to the previous page
  };

  const disconnectDapp = (dappName: string) => {
    chrome.runtime.sendMessage({
      type: `DISCONNECT_DAPP:${dappName}`,
    });
    props.removeDapp(dappName);
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      console.log('Disconnect init 123');

      if (request.msg === `DAPP_DISCONNECTED:${dappName}`) {
        navigate('/connected-dapps', { state: { showSuccessMessage: true } });
      }
    });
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
  const { window } = props;
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container = window !== undefined ? () => window().document.body : undefined;
  const [loading, setLoading] = useState<boolean>(false);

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
      <Box className="flex items-center mb-4">
        <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
          <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
        </Button>
        <p className="text-base font-bold flex justify-center" style={{ color: '#1A202C', width: '80%' }}>
          Connection Details
        </p>
      </Box>
      {dapp ? (
        <>
          <div className="space-y-4 mt-4">
            <Card
              variant="outlined"
              className="flex items-center justify-between pl-4"
              sx={{ borderRadius: '0.75rem', height: '4.25rem' }}>
              <div className="flex items-center">
                <Avatar src={dapp.dappIcon || ''} alt={dapp.dappName || 'Dapp Icon'} sx={{ width: 40, height: 40 }} />
                <CardContent className="p-0 flex justify-center flex-col">
                  <p className="font-bold">{dapp.dappName || 'Unknown Dapp'}</p>
                  <p>{dapp.dappURL || 'No URL available'}</p>
                </CardContent>
              </div>
            </Card>
          </div>

          <Card
            variant="outlined"
            className="flex items-center justify-between pl-4 mt-4"
            sx={{ height: '4.25rem', borderRadius: '0.75rem' }}>
            <div className="flex items-center w-full">
              <CardContent className="p-0 w-full flex flex-col">
                {/* <div className="flex justify-between text-sm">
              <p className="font-bold">Wallet</p>
              <p>Main Wallet 1</p>
            </div> */}

                <div className="flex justify-between text-sm mt-2">
                  <p className="font-bold mr-4">Connected</p> {/* Added margin-right */}
                  <p className="ml-4">{dapp.connectedTime}</p> {/* Added margin-left */}
                </div>
              </CardContent>
            </div>
          </Card>

          <Global
            styles={{
              '.MuiDrawer-root > .MuiPaper-root': {
                paddingTop: '0rem',
                paddingBottom: '1.5rem',
                overflow: 'visible',
                borderTopLeftRadius: 15,
                borderTopRightRadius: 15,
                fontFamily: 'Clearsans, sans-serif', // Add Clearsans font here
              },
              h3: {
                fontFamily: 'Clearsans, sans-serif', // Ensure headers use Clearsans
              },
              label: {
                fontFamily: 'Clearsans, sans-serif', // Ensure labels use Clearsans
              },
              '.MuiSelect-root': {
                fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to select inputs
              },
              '.MuiMenuItem-root': {
                fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to menu items
              },
              '.MuiPaper-root': {
                fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the drawer paper
              },
              body: {
                fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the whole body
              },
            }}
          />
          <SwipeableDrawer
            container={container}
            anchor="bottom"
            open={open}
            onClose={toggleDrawer(false)}
            onOpen={toggleDrawer(true)}
            swipeAreaWidth={drawerBleeding}
            disableSwipeToOpen={false}
            ModalProps={{
              keepMounted: true,
            }}>
            <p className="mt-3 font-bold text-sm text-center clearsans">Are you sure you want to disconnect?</p>
            <p className="mt-3 text-slate-500 text-center text-xs clearsans">
              Your '{dapp.dappName}' connection and respective networks will be disconnected from the wallet.
            </p>

            <div className="bg-white w-full mt-3 flex flex-col items-center bottom-2">
              <div className="p-4 w-full">
                <div className="flex mt-4 w-full">
                  <button
                    onClick={toggleDrawer(false)}
                    type="submit"
                    className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm ring-1 ring-gray-900/10">
                    Cancel
                  </button>
                  <button
                    onClick={() => disconnectDapp(dapp.dappName)}
                    type="submit"
                    style={{
                      background: 'linear-gradient(to right, #EF5F14, #E88947)',
                    }}
                    className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Disconnect'}
                  </button>
                </div>
              </div>
            </div>
          </SwipeableDrawer>
          <Box sx={{ marginTop: 'auto', width: '100%' }}>
            <button
              type="submit"
              onClick={toggleDrawer(true)}
              style={{
                background: 'linear-gradient(to right, #EF5F14, #E88947)',
              }}
              className="flex w-full mt-8 items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Disconnect
            </button>
          </Box>
        </>
      ) : (
        <p>No Dapp connected or selected.</p> // Render fallback if no dapp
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

const mapDispatchToProps = {
  removeDapp,
};

export default connect(mapStateToProps, mapDispatchToProps)(ConnectedDapp);
