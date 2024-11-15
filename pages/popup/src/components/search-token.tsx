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
} from '@mui/icons-material';
import profileImage from './../assets/profile.png';
import { useLocation, useNavigate } from 'react-router-dom';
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
const drawerBleeding = 56;
import ReceiveToken from './receive_token';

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
  tokenAddress: string;
  enrollmentId: string;
  networkName: string;
  tokenName: string;
  numOfTokens: number;
  currencyName: string;
  balance: number;
  logo: string;
  decimals: number;
}
interface Props {
  network: string;
  tokens: Token[];
  networks: Network[];
  setIsLoggedIn: (status: boolean) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const SearchToken: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const [tokens, setTokens] = useState(props.tokens);
  const [currentBalance, setCurrentBalance] = useState('');
  const location = useLocation();
  const [defaultTokenAddress, setDefaultTokenAddress] = useState('');
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const handleTokenClick = (token: Token) => {
    setSelectedToken(token); // Set the selected token
    setOpen(true);
    // toggleDrawer(true); // Open the drawer when a token is clicked
  };
  // console.log('props in search', props);
  useEffect(() => {
    const data = location.state;
    const network = props.networks.find(network => network.networkName === props.network);
    // console.log('network', props.network, network, network?.defaultTokenAddress);

    setCurrentBalance(data.currentBalance);
    setDefaultTokenAddress(network?.defaultTokenAddress || '');
  }, [location.state]);
  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);

  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    // console.log('hebheasasas');
    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;

  const [searchQuery, setSearchQuery] = useState('');
  const [isSecondDrawerOpen, setIsSecondDrawerOpen] = useState(false);

  const openSecondDrawer = () => {
    toggleDrawer(false); // Close the first drawer
    setIsSecondDrawerOpen(true); // Open the second drawer
  };
  const handleSearchChange = (e: any) => {
    const query = e.target.value;
    setSearchQuery(query);
    // console.log(' hebh', e.target.value);
  };

  const filteredTokens = tokens.filter(token => token.tokenName.toLowerCase().includes(searchQuery.toLowerCase()));

  const gotoSendToken = () => {
    if (selectedToken) {
      navigate('/send-token', { state: { selectedToken } }); // Pass selected token details
    }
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
          <div className="flex justify-center items-center w-full">
            <TextField
              value={searchQuery}
              onChange={handleSearchChange} // Trigger the search on typing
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
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <Box
        className="px-4 py-2 w-full mt-2"
        sx={{
          maxHeight: '100%', // Adjust this as needed for half-height constraint
          overflowY: 'auto', // Enables vertical scroll
        }}>
        {filteredTokens.length === 0 ? (
          <p className="text-gray-500 w-full flex justify-center text-base">No Results found</p>
        ) : (
          filteredTokens.map(token =>
            // Ensure the conditions are checked before rendering the token box
            props.network.toLowerCase() === token.networkName.toLowerCase() ||
            (token.tokenAddress === 'klp-6b616c70616363-cc' &&
              props.network.toLowerCase() === token.networkName.toLowerCase()) ? (
              <Box
                onClick={() => handleTokenClick(token)}
                className="flex py-4 border-b border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
                {/* Token Logo */}
                {defaultTokenAddress === token.tokenAddress ? (
                  <img src={giniLogo} alt={token.tokenAddress} className="w-8 h-8" />
                ) : token.logo ? (
                  <img src={token.logo} alt={token.tokenAddress} className="w-8 h-8" />
                ) : (
                  <div className="w-8 h-8">
                    <DefaultTokenIcon className="w-8 h-8" />
                  </div>
                )}

                {/* Token Name */}
                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-black text-sm font-normal">{token.tokenName}</p>
                </Box>

                {/* Token Amount */}
                <p className="text-slate-800 text-sm font-normal flex items-center">
                  {Number((token.balance / Math.pow(10, token.decimals)).toFixed(8))} {token.currencyName}
                </p>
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
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    tokens: state.passwordReducer.tokens,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
    // isBalanceHidden: state.passwordReducer.isBalanceHidden
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(SearchToken);
