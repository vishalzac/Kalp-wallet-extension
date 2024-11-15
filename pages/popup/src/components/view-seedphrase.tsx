import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  SwipeableDrawer,
} from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Check, ContentCopy, VisibilityOff } from '@mui/icons-material';
import { Global } from '@emotion/react';
import { VisibilityPassword, VisibilityOffPassword, CopyIcon } from './assets/transactions-list';
import { decryptText, encryptText } from '@src/utils/encryption';
const drawerBleeding = 56;

interface ViewSeedPhraseProps {
  window?: () => Window;
  seedPhrase: string;
  password: string;
  setIsLoggedIn: (status: boolean) => void;
}

const ViewSeedPhrase: React.FC<ViewSeedPhraseProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const { window } = props;
  const container = window !== undefined ? () => window().document.body : undefined;

  const handleBackClick = () => {
    navigate('/Settings'); // Navigate back to the previous page
  };

  const [seedPhrase, setSeedPhrase] = useState<string[]>([
    'word1',
    'word2',
    'word3',
    'word4',
    'word5',
    'word6',
    'word7',
    'word8',
    'word9',
    'word10',
    'word11',
    'word12',
  ]);
  const [isCopyVisible, setCopyVisible] = useState(true);
  const handleClickCopy = () => {
    setCopyOpen(true);
  };
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const copyToClipboard = () => {
    const seedPhraseString = seedPhrase.join(' ');
    // setOpen(true);
    setCopyOpen(true);

    navigator.clipboard
      .writeText(seedPhraseString)
      .then(() => {
        handleClickCopy();
      })
      .catch(err => {
        console.error('Failed to copy seed phrase: ', err);
      });

    // Hide the "Copy" button
    setCopyVisible(false);

    // Show the "Copy" button and hide the notification strip after 2 seconds
    setTimeout(() => {
      setCopyOpen(false);
      setCopyVisible(true);
    }, 2000);
  };
  const [visibleWords, setVisibleWords] = useState<boolean[]>(Array(12).fill(false));
  const [isHidden, setIsHidden] = useState(true);
  const gotoConfirmSeedPhrase = () => {
    navigate('/confirm-seed-phrase'); // Navigate to the /about route
  };
  const toggleVisibility = () => {
    if (currentPassword !== decryptText(props.password)) {
      setError('Passwords do not match');
      return;
    }
    // console.log('isHidden', isHidden);
    setIsHidden(!isHidden);
    setOpen(false);
    // toggleDrawer(false);
  };
  useEffect(() => {
    const seed = props.seedPhrase;
    const seedArray = seed.split(' ');
    // console.log(`Seed is: ${seed}`);
    setSeedPhrase(seedArray);
  });
  const handleClick = (index: number) => {
    setVisibleWords(prev => {
      const newVisibleWords = [...prev];
      newVisibleWords[index] = !newVisibleWords[index];
      return newVisibleWords;
    });
  };
  const [showNewComponent, setShowNewComponent] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [copyOpen, setCopyOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    // console.log('hello boys', newOpen);
    // if (!newOpen) {
    //   setShowNewComponent(false);
    // }
    setOpen(newOpen);
  };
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
          Settings
        </p>
      </Box>
      <p className="text-black text-base font-medium mb-4">View SeedPhrase</p>
      <p className="text-slate-800 text-lg font-bold leading-7 mb-2">Write Down Your Seed Phrase</p>
      <Box>
        <p className="text-[#767e93] text-sm font-normal">
          Your Seed Phrase is your wallet's guardian. Never, ever share your Seed Phrase with anyone, not even with Kalp
          Wallet. It's for your eyes only! Protect it diligently to secure your assets.
        </p>
      </Box>
      <div className="w-full mt-5 relative flex items-center justify-center h-1/2">
        {isHidden ? (
          <div
            onClick={toggleDrawer(true)}
            className="flex flex-col justify-center items-center absolute h-full p-4 rounded z-10">
            <button className="flex items-center justify-center">
              <VisibilityOff sx={{ fontSize: '4rem' }} />
            </button>

            <p className="mt-7 font-bold text-base">Tap to reveal your seed phrase</p>

            <p className="mt-3 text-sm text-justify text-slate-400">Make sure no one is watching your screen.</p>
          </div>
        ) : null}

        <div className="absolute w-full">
          <div className={`grid grid-cols-3 gap-2 ${isHidden ? 'blur-md' : ''}`}>
            {seedPhrase.map((word, index) => (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className="w-full h-10 flex items-center justify-center border border-gray-300 rounded cursor-pointer select-none mt-1">
                <span className="text-base">{word}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex w-full justify-end">
        {!isHidden &&
          isCopyVisible && ( // Show "Copy" button only when it's visible
            <div onClick={copyToClipboard} className="flex items-center bg-gray-200 rounded-lg mb-4 cursor-pointer">
              <IconButton style={{ color: 'black' }}>
                <CopyIcon />
              </IconButton>
              <p className="text-sm mr-2">Copy</p>
            </div>
          )}

        {/* Custom Notification Strip */}
        {copyOpen && (
          <div className="flex items-center justify-between bg-[#373737] mb-4 text-white rounded-lg py-1 pl-1">
            <span className="flex items-center">
              <Check className="text-sm mr-2" /> {/* Replace with your check icon */}
              <p className="text-sm mr-2">Seed phrase copied successfully</p>
            </span>
          </div>
        )}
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

        <div className="p-4 text-center">
          <h2 className="text-slate-800 text-lg font-bold Clearsans">Enter password to View</h2>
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
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  toggleVisibility(); // Trigger "Continue" action on Enter key
                }
              }}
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
                  onClick={toggleVisibility}
                  // onClick={removeWallet}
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
      </SwipeableDrawer>
    </Box>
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
    connectedDapps: state.passwordReducer.connectedDapps,
  };
};

export default connect(mapStateToProps, null)(ViewSeedPhrase);
