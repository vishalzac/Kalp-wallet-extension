import React, { useEffect, useState } from 'react';
import { IconButton, Box, Card, Avatar, ListItemIcon, ListItemText, MenuItem, Menu, Button } from '@mui/material';
import profileImage from './../assets/profile.png';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { resetAppState, setNetwork } from '@src/Action/passwordAction';
import { OrangeCopyIcon } from './assets/transactions-list';
import QRCode from 'react-qr-code';
import { KeyboardArrowDown } from '@mui/icons-material';
import { message } from 'antd';
interface Network {
  networkName: string;
  rpcURL: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  defaultTokenAddress: string;
}
interface UserProfileProps {
  enrollmentId: string;
  network: string;
  networks: Network[];
  setNetwork: (networkName: string) => void;
}
const UserProfile: React.FC<UserProfileProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();
  const [enrollmentID, setEnrollmentID] = useState(props.enrollmentId);
  const [messageApi, contextHolder] = message.useMessage();
  const handleCopy = () => {
    navigator.clipboard.writeText(enrollmentID).then(() => {
      console.log('Public address copied to clipboard');
      messageApi.info('Public address copied!');
    });
  };
  const handleBackClick = () => {
    navigate('/ProfileSidebar'); // Navigate back to the previous page
  };

  const qrValue = JSON.stringify({ enrollmentId: props.enrollmentId, network: props.network });

  const removeWallet = () => {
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
  const trimValue = (value: string, startLength = 14, endLength = 7) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };

  const gotoViewSeedPhrase = () => {
    navigate('/view-seedphrase');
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
  const [selectedItem, setSelectedItem] = useState(props.network);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClose = (item: any) => {
    if (item === 'Kalp Testnet') {
      props.setNetwork('Kalp Testnet');
    } else {
      props.setNetwork(item);
    }
    setSelectedItem(item);
    setAnchorEl(null);
  };
  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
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

  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      {contextHolder}
      <div className="flex items-center w-full mb-4">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="text-slate-800 text-lg clearsans-bold leading-tight flex justify-center w-3/4">Profile</p>
      </div>

      <div className="flex flex-col w-full relative">
        <Box className="flex justify-center absolute z-10">
          <Avatar
            alt="Remy Sharp"
            src={profileImage}
            sx={{ width: '40%', height: 'auto' }}
            className="cursor-pointer hover:outline hover:outline-2 hover:outline-gray-500 w-2/5 h-auto"
          />
        </Box>
        <Card variant="outlined" style={{ borderRadius: '0.5rem' }} sx={{ position: 'relative', top: '30%' }}>
          {/* <div className="flex justify-center mt-10 cursor-pointer" onClick={handleClick}>
            <div className="px-3 py-3 bg-[#ef5f14]/5 rounded-lg justify-start items-center gap-1.5 inline-flex">
              <div className="w-2.5 h-2.5 bg-[#f44336] rounded-full"></div>
              <div className="text-black text-xs font-normal font-['Clear Sans'] capitalize leading-4">Test Net</div>
        <KeyboardArrowDown />

            </div>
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
          </div> */}
          <div className="flex items-center w-full justify-center mt-10 space-x-2 rounded-lg">
            <Button
              onClick={handleClick}
              endIcon={<KeyboardArrowDown />}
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
          {/* Send Button */}
          <Box className="flex items-center cursor-pointer Clearsans gap-[8.88px] justify-center p-6 w-full">
            <div className="w-36 h-36">
              {/* QRCode component replacing the image */}
              <QRCode
                size={200} // Same size as the placeholder image
                style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                value={qrValue} // Pass your desired value here
                viewBox={`0 0 200 200`}
              />
            </div>
          </Box>
          <div className="flex justify-center w-full my-2.5 mb-4">
            <div className="w-11/12 h-11 flex justify-between py-3.5 px-6 bg-[#e6e9ef] rounded-[30px] items-center">
              <div className="text-slate-800 text-xs font-medium">{trimValue(props.enrollmentId)}</div>
              <div
                onClick={handleCopy}
                className="cursor-pointer hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:bg-gray-100 active:bg-gray-700 active:shadow-[0_4px_12px_rgba(0,0,0,0.9)] transition-all duration-300 rounded">
                <OrangeCopyIcon />
              </div>
            </div>
          </div>
        </Card>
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
    networks: state.passwordReducer.networks,
  };
};
const mapDispatchToProps = {
  setNetwork,
};

export default connect(mapStateToProps, mapDispatchToProps)(UserProfile);
