import React, { useState } from 'react';
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SwipeableDrawer,
  Box,
  OutlinedInput,
  InputAdornment,
} from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { DeleteOutlineOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { resetAppState } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
import { VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
import { decryptText, encryptText } from '@src/utils/encryption';
const drawerBleeding = 56;

interface SettingsProps {
  window?: () => Window;
  password: string;
}

const Settings: React.FC<SettingsProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();

  const handleBackClick = () => {
    navigate('/ProfileSidebar'); // Navigate back to the previous page
  };
  const NewComponent = () => {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);

    const handleBlur = () => {
      setAnchorEl(null);
    };
    const handleCurrentPasswordChange = (event: any) => {
      const newPassword = event.target.value;
      setCurrentPassword(newPassword);
      setError('');
    };
    const handleClickShowCurrentPassword = () => setShowCurrentPassword(!showCurrentPassword);
    const [error, setError] = useState('');
    const removeWallet = () => {
      if (decryptText(props.password) !== currentPassword) {
        setError('Incorrect Password');
        return;
      }
      dispatch(resetAppState());
      localStorage.clear();
      chrome.runtime.sendMessage({ type: 'CLEAR_STORAGE' }, response => {
        if (response.success) {
          console.log('Background storage cleared.');
          chrome.runtime.reload();
        } else {
          console.error('Failed to clear background storage.');
        }
      });
    };
    return (
      <div className="p-4 text-center">
        <h2 className="text-slate-800 text-lg font-bold Clearsans">Enter password to remove wallet</h2>
        <FormControl sx={{ m: 1, width: '95%' }} variant="outlined">
          <InputLabel
            htmlFor="outlined-adornment-password"
            sx={{
              fontSize: '14px',
              fontWeight: 'bold',
              fontFamily: 'ClearSans',
              color: '#AFB4C0',
              '&.Mui-focused': {
                color: '#AFB4C0',
                fontWeight: 'normal', // Prevent the blue color on focus
              },
            }}>
            Enter Password
          </InputLabel>
          <OutlinedInput
            label="Enter Password"
            fullWidth
            value={currentPassword}
            onBlur={handleBlur}
            onChange={handleCurrentPasswordChange}
            id="outlined-adornment-password"
            type={showCurrentPassword ? 'text' : 'password'}
            sx={{
              fontSize: '14px',
              fontFamily: 'ClearSans',
              borderRadius: '8px',
              '& .MuiFormControl-root': {
                margin: '10px 0',
              },
              '&.MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: '#e7e7e7', // Default border color
                  borderWidth: '1px', // Ensure border width stays consistent
                },
                '&:hover fieldset': {
                  borderColor: '#e7e7e7', // Border color on hover
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#e7e7e7', // Custom focus border color (no blue)
                  borderWidth: '1px', // Prevent width change on focus
                },
              },
            }}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowCurrentPassword}
                  edge="end"
                  sx={{ color: 'black' }}>
                  {showCurrentPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl>
        {error && (
          <p className="flex justify-center font-bold" style={{ color: 'red' }}>
            {error}
          </p>
        )}
        <div className="bg-white w-full flex flex-col items-center bottom-2">
          <div className="p-4 w-full">
            <div className="flex mt-4 w-full">
              <button
                onClick={toggleDrawer(false)}
                type="submit"
                className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-slate-800 text-base font-bold Clearsans leading-normal shadow-sm ring-1 ring-gray-900/10">
                Cancel
              </button>
              <button
                onClick={removeWallet}
                // onClick={() => disconnectDapp(dapp.dappName)}
                type="submit"
                style={{
                  background: 'linear-gradient(to right, #EF5F14, #E88947)',
                }}
                className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-white text-base font-bold Clearsans leading-normal shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  const [showNewComponent, setShowNewComponent] = useState(false);

  const handleContinue = () => {
    setShowNewComponent(true);
  };
  const { window } = props;
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    console.log('hello boys', newOpen);
    if (!newOpen) {
      setShowNewComponent(false);
    }
    setOpen(newOpen);
  };
  const container = window !== undefined ? () => window().document.body : undefined;

  const gotoViewSeedPhrase = () => {
    navigate('/view-seedphrase');
  };

  const gotoAbout = () => {
    navigate('/about');
  };

  const gotoChangePassword = () => {
    navigate('/change-password');
  };

  const gotoConnectedDapps = () => {
    navigate('/connected-dapps');
  };

  const openNetworksTab = () => {
    chrome.runtime.sendMessage({
      type: 'NETWORKS_TAB',
      data: true,
    });
  };
  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '24px 15px', width: '22.5rem', height: '37rem' }}>
      {/* Back Arrow and Title */}
      <div className="flex items-center w-full">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Settings</p>
      </div>
      {/* Security & Privacy Section */}
      <div className="w-full mt-2">
        <List component="nav">
          {/* <ListItem style={{ margin: '1em', cursor: 'pointer' }}>
            <ListItemText primary="Change Password" primaryTypographyProps={{ style: { fontFamily: 'Clearsans', fontSize: '1rem' } }} />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider /> */}
          <ListItem
            onClick={gotoChangePassword}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="Change Password"
              primaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '1rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider />
          <ListItem
            onClick={gotoViewSeedPhrase}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="View Seed Phrase"
              primaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '1rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider />

          <ListItem
            onClick={gotoConnectedDapps}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="Connected DApps"
              primaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '1rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider />
          <ListItem
            onClick={openNetworksTab}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="Networks"
              primaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '1rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider />
          <ListItem
            onClick={gotoAbout}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="About"
              primaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '1rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>
          <Divider />
          <ListItem
            onClick={toggleDrawer(true)}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="Remove Wallet"
              secondary="This will permanently remove the wallet"
              primaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '1rem',
                  color: 'red',
                },
              }}
              secondaryTypographyProps={{
                style: {
                  fontFamily: 'Clearsans',
                  fontSize: '0.7rem',
                  lineHeight: '1.5rem',
                  color: 'grey',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'end' }}>
              <DeleteOutlineOutlined style={{ fontSize: '1.5rem', color: 'red' }} />
            </ListItemIcon>
          </ListItem>
        </List>
      </div>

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
        <Box className="w-12 h-1.5 bg-[#afb4c0] rounded-[100px] mx-auto my-3"></Box>

        {!showNewComponent ? (
          <div className="p-4">
            <p className="mt-3 text-center text-slate-800 text-lg font-bold Clearsans">
              Are you sure you want to permanently remove your wallet
            </p>
            <p className="mt-3 text-center text-[#767e93] text-sm font-normal Clearsans">
              This will permanently remove the wallet and data cannot be recovered.
            </p>

            <div className="bg-white w-full flex flex-col items-center bottom-2">
              <div className="p-4 w-full">
                <div className="flex mt-4 w-full">
                  <button
                    onClick={toggleDrawer(false)}
                    type="submit"
                    className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-slate-800 text-base font-bold Clearsans leading-normal shadow-sm ring-1 ring-gray-900/10">
                    Cancel
                  </button>
                  <button
                    onClick={handleContinue}
                    // onClick={() => disconnectDapp(dapp.dappName)}
                    type="submit"
                    style={{
                      background: 'linear-gradient(to right, #EF5F14, #E88947)',
                    }}
                    className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-white text-base font-bold Clearsans leading-normal shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <NewComponent />
        )}
      </SwipeableDrawer>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    seedPhrase: state.passwordReducer.seedPhrase,
    isSignedUp: state.passwordReducer.isSignedUp,
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    connectedDapps: state.passwordReducer.connectedDapps, // connectedDapps added to props
  };
};

export default connect(mapStateToProps, null)(Settings);
