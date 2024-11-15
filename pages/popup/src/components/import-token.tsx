import React, { useEffect, useState } from 'react';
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
  CircularProgress,
  FormHelperText,
  SwipeableDrawer,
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
  KeyboardReturn,
} from '@mui/icons-material';
import profileImage from './../assets/profile.png';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import {
  DefaultTokenIcon,
  LogoutIcon,
  ProfileIcon,
  ReceiveIcon,
  SearchIcon,
  SendIcon,
} from './assets/transactions-list';
import giniLogo from './../assets/gini.png';
import { evaluateTransaction } from 'kalp-wallet-ts';
import ReceiveToken from './receive_token';

const drawerBleeding = 56;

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
  tokens: Token[];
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
  defaultTokenAddress: string;
}

interface Token {
  enrollmentId: string;
  networkName: string;
  tokenName: string;
  numOfTokens: number;
  currencyName: string;
  balance: number;
  decimals: number;
  logo: string;
  tokenAddress: string;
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
  const [searchTokens, setSearchTokens] = useState(props.tokens);
  const [cert, setCert] = useState<string>('');
  const [loading, setLoading] = useState(false); // State to manage loading
  const [isError, setIsError] = useState(false); // State for error handling
  const [helperText, setHelperText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const filteredTokens = searchTokens.filter(token =>
    token.tokenName.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const [defaultTokenAddress, setDefaultTokenAddress] = useState('');
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  useEffect(() => {
    const network = props.networks.find(network => network.networkName === props.network);
    // console.log('network', props.network, network, network?.defaultTokenAddress);

    setDefaultTokenAddress(network?.defaultTokenAddress || '');
  }, []);

  const handleSearchChange = (e: any) => {
    const query = e.target.value;
    setSearchQuery(query);
    // console.log(' hebh', e.target.value);
  };

  const handleTokenContractAddressChange = (event: any) => {
    setTokenContractAddress(event.target.value);
    setIsError(false); // Reset error state when the input changes
    setHelperText(''); // Clear helper text when input changes
    setVerified(false); // Reset verification state when input changes
  };

  // Check contract on Enter key press or button click
  const handleKeyDown = (event: any) => {
    if (event.key === 'Enter') {
      checkContract();
    }
  };

  const checkContract = () => {
    setLoading(true);
    const tokenExists = props.tokens.some(
      token => token.tokenAddress === tokenContractAddress && token.networkName === props.network,
    );

    if (tokenExists) {
      setIsError(true);
      setHelperText('This contract address already exists');
      setLoading(false);
    } else {
      // Simulate token details fetch or verification
      tokenDetails(tokenContractAddress)
        .then(() => {
          setVerified(true); // Set as verified if successful
          setLoading(false);
        })
        .catch(() => {
          setIsError(true);
          setHelperText('Contract verification failed'); // Error message for failure
          setVerified(false);
          setLoading(false);
        });
    }
  };

  // Navigate to confirm token import page
  const gotoConfirmImportToken = () => {
    navigate('/confirm-import-token', {
      state: { tokenName, tokenSymbol, balanceOf, decimals, tokenAddress: tokenContractAddress },
    });
  };

  const [isDisabled, setIsDisabled] = React.useState(false); // New state to control disabled input
  const [verified, setVerified] = useState(false);
  const tokenDetails = async (tokenContractAddress: string) => {
    try {
      // console.log('hello tokendetails', tokenContractAddress);
      const certificate = props.certsAndKeys[props.network]?.certificate;
      setCert(certificate || '');

      const enrollmentID = props.enrollmentId;
      const privateKeyString = props.pemPrivateKey;
      const network = props.networks.find((network: Network) => network.networkName === props.network);

      if (!network) {
        throw new Error('Network not found');
      }

      // console.log('hello tokendetails', network);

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
        setIsError(true);
        setHelperText('Contract address not found');
        setLoading(false);
        // console.log(e.message);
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
        setIsError(true);
        setHelperText('Contract address not found');
        setLoading(false);

        // console.log(e.message);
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
        // console.log(e.message);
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
        // console.log(e.message);
      }

      // console.log('hello tokendetails', name, symbol);

      if (name !== '' || symbol !== '') {
        setIsDisabled(true);
        setVerified(true);
        setIsError(false);
        setHelperText(`Token: ${name} (${symbol})`); // Show token name and symbol
      }

      setTokenName(name);
      setTokenSymbol(symbol);
      setBalanceOf(balance);
      setDecimals(decimals);
    } catch (e: any) {
      // console.log(e.message);
    } finally {
      setLoading(false);
    }
  };
  const handleTokenSymbolChange = (event: any) => {
    setTokenSymbol(event.target.value);
  };
  const handleTokenClick = (token: Token) => {
    setSelectedToken(token); // Set the selected token
    setOpen(true);
    // toggleDrawer(true); // Open the drawer when a token is clicked
  };
  const handleTokenNameChange = (event: any) => {
    setTokenName(event.target.value);
  };

  const handleDecimalsChange = (event: any) => {
    setDecimals(event.target.value);
  };

  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  // console.log('props', props);
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    // console.log('hebheasasas');
    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;

  const [isSecondDrawerOpen, setIsSecondDrawerOpen] = useState(false);

  const openSecondDrawer = () => {
    toggleDrawer(false); // Close the first drawer
    setIsSecondDrawerOpen(true); // Open the second drawer
  };
  const gotoSendToken = async () => {
    const certificate = props.certsAndKeys[props.network]?.certificate;
    setCert(certificate || '');

    const enrollmentID = props.enrollmentId;
    const privateKeyString = props.pemPrivateKey;
    const network = props.networks.find((network: Network) => network.networkName === props.network);

    if (!network) {
      throw new Error('Network not found');
    }

    let decimals = 0,
      balance = 0;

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
      // console.log(e.message);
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
      // console.log(e.message);
    }
    const currentBalance = Number((balance / Math.pow(10, decimals || 0)).toFixed(8));
    if (selectedToken) {
      navigate('/send-token', { state: { selectedToken } }); // Pass selected token details
    }
  };
  return (
    <div
      className="flex flex-col items-center p-6 w-full bg-white"
      style={{ padding: '24px 20px', width: '22.5rem', height: '37rem', display: 'flex', flexDirection: 'column' }}>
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
            <Box
              className="overflow-y-auto"
              style={{
                maxHeight: '400px', // Set a maximum height for the scrollable area
                width: '100%',
                marginTop: '1rem',
                padding: '0 0.5rem',
              }}>
              {filteredTokens.length === 0 ? (
                <p className="text-gray-500 w-full flex justify-center text-base">No Results found</p>
              ) : (
                filteredTokens.map((token: Token) =>
                  props.network.toLowerCase() === token.networkName.toLowerCase() ||
                  (token.tokenAddress === 'klp-6b616c70616363-cc' &&
                    props.network.toLowerCase() === token.networkName.toLowerCase()) ? (
                    <Box
                      // onClick={() => setOpen(true)}
                      onClick={() => handleTokenClick(token)}
                      // onClick={() => gotoTransactionResult(status, title, '', transactionId)}
                      key={token.tokenAddress} // Ensure to provide a unique key for each token
                      className="flex px-2 mt-4 py-4 w-full border rounded-lg border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
                      {/* Token Logo */}
                      {defaultTokenAddress === token.tokenAddress ? (
                        <img
                          src={giniLogo}
                          alt={token.tokenAddress}
                          className="w-10 h-10 rounded-full backdrop-blur-[13px]"
                        />
                      ) : token.logo ? (
                        <img
                          src={token.logo}
                          alt={token.tokenAddress}
                          className="w-10 h-10 rounded-full backdrop-blur-[13px]"
                        />
                      ) : (
                        <div className="w-10 h-10">
                          <DefaultTokenIcon className="w-10 h-10 rounded-full backdrop-blur-[13px]" />
                        </div>
                      )}

                      {/* Token Name */}
                      <div className="flex flex-col">
                        <Box className="flex-1 flex items-center pl-2.5">
                          <p className="text-slate-800 text-lg font-normal">
                            {token.tokenName} ({token.currencyName})
                          </p>
                        </Box>
                      </div>
                    </Box>
                  ) : null,
                )
              )}
            </Box>

            <SwipeableDrawer
              container={container}
              anchor="bottom"
              open={open}
              onClose={toggleDrawer(false)}
              onOpen={toggleDrawer(true)}
              swipeAreaWidth={drawerBleeding}
              disableSwipeToOpen={false}
              sx={{ padding: 0 }}
              ModalProps={{
                keepMounted: true,
              }}>
              <Box className="w-full">
                {/* Grey Bar */}
                <Box className="w-12 h-1.5 bg-[#afb4c0] rounded-[100px] mx-auto my-3"></Box>

                {/* Send Button */}
                <Box
                  onClick={gotoSendToken}
                  className="flex items-center cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200 gap-[8.88px] justify-start p-6 w-full">
                  <SendIcon />
                  <p className="text-slate-800 text-lg font-semibold leading-[25.20px]">Send</p>
                </Box>

                {/* Full-width Divider */}
                <Box className="border-t border-gray-300 w-full" />

                {/* Receive Button */}
                <Box
                  onClick={openSecondDrawer}
                  className="flex items-center cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200 gap-[8.88px] justify-start p-6 w-full">
                  <ReceiveIcon />
                  <p className="text-slate-800 text-lg font-semibold leading-[25.20px]">Receive</p>
                </Box>
              </Box>
            </SwipeableDrawer>
            <SwipeableDrawer
              container={container}
              swipeAreaWidth={drawerBleeding}
              disableSwipeToOpen={false}
              sx={{ padding: 0 }}
              ModalProps={{
                keepMounted: true,
              }}
              anchor="bottom"
              open={isSecondDrawerOpen}
              onClose={() => setIsSecondDrawerOpen(false)}
              onOpen={() => setIsSecondDrawerOpen(true)}>
              <ReceiveToken />
            </SwipeableDrawer>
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
              onKeyDown={handleKeyDown}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton onClick={checkContract} edge="end" aria-label="enter">
                    {loading ? (
                      <CircularProgress size={24} sx={{ color: 'grey' }} /> // Show loading spinner
                    ) : (
                      <KeyboardReturn sx={{ color: 'grey' }} /> // Set icon color to grey
                    )}
                  </IconButton>
                </InputAdornment>
              }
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
            {helperText && <FormHelperText error={isError}>{helperText}</FormHelperText>}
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
              disabled={isDisabled || (verified && tokenSymbol === '')}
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
              disabled={isDisabled || (verified && tokenName === '')}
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
              disabled={isDisabled || (verified && decimals === 0)}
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
          <Box sx={{ marginTop: 'auto', width: '100%' }}>
            <div className="flex mt-4 w-full">
              <button
                type="submit"
                onClick={gotoConfirmImportToken}
                style={{
                  background:
                    tokenContractAddress === '' || isError || !verified
                      ? 'linear-gradient(to right, #d3d3d3, #d3d3d3)' // Disabled background
                      : 'linear-gradient(to right, #EF5F14, #E88947)', // Active background
                }}
                className={`flex h-14 items-center mt-4 w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  tokenContractAddress === '' || isError || !verified ? 'cursor-not-allowed' : ''
                }`}
                disabled={tokenContractAddress === '' || isError || !verified} // Disable the button if there's an error or empty token address
              >
                Next
              </button>
            </div>
          </Box>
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
    tokens: state.passwordReducer.tokens,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(ImportToken);
