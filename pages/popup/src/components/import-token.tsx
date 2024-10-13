import React, { useState } from 'react';
import {
  Avatar,
  Typography,
  Button,
  List,
  ListItem,
  IconButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  OutlinedInput,
} from '@mui/material';
import {
  AccountCircle,
  Settings,
  HelpOutline,
  Logout,
  AccountCircleOutlined,
  SettingsOutlined,
  HelpOutlineOutlined,
  LogoutOutlined,
} from '@mui/icons-material';
import profileImage from './../assets/profile.png';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { LogoutIcon, ProfileIcon, SearchIcon } from './assets/transactions-list';
import giniLogo from './../assets/gini.png';
import { evaluateTransaction } from 'kalp-wallet-ts';
interface SearchToken {
  icon: string;
  name: string;
  symbol: string;
}

interface Props {
  searchTokens: SearchToken[];
  enrollmentId: string;
  pemPrivateKey: string;
  network: string;
  networks: Network[];
  certsAndKeys: Record<string, { certificate: string }>;
  setIsLoggedIn: (status: boolean) => void;
}

interface Network {
  networkName: string;
  network: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  rpcURL: string;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}>
      {value === index && <Box sx={{ padding: '16px 0 0 0' }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const ImportToken: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const [tokenContractAddress, setTokenContractAddress] = useState('');
  const [tokenSymbol, setTokenSymbol] = useState('');
  const [tokenName, setTokenName] = useState('');
  const [decimals, setDecimals] = useState(0);
  const [balanceOf, setBalanceOf] = useState(0);
  const [searchTokens, setSearchTokens] = useState(props.searchTokens);
  const [cert, setCert] = useState<string>('');

  const gotoConfirmImportToken = () => {
    navigate('/confirm-import-token', {
      state: { tokenName, tokenSymbol, balanceOf, decimals, tokenAddress: tokenContractAddress },
    });
  };
  const handleTokenContractAddressChange = (event: any) => {
    setTokenContractAddress(event.target.value);
    tokenDetails(event.target.value);
  };

  const tokenDetails = async (tokenContractAddress: string) => {
    try {
      console.log('hello tokendetails', tokenContractAddress);
      const certificate = props.certsAndKeys[props.network]?.certificate;
      setCert(certificate || '');

      const enrollmentID = props.enrollmentId;
      const privateKeyString = props.pemPrivateKey;
      const network = props.networks.find((network: Network) => network.networkName === props.network);

      if (!network) {
        throw new Error('Network not found');
      }

      console.log('hello tokendetails', network);

      let name = '',
        symbol = '',
        decimals = 0,
        balance = 0;
      try {
        name = await evaluateTransaction(
          network.network,
          network.rpcURL, // Assuming rpcURL is equivalent to nglURL
          enrollmentID,
          privateKeyString,
          certificate,
          network.channelName,
          tokenContractAddress,
          'Name',
          [''],
        );
      } catch (e: any) {
        console.log(e.message);
      }

      try {
        symbol = await evaluateTransaction(
          network.network,
          network.rpcURL, // Assuming rpcURL is equivalent to nglURL
          enrollmentID,
          privateKeyString,
          certificate,
          network.channelName,
          tokenContractAddress,
          'Symbol',
          [''],
        );
      } catch (e: any) {
        console.log(e.message);
      }

      try {
        decimals = await evaluateTransaction(
          network.network,
          network.rpcURL, // Assuming rpcURL is equivalent to nglURL
          enrollmentID,
          privateKeyString,
          certificate,
          network.channelName,
          tokenContractAddress,
          'decimals',
          [''],
        );
      } catch (e: any) {
        console.log(e.message);
      }

      try {
        balance = await evaluateTransaction(
          network.network,
          network.rpcURL, // Assuming rpcURL is equivalent to nglURL
          enrollmentID,
          privateKeyString,
          certificate,
          network.channelName,
          tokenContractAddress,
          'balanceOf',
          [enrollmentID],
        );
      } catch (e: any) {
        console.log(e.message);
      }

      console.log('hello tokendetails', name, symbol);

      setTokenName(name);
      setTokenSymbol(symbol);
      setBalanceOf(balance);
      setDecimals(decimals);
    } catch (e: any) {
      console.log(e.message);
    }
  };
  const handleTokenSymbolChange = (event: any) => {
    setTokenSymbol(event.target.value);
  };

  const handleTokenNameChange = (event: any) => {
    setTokenName(event.target.value);
  };

  const handleDecimalsChange = (event: any) => {
    setDecimals(event.target.value);
  };

  const gotoSettings = () => {
    navigate('/Settings');
  };

  const gotoUserProfile = () => {
    navigate('/user-profile');
  };

  const logout = () => {
    props.setIsLoggedIn(false);
    chrome.runtime.sendMessage({
      msg: 'LOGOUT_WEB',
    });
    navigate('/login');
  };
  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: any) => {
    const query = e.target.value;
    setSearchQuery(query);
    console.log(' hebh', e.target.value);
  };

  return (
    <div
      className="flex flex-col items-center p-6 w-full bg-white"
      style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      {/* User Info */}
      <div className="flex items-center w-full cursor-pointer">
        <div className="flex items-center w-full mb-4">
          <IconButton onClick={handleBackClick}>
            <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
          </IconButton>
          <p className="clearsans text-base font-bold flex justify-center w-3/4">Import Token</p>
        </div>
      </div>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 2, borderColor: 'divider' }}>
          {' '}
          {/* Increased border thickness */}
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            TabIndicatorProps={{
              style: {
                backgroundColor: '#ef5f14', // Set the color of the bottom border to orange
                height: '3px', // Increase the bottom border thickness by 1px
              },
            }}
            sx={{
              '& .MuiTab-root': {
                width: '50%', // Set each tab width to 50%
                fontFamily: 'Clearsans', // Set the font family to Clearsans
                textTransform: 'none', // Remove text transformation (if any)
                color: '#767e93', // Default color for inactive tabs (grey)
                fontWeight: 'normal',
                fontSize: '1rem',
              },
              '& .MuiTab-root.Mui-selected': {
                color: '#ef5f14', // Set active tab color to orange
                fontWeight: 'bold',
              },
            }}>
            <Tab label="Search" {...a11yProps(0)} />
            <Tab label="Custom Token" {...a11yProps(1)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <div className="flex justify-center items-center flex-col">
            <TextField
              value={searchQuery}
              onChange={handleSearchChange} // This will trigger the search on typing
              placeholder="Search Tokens"
              variant="outlined"
              className="w-full bg-white py-4"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <IconButton>
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px', // Rounded corners using MUI styles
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
                '& .MuiInputBase-input': {
                  fontFamily: 'Clearsans', // Custom font family using Tailwind
                  padding: '10px 14px 10px 0',
                },
              }}
            />
            {searchTokens.map(token => (
              <Box
                // onClick={toggleDrawer(true)}
                // onClick={() => gotoTransactionResult(status, title, '', transactionId)}
                className="flex px-2 mt-4 py-4 w-full border rounded-lg border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
                {/* Token Logo */}
                <img src={giniLogo} alt={token.name} className="w-10 h-10 rounded-full backdrop-blur-[13px]" />

                {/* Token Name */}
                <div className="flex flex-col">
                  <Box className="flex-1 flex items-center pl-2.5">
                    <p className="text-slate-800 text-lg font-normal">
                      {token.name} ({token.symbol})
                    </p>
                    <br />
                  </Box>
                </div>
              </Box>
            ))}
          </div>
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <FormControl sx={{ margin: '10px 0', width: '100%' }} variant="outlined">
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
              Token Contract Address
            </InputLabel>
            <OutlinedInput
              label="Token Contract Address"
              fullWidth
              value={tokenContractAddress}
              onChange={handleTokenContractAddressChange}
              id="outlined-adornment-password"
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
            />
          </FormControl>

          <FormControl sx={{ margin: '10px 0', width: '100%' }} variant="outlined">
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
              Token Symbol
            </InputLabel>
            <OutlinedInput
              label="Token Symbol"
              fullWidth
              value={tokenSymbol}
              onChange={handleTokenSymbolChange}
              id="outlined-adornment-password"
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
            />
          </FormControl>

          <FormControl sx={{ margin: '10px 0', width: '100%' }} variant="outlined">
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
              Name
            </InputLabel>
            <OutlinedInput
              label="Name"
              fullWidth
              value={tokenName}
              onChange={handleTokenNameChange}
              id="outlined-adornment-password"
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
            />
          </FormControl>

          <FormControl sx={{ margin: '10px 0', width: '100%' }} variant="outlined">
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
              Decimals
            </InputLabel>
            <OutlinedInput
              label="Decimals"
              fullWidth
              value={decimals}
              onChange={handleDecimalsChange}
              id="outlined-adornment-password"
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
            />
          </FormControl>
          <div className="bg-white w-full flex flex-col items-center bottom-2">
            <div className="py-4 w-full">
              <div className="flex mt-4 w-full">
                <button
                  type="submit"
                  onClick={gotoConfirmImportToken}
                  style={{
                    background: 'linear-gradient(to right, #EF5F14, #E88947)',
                  }}
                  className="flex h-14 items-center mt-4 w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  // disabled={!isValid}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </CustomTabPanel>
      </Box>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    enrollmentId: state.passwordReducer.enrollmentId,
    connectedDapps: state.passwordReducer.connectedDapps,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    pemPrivateKey: state.passwordReducer.pemPrivateKey,
    pemPublicKey: state.passwordReducer.pemPublicKey,
    searchTokens: state.passwordReducer.searchTokens,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(ImportToken);
