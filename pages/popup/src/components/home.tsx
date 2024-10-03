import { Avatar, Box, Chip, Fab } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Select, Space, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, IconButton } from '@mui/material';
import {
  AccessTime,
  CallMade,
  ContentCopy,
  SwapHoriz,
  VerifiedUserOutlined,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import giniLogo from './../assets/gini.png';
import { connect } from 'react-redux';
import profileImage from './../assets/profile.png';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Button, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { setNetwork } from '@src/Action/passwordAction';
import { CopyIcon, OrangeCopyIcon, VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';

interface Network {
  networkName: string;
  rpcURL: string;
  nglURL: string;
  channelName: string;
  isTestNet: boolean;
}

interface HomeProps {
  network: string;
  isLoggedIn: boolean;
  isKYCed: boolean;
  enrollmentId: string;
  networks: Network[];
  setNetwork: (networkName: string) => void;
}

const Home: React.FC<HomeProps> = props => {
  console.log('seephrase props', props);

  const navigate = useNavigate();
  useEffect(() => {
    if (!props.isLoggedIn) {
      navigate('/login');
    }
  });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedItem, setSelectedItem] = useState(props.network);

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (item: any) => {
    if (item === 'Kalp Testnet') {
      props.setNetwork('Kalp Testnet');
    } else {
      props.setNetwork(item);
    }
    setSelectedItem(item);
    setAnchorEl(null);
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
  const [enrollmentID, setEnrollmentID] = useState(props.enrollmentId);
  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
  };
  const [isBalanceHidden, setIsBalanceHidden] = useState(true);
  const [currentBalance, setCurrentBalance] = useState(0);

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
      console.log('Enrollment ID copied to clipboard');
      messageApi.info('EnrollmentID copied!');
    });
  };

  const handleDelete = () => {
    navigator.clipboard.writeText(enrollmentID).then(() => {
      console.log('Enrollment ID copied to clipboard');
      messageApi.info('EnrollmentID copied!');
    });
  };

  const trimValue = (value: string, startLength = 9, endLength = 6) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const url =
          props.network === 'Kalp Stagenet'
            ? 'https://stg-kalp-faucet.p2eppl.com/faucet/getbalance'
            : 'https://faucet-test.kalp.network/faucet/getbalance';

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            enrollmentId: props.enrollmentId,
          }),
        });
        const data = await response.json();
        setCurrentBalance(data.balance);
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };

    fetchBalance();
  }, [props.network]); // Add props.network as a dependency

  const gotoSendToken = () => {
    navigate('/send-token', { state: { currentBalance } });
  };
  const gotoTransactions = () => {
    navigate('/transactions');
  };
  return (
    <div className="p-4" style={{ width: '22.5rem', height: '37rem' }}>
      {contextHolder}

      <div className="flex justify-between">
        <Avatar
          onClick={() => navigate('/ProfileSidebar')}
          alt="Remy Sharp"
          src={profileImage}
          className="cursor-pointer hover:outline hover:outline-2 hover:outline-gray-500"
        />
        <div className="flex items-center">
          {!props.isKYCed && (
            <Chip
              label="KYC Pending"
              // onClick={gotoKYCVerification}
              size="small"
              style={{ color: '#D7A638', backgroundColor: '#D7A63833', marginRight: '10px' }}
            />
          )}
          <div className="flex items-center space-x-2 rounded-lg">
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
              {/* <MenuItem onClick={() => handleClose('Kalp Stagenet')}>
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
              </MenuItem> */}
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

      <Card
        sx={{ borderRadius: '16px', marginTop: '2rem', color: '#FFFFFF' }}
        className="bg-gradient-to-tr w-full flex flex-col items-center justify-center from-black via-black to-[#EF5F14] p-2">
        <CardContent>
          <Box
            sx={{
              width: '14rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between', // Ensures icon is on the extreme right
              background: '#FFFFFF33',
              borderRadius: '30px',
              padding: '6px 12px',
              color: '#FFFFFF',
              position: 'relative', // Needed for positioning
            }}
            onClick={handleCopy}>
            {/* Enrollment ID */}
            <p className="text-sm">{trimValue(enrollmentID)}</p>

            {/* Copy Icon aligned to the right */}
            <IconButton
              sx={{
                color: 'black',
                background: '#E7E7E7',
                fontSize: '1.5rem',
                width: '2rem', // Adjusting button size
                height: '2rem', // Adjusting button size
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
              <OrangeCopyIcon />
            </IconButton>
          </Box>
        </CardContent>
        <CardContent className="flex justify-between items-center">
          <div className="h-11 justify-start items-center gap-1.5 inline-flex">
            <img className="w-8 h-8 rounded-3xl backdrop-blur-[13px]" src={giniLogo} />
            <div className="w-[159.79px] h-11">
              <span className="text-white text-3xl font-bold font-['Clear Sans']">87,430</span>
              <span className="text-[#afb4c0] text-[20.84px] font-normal font-['Clear Sans']">.12</span>
            </div>
            <div className="w-6 h-6 relative">
              <div className="w-[18px] h-3.5 left-[3px] top-[5px] absolute"></div>
            </div>
          </div>
          <p className="font-bold text-base">
            {isBalanceHidden ? (
              <span className="tracking-widest text-lg">**********</span>
            ) : currentBalance !== null && currentBalance !== undefined ? (
              <div className="flex">
                <img className="w-8 h-8 rounded-3xl backdrop-blur-[13px]" src={giniLogo} />
                <div>
                  <span className="text-white text-3xl font-bold font-['Clear Sans']">
                    {currentBalance === 0 ? '00' : currentBalance.toLocaleString()} {/* Integer part */}
                  </span>
                  <span className="text-[#afb4c0] text-[20.84px] font-normal font-['Clear Sans']">
                    {`.${currentBalance === 0 ? '00000000' : currentBalance.toFixed(8).split('.')[1]}`}{' '}
                    {/* Decimal part */}
                  </span>
                </div>
              </div>
            ) : (
              'Loading...'
            )}
          </p>

          <IconButton onClick={toggleBalanceVisibility} style={{ color: '#FFFFFF' }}>
            {isBalanceHidden ? <VisibilityOffPassword /> : <VisibilityPassword />}
          </IconButton>
        </CardContent>
      </Card>

      <div className="flex w-full mt-4">
        <div className="flex flex-col items-center w-1/3">
          <Fab
            onClick={gotoSendToken}
            size="medium"
            sx={{
              backgroundColor: '#EF5F14',
              '&:hover': {
                backgroundColor: '#B44410',
              },
              marginBottom: '0.5rem',
              color: 'white',
            }}
            aria-label="add">
            <CallMade />
          </Fab>
          <p>Send</p>
        </div>
        <div className="relative flex flex-col items-center w-1/3">
          <div className="relative">
            <Fab
              size="medium"
              sx={{
                backgroundColor: '#EF5F14',
                '&:hover': {
                  backgroundColor: '#B44410',
                },
                marginBottom: '0.5rem',
                color: 'white',
              }}
              aria-label="add">
              <SwapHoriz />
            </Fab>
            {/* "Soon" Chip */}
            <span className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 px-2 py-0.5 text-xs font-bold text-black bg-[#f9ff8e] rounded-full">
              Soon
            </span>
          </div>
          <p>Bridge</p>
        </div>

        <div className="flex flex-col items-center w-1/3">
          <Fab
            onClick={gotoTransactions}
            size="medium"
            sx={{
              backgroundColor: '#EF5F14',
              '&:hover': {
                backgroundColor: '#B44410',
              },
              marginBottom: '0.5rem',
              color: 'white',
            }}
            aria-label="add">
            <AccessTime />
          </Fab>
          <p>Transactions</p>
        </div>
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
  };
};

const mapDispatchToProps = {
  setNetwork,
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
