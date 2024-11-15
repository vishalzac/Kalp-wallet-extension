import {
  Avatar,
  Badge,
  Box,
  Chip,
  Divider,
  Fab,
  List,
  ListItem,
  Skeleton,
  SwipeableDrawer,
  Tooltip,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Select, Space, message } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card, CardContent, IconButton } from '@mui/material';
const drawerBleeding = 56;
import { Global } from '@emotion/react';
import giniLogo from './../assets/gini.png';
import orangeCopy from './../assets/documents/24/orangeCopy.png';
import { connect } from 'react-redux';
import profileImage from './../assets/profile.png';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Button, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { setNetwork, updateTokenBalance } from '@src/Action/passwordAction';
import {
  CopyIcon,
  DefaultTokenIcon,
  DescendingIcon,
  HistoryIcon,
  ImportTokenIcon,
  NotificationIcon,
  OrangeCopyIcon,
  ReceiveIcon,
  SearchIcon,
  SendIcon,
  VisibilityOffPassword,
  VisibilityPassword,
} from './assets/transactions-list';
import ReceiveToken from './receive_token';
import { evaluateTransaction } from 'kalp-wallet-ts';
import { Studio } from './assets/pin-wallet';

interface Network {
  networkName: string;
  rpcURL: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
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

interface HomeProps {
  window?: () => Window;
  network: string;
  isLoggedIn: boolean;
  isKYCed: boolean;
  enrollmentId: string;
  networks: Network[];
  tokens: Token[];
  notificationLastId: string;
  certsAndKeys: Record<string, { certificate: string }>;
  pemPrivateKey: string;
  setNetwork: (networkName: string) => void;
  updateTokenBalance: (tokenName: string, balance: number, networkName: string) => void;
}

const Home: React.FC<HomeProps> = props => {
  // console.log('seephrase props', props);
  const { window } = props;
  const [defaultTokenAddress, setDefaultTokenAddress] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const isSignedUp = localStorage.getItem('isSignedUp');
    // Check if isLoggedIn is either null, undefined, or "false" (string form)
    if (isSignedUp === 'true') {
      if (!isLoggedIn || isLoggedIn === 'false') {
        navigate('/login');
      }
    }
    // getLatestNotifications(props.notificationLastId);
  });

  const gotoImportToken = () => {
    navigate('/import-token');
  };
  const gotoSearchToken = () => {
    navigate('/search-token', { state: { currentBalance } });
  };
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container = window !== undefined ? () => window().document.body : undefined;

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedItem, setSelectedItem] = useState(props.network);
  const [tokens, setTokens] = useState(props.tokens);
  const [showNotificationDot, setShowNotificationDot] = useState(false);
  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };
  const [skeletonMainBalanceLoading, setskeletonMainBalanceLoading] = useState(false);

  const getLatestNotifications = async (lastID: string): Promise<void> => {
    try {
      const response = await fetch('https://stg-wallet-notification.p2eppl.com/notification/v1/latest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lastNotificationID: lastID,
          version: '0.0.1',
        }),
      });
      const data = await response.json();

      if (response.ok) {
        if (data.message === 'No new notifications') {
          // console.log('No new notifications');
          setShowNotificationDot(false);
        } else {
          // Loop through the notifications and dispatch each one to the Redux store
          setShowNotificationDot(true);
        }
      } else {
        console.error('Error fetching notifications:', data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleClose = (item: any) => {
    if (item === 'Kalp Testnet') {
      props.setNetwork('Kalp Testnet');
    } else {
      props.setNetwork(item);
    }
    setSelectedItem(item);
    setAnchorEl(null);
    navigate('/loading-screen');
  };

  const renderSelectedIcon = () => {
    if (selectedItem === 'Kalp Testnet') {
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M11.625 7.875C11.625 7.875 11.625 11.3077 11.625 13.8762C11.625 15.1188 10.6176 16.125 9.375 16.125V16.125C8.13236 16.125 7.125 15.1176 7.125 13.875V7.875"
            stroke="#EF5F14"
            strokeLinejoin="round"
          />
          <path
            d="M11.625 6.375H12.375C12.7892 6.375 13.125 6.71079 13.125 7.125V7.125C13.125 7.53921 12.7892 7.875 12.375 7.875H6.375C5.96079 7.875 5.625 7.53921 5.625 7.125V7.125C5.625 6.71079 5.96079 6.375 6.375 6.375H8.625"
            stroke="#EF5F14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.125 13.875V11.625H8.625V13.875C8.625 14.2892 8.96079 14.625 9.375 14.625C9.78921 14.625 10.125 14.2892 10.125 13.875Z"
            stroke="#EF5F14"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="3" r="1" stroke="#EF5F14" strokeLinejoin="round" />
          <circle cx="10.125" cy="6.375" r="0.375" fill="#EF5F14" />
          <circle cx="7.125" cy="4.125" r="0.625" stroke="#EF5F14" strokeLinejoin="round" />
        </svg>
      );
    } else if (selectedItem === 'Kalp Stagenet') {
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="9" cy="9" r="0.75" fill="#0CAB7C" />
          <path
            d="M12.25 9C12.25 11.0103 11.8415 12.8055 11.2044 14.0797C10.5524 15.3838 9.74412 16 9 16C8.25588 16 7.4476 15.3838 6.79556 14.0797C6.15848 12.8055 5.75 11.0103 5.75 9C5.75 6.98972 6.15848 5.19448 6.79556 3.92031C7.4476 2.61623 8.25588 2 9 2C9.74412 2 10.5524 2.61623 11.2044 3.92031C11.8415 5.19448 12.25 6.98972 12.25 9Z"
            stroke="#0CAB7C"
          />
          <path
            d="M10.495 12.0622C8.75409 13.0673 6.99513 13.6112 5.57312 13.6965C4.11773 13.7839 3.17993 13.392 2.80787 12.7476C2.43581 12.1032 2.56533 11.0951 3.36868 9.87834C4.15361 8.68952 5.50409 7.43815 7.24504 6.43301C8.98599 5.42787 10.745 4.884 12.167 4.79865C13.6224 4.71129 14.5602 5.10317 14.9322 5.7476C15.3043 6.39202 15.1748 7.40012 14.3714 8.61685C13.5865 9.80567 12.236 11.057 10.495 12.0622Z"
            stroke="#0CAB7C"
          />
          <path
            d="M10.6259 6.18587C8.88495 5.18073 7.12599 4.63686 5.70398 4.55151C4.24859 4.46415 3.31079 4.85603 2.93873 5.50045C2.56667 6.14488 2.69619 7.15298 3.49954 8.3697C4.28446 9.55852 5.63495 10.8099 7.3759 11.815C9.11685 12.8202 10.8758 13.364 12.2978 13.4494C13.7532 13.5368 14.691 13.1449 15.0631 12.5005C15.4351 11.856 15.3056 10.8479 14.5023 9.6312C13.7173 8.44238 12.3669 7.19101 10.6259 6.18587Z"
            stroke="#0CAB7C"
          />
        </svg>
      );
    }
    return;
  };

  const [messageApi, contextHolder] = message.useMessage();
  const info = () => {
    messageApi.info('EnrollmentID copied!');
  };
  const gotoKYCVerification = () => {
    navigate('/kyc-form'); // Navigate to the /about route
  };
  const gotoNotification = () => {
    navigate('/notifications'); // Navigate to the /about route
  };
  const [enrollmentID, setEnrollmentID] = useState(props.enrollmentId);
  const handleChange = (value: string) => {
    // console.log(`selected ${value}`);
  };
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [currentBalance, setCurrentBalance] = useState(0);
  const [isFirstDrawerOpen, setIsFirstDrawerOpen] = useState(false);
  const [isSecondDrawerOpen, setIsSecondDrawerOpen] = useState(false);

  const toggleFirstDrawer = (open: boolean) => {
    setIsFirstDrawerOpen(open);
  };

  const openSecondDrawer = () => {
    toggleDrawer(false); // Close the first drawer
    setIsSecondDrawerOpen(true); // Open the second drawer
  };

  useEffect(() => {
    const storedEnrollmentID = props.enrollmentId;
    if (storedEnrollmentID) {
      setEnrollmentID(storedEnrollmentID);
    }
  }, []);
  const toggleBalanceVisibility = () => {
    setIsBalanceHidden(!isBalanceHidden);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(enrollmentID).then(() => {
      // console.log('Public address copied to clipboard');
      messageApi.info('Public address copied!');
    });
  };

  const handleDelete = () => {
    navigator.clipboard.writeText(enrollmentID).then(() => {
      // console.log('Public address copied to clipboard');
      messageApi.info('Public address copied!');
    });
  };

  const trimValue = (value: string, startLength = 9, endLength = 6) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };
  const location = useLocation();
  const [decimals, setDecimals] = useState(0);

  // console.log('current balance', currentBalance);
  useEffect(() => {
    if (location.state) {
      const data = location.state;
      if (data.currentBalance) {
        setCurrentBalance(data.currentBalance);
        setDecimals(data.decimals);
      }
      const network = props.networks.find(network => network.networkName === props.network);
      // console.log('network', props.network, network, network?.defaultTokenAddress);

      const token = props.tokens.find(
        token => token.networkName === props.network && token.tokenAddress === network?.defaultTokenAddress,
      );
      // console.log('token', token);
      setDefaultTokenAddress(network?.defaultTokenAddress || '');
      // console.log('njsnjda', network?.defaultTokenAddress);
      setCurrentBalance(Number(((token?.balance || 0) / Math.pow(10, token?.decimals || 0)).toFixed(8)));
    } else {
      // If data.currentBalance doesn't exist, look for GINI token in the tokens array
      const network = props.networks.find(network => network.networkName === props.network);
      // console.log('network', props.network, network, network?.defaultTokenAddress);

      const token = props.tokens.find(
        token => token.networkName === props.network && token.tokenAddress === network?.defaultTokenAddress,
      );
      // console.log('token', token);
      setDefaultTokenAddress(network?.defaultTokenAddress || '');
      // console.log('njsnjda', network?.defaultTokenAddress);
      setCurrentBalance(Number(((token?.balance || 0) / Math.pow(10, token?.decimals || 0)).toFixed(8)));
    }
  }); // Add props.network as a dependency
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const gotoSendToken = () => {
    if (selectedToken) {
      navigate('/send-token', { state: { selectedToken } }); // Pass selected token details
    }
  };
  const handleTokenClick = (token: Token) => {
    setSelectedToken(token); // Set the selected token
    setOpen(true);
    // toggleDrawer(true); // Open the drawer when a token is clicked
  };
  const gotoReceiveToken = () => {
    navigate('/receive-token', { state: { enrollmentID } });
  };
  const gotoTransactions = () => {
    navigate('/transactions');
  };
  const [isLexicographical, setIsLexicographical] = useState(true);
  const [sortedTokens, setSortedTokens] = useState([...tokens]);

  // Function to sort tokens either lexicographically or reverse
  const sortTokens = () => {
    const sorted = [...tokens].sort((a, b) => {
      if (isLexicographical) {
        return a.tokenName.localeCompare(b.tokenName);
      } else {
        return b.tokenName.localeCompare(a.tokenName);
      }
    });
    setSortedTokens(sorted);
  };
  const toggleSortOrder = () => {
    setIsLexicographical(!isLexicographical);
    sortTokens();
  };
  return (
    <div className="p-4" style={{ width: '22.5rem', height: '37rem', display: 'flex', flexDirection: 'column' }}>
      {contextHolder}

      <div className="flex justify-between">
        <Avatar
          onClick={() => navigate('/ProfileSidebar')}
          alt="Remy Sharp"
          src={profileImage}
          className="cursor-pointer hover:outline hover:outline-2 hover:outline-gray-500"
        />
        <div className="flex items-center">
          {/* {!props.isKYCed && (
            <Chip
              label="KYC Pending"
              // onClick={gotoKYCVerification}
              size="small"
              style={{ color: '#D7A638', backgroundColor: '#D7A63833', marginRight: '10px' }}
            />
          )} */}
          {/* <div
            onClick={gotoNotification}
            className="w-8 h-8 p-[5px] rounded-full justify-center items-center inline-flex hover:bg-gray-200 cursor-pointer">
            <div className="w-6 h-6 relative flex-col justify-start items-start flex">
              <div className="w-6 h-6 relative">
                <NotificationIcon />
              </div>
              {showNotificationDot && (
                <div className="w-2.5 h-2.5 absolute right-0.5 bg-[#f44336] rounded-full border border-white"></div>
              )}
            </div>
          </div> */}

          <div className="flex items-center ml-4 space-x-2 rounded-lg">
            <Button
              onClick={handleClick}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{
                borderRadius: '0.5rem',
                bgcolor: selectedItem === 'Kalp Testnet' ? '#ffeee8' : '#e1f0e6',
                padding: '6px 12px',
                textTransform: 'none',
                color: 'black',
                '&:hover': {
                  bgcolor: selectedItem === 'Kalp Testnet' ? '#ffeee8' : '#e1f0e6',
                },
              }}>
              {renderSelectedIcon()}
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => handleClose(selectedItem)}
              MenuListProps={{
                'aria-labelledby': 'basic-button',
              }}
              sx={{
                '& .MuiPaper-root': {
                  borderRadius: '8px',
                  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
                },
              }}>
              <MenuItem onClick={() => handleClose('Kalp Testnet')}>
                <ListItemIcon>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M11.625 7.875C11.625 7.875 11.625 11.3077 11.625 13.8762C11.625 15.1188 10.6176 16.125 9.375 16.125V16.125C8.13236 16.125 7.125 15.1176 7.125 13.875V7.875"
                      stroke="#EF5F14"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.625 6.375H12.375C12.7892 6.375 13.125 6.71079 13.125 7.125V7.125C13.125 7.53921 12.7892 7.875 12.375 7.875H6.375C5.96079 7.875 5.625 7.53921 5.625 7.125V7.125C5.625 6.71079 5.96079 6.375 6.375 6.375H8.625"
                      stroke="#EF5F14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.125 13.875V11.625H8.625V13.875C8.625 14.2892 8.96079 14.625 9.375 14.625C9.78921 14.625 10.125 14.2892 10.125 13.875Z"
                      stroke="#EF5F14"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="3" r="1" stroke="#EF5F14" strokeLinejoin="round" />
                    <circle cx="10.125" cy="6.375" r="0.375" fill="#EF5F14" />
                    <circle cx="7.125" cy="4.125" r="0.625" stroke="#EF5F14" strokeLinejoin="round" />
                  </svg>
                </ListItemIcon>
                <ListItemText
                  primary="Kalp Testnet"
                  primaryTypographyProps={{
                    style: {
                      fontFamily: 'Clearsans',
                      fontSize: '0.875rem',
                    },
                  }}
                />
              </MenuItem>
              {props.networks.some(network => network.networkName === 'Kalp Stagenet') && (
                <MenuItem onClick={() => handleClose('Kalp Stagenet')}>
                  <ListItemIcon>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="9" cy="9" r="0.75" fill="#0CAB7C" />
                      <path
                        d="M12.25 9C12.25 11.0103 11.8415 12.8055 11.2044 14.0797C10.5524 15.3838 9.74412 16 9 16C8.25588 16 7.4476 15.3838 6.79556 14.0797C6.15848 12.8055 5.75 11.0103 5.75 9C5.75 6.98972 6.15848 5.19448 6.79556 3.92031C7.4476 2.61623 8.25588 2 9 2C9.74412 2 10.5524 2.61623 11.2044 3.92031C11.8415 5.19448 12.25 6.98972 12.25 9Z"
                        stroke="#0CAB7C"
                      />
                      <path
                        d="M10.495 12.0622C8.75409 13.0673 6.99513 13.6112 5.57312 13.6965C4.11773 13.7839 3.17993 13.392 2.80787 12.7476C2.43581 12.1032 2.56533 11.0951 3.36868 9.87834C4.15361 8.68952 5.50409 7.43815 7.24504 6.43301C8.98599 5.42787 10.745 4.884 12.167 4.79865C13.6224 4.71129 14.5602 5.10317 14.9322 5.7476C15.3043 6.39202 15.1748 7.40012 14.3714 8.61685C13.5865 9.80567 12.236 11.057 10.495 12.0622Z"
                        stroke="#0CAB7C"
                      />
                      <path
                        d="M10.6259 6.18587C8.88495 5.18073 7.12599 4.63686 5.70398 4.55151C4.24859 4.46415 3.31079 4.85603 2.93873 5.50045C2.56667 6.14488 2.69619 7.15298 3.49954 8.3697C4.28446 9.55852 5.63495 10.8099 7.3759 11.815C9.11685 12.8202 10.8758 13.364 12.2978 13.4494C13.7532 13.5368 14.691 13.1449 15.0631 12.5005C15.4351 11.856 15.3056 10.8479 14.5023 9.6312C13.7173 8.44238 12.3669 7.19101 10.6259 6.18587Z"
                        stroke="#0CAB7C"
                      />
                    </svg>
                  </ListItemIcon>
                  <ListItemText
                    primary="Kalp Stagenet"
                    primaryTypographyProps={{
                      style: {
                        fontFamily:
                          'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                        fontSize: '0.875rem',
                      },
                    }}
                  />
                </MenuItem>
              )}
              {props.networks
                .filter(network => network.networkName !== 'Kalp Testnet' && network.networkName !== 'Kalp Stagenet')
                .map((network, index) => (
                  <MenuItem key={index} onClick={() => handleClose(network.networkName)}>
                    <ListItemText
                      primaryTypographyProps={{
                        style: {
                          fontFamily: 'Clearsans',
                          fontSize: '0.875rem',
                        },
                      }}>
                      {network.networkName}
                    </ListItemText>
                  </MenuItem>
                ))}
            </Menu>
          </div>
        </div>
      </div>

      <Box
        sx={{
          borderRadius: '16px',
          marginTop: '1rem',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
        className="h-28 bg-gradient-to-tr w-full flex flex-col items-center justify-center from-black via-black to-[#EF5F14] p-2">
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between', // Ensures icon is on the extreme right
              background: '#FFFFFF33',
              borderRadius: '30px',
              padding: '6px 12px',
              color: '#FFFFFF',
              position: 'relative', // Needed for positioning
              marginBottom: '16px', // Space between Box and div (adjust as needed)
            }}
            className="w-44 h-6 bg-white/20 items-center gap-[11px]"
            onClick={handleCopy}>
            {/* Enrollment ID */}
            <p className="text-xs">{trimValue(enrollmentID)}</p>

            {/* Copy Icon aligned to the right */}
            <IconButton
              sx={{
                padding: '4px',
                color: 'black',
                background: '#E7E7E7',
                fontSize: '1.5rem',
                width: '1.375rem', // Adjusting button size
                height: '1.375rem', // Adjusting button size
                borderRadius: '50%', // Round button
                position: 'absolute',
                right: '0', // No gap on the right side
                top: '50%',
                transform: 'translateY(-50%)', // Center vertically
              }}
              onClick={e => {
                e.stopPropagation(); // Prevent triggering the parent click event
                handleDelete();
              }}>
              <OrangeCopyIcon className="w-8 h-8" />
            </IconButton>
          </Box>

          <div className="flex w-full">
            <p className="font-bold w-44 text-base">
              {skeletonMainBalanceLoading ? (
                <DappCardSkeleton />
              ) : (
                <>
                  {isBalanceHidden ? (
                    <span className="tracking-widest flex items-center justify-center text-lg w-[159.79px] h-11 text-ellipsis overflow-hidden">
                      **********
                    </span>
                  ) : currentBalance !== null && currentBalance !== undefined ? (
                    <div className="h-11 justify-start items-center gap-1.5 inline-flex">
                      <img className="w-8 h-8 rounded-3xl backdrop-blur-[13px]" src={giniLogo} alt="GINI Logo" />
                      <div className="w-[159.79px] h-11 overflow-hidden text-ellipsis">
                        <span className="text-white text-3xl font-bold font-['Clear Sans']">
                          {currentBalance === 0 ? '00' : currentBalance.toFixed(8).split('.')[0]}
                        </span>
                        <span className="text-[#afb4c0] text-[20.84px] font-normal font-['Clear Sans']">
                          {`.${currentBalance === 0 ? '00' : currentBalance.toFixed(8).split('.')[1]}`}{' '}
                        </span>
                      </div>
                    </div>
                  ) : (
                    'Loading...'
                  )}
                </>
              )}
            </p>

            <IconButton onClick={toggleBalanceVisibility} style={{ color: '#FFFFFF' }}>
              {isBalanceHidden ? <VisibilityOffPassword /> : <VisibilityPassword />}
            </IconButton>
          </div>
        </Box>
      </Box>

      <div className="w-full h-10 justify-between items-center inline-flex mt-6">
        <div
          onClick={gotoImportToken}
          className="px-3.5 py-2.5 bg-white rounded-lg border border-[#e7e7e7] justify-start items-center gap-2.5 flex hover:bg-gray-100 cursor-pointer">
          <div className="w-4 h-4 relative">
            <ImportTokenIcon />
          </div>
          <div className="text-slate-800 text-sm font-normal font-['Clear Sans'] capitalize leading-[18px]">
            Import Token
          </div>
        </div>

        <div className="justify-start items-center gap-2.5 flex">
          <IconButton
            onClick={gotoTransactions}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <HistoryIcon />
          </IconButton>
          <IconButton
            onClick={gotoSearchToken}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <SearchIcon />
          </IconButton>
          <IconButton
            onClick={toggleSortOrder}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <DescendingIcon />
          </IconButton>
        </div>
      </div>

      <Box className="p-4 w-full mt-4" sx={{ maxHeight: '300px', overflowY: 'auto' }}>
        {sortedTokens.map((token, index) =>
          props.network.toLowerCase() === token.networkName.toLowerCase() ||
          (token.tokenAddress === 'klp-6b616c70616363-cc' &&
            props.network.toLowerCase() === token.networkName.toLowerCase()) ? (
            <Box
              key={index}
              onClick={() => handleTokenClick(token)}
              className="flex py-4 items-center border-b border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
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
                <Tooltip title={token.tokenName}>
                  <p className="text-black text-sm font-normal">{token.tokenName}</p>
                </Tooltip>
              </Box>

              {/* Token Amount */}
              {isBalanceHidden ? (
                <span className="tracking-widest text-lg">*****</span>
              ) : skeletonMainBalanceLoading ? (
                <Skeleton variant="text" width="60%" height={35} />
              ) : (
                <div className="text-slate-800 text-sm font-normal flex items-center">
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap" style={{ maxWidth: '6rem' }}>
                    {Number((token.balance / Math.pow(10, token.decimals)).toFixed(8))}
                  </span>
                  <span className="ml-1 whitespace-nowrap">{token.currencyName}</span>
                </div>
              )}
            </Box>
          ) : null,
        )}
      </Box>
      <Box sx={{ marginTop: 'auto', width: '100%' }}>
        <div className="flex items-center w-full justify-center">
          <h2 className="text-end text-xs leading-9 tracking-tight text-black mr-2">Powered By</h2>
          <Studio />
        </div>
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

const DappCardSkeleton = () => {
  return (
    <div className="w-full flex items-center">
      {/* Skeleton for Image */}
      <div className="flex items-center justify-end w-full">
        <Skeleton
          variant="circular"
          width={40}
          height={40}
          sx={{ marginRight: '0.5rem', bgcolor: 'rgba(97, 97, 97)' }}
        />
        <Skeleton variant="text" width="60%" height={40} sx={{ bgcolor: 'rgba(97, 97, 97)' }} />
      </div>
    </div>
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
    connectedDapps: state.passwordReducer.connectedDapps,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    createCSRKey: state.passwordReducer.createCSRKey,
    pemPrivateKey: state.passwordReducer.pemPrivateKey,
    tokens: state.passwordReducer.tokens,
    notificationLastId: state.passwordReducer.notificationLastId,
  };
};

const mapDispatchToProps = {
  setNetwork,
  updateTokenBalance,
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
