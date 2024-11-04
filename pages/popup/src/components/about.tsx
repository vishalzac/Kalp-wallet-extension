import React, { useEffect, useState } from 'react';
import {
  IconButton,
  Box,
  Card,
  Avatar,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Menu,
  Button,
  ListItem,
} from '@mui/material';
import profileImage from './../assets/profile.png';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { resetAppState, setNetwork } from '@src/Action/passwordAction';
import { OrangeCopyIcon } from './assets/transactions-list';
import QRCode from 'react-qr-code';
import { KeyboardArrowDown } from '@mui/icons-material';
import { message } from 'antd';
import wallet from './../assets/Wallet.png';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const About: React.FC = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();
  const [messageApi, contextHolder] = message.useMessage();
  const handleClick = () => {
    window.open('https://www.kalp.digital/KalpWalletPrivacy', '_blank');
  };

  const handleClickTermsAndConditions = () => {
    window.open('https://www.kalp.digital/KalpWalletTerms', '_blank');
  };

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      <div className="flex items-center w-full">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Settings</p>
      </div>
      {/* <div className="w-full items-center justify-center h-1/4 flex">
        <img className="w-24 h-24 backdrop-blur-[13px]" src={wallet} alt="GINI Logo" />
      </div> */}
      <p className="clearsans text-base">About</p>

      <ListItem
        onClick={handleClick}
        style={{
          cursor: 'pointer',
          transition: '#d2d1d1 0.3s ease',
          borderRadius: '8px', // Add rounded corners
          width: '100%',
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
        <ListItemText
          primary={
            <span>
              <a target="_blank" href="https://www.kalp.digital/KalpWalletPrivacy">
                Privacy Policy
              </a>
            </span>
          }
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
      <ListItem
        onClick={handleClickTermsAndConditions}
        style={{
          cursor: 'pointer',
          transition: '#d2d1d1 0.3s ease',
          borderRadius: '8px', // Add rounded corners
          width: '100%',
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
        <ListItemText
          primary={
            <span>
              <a target="_blank" href="https://www.kalp.digital/KalpWalletTerms">
                Terms & Conditions
              </a>
            </span>
          }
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
    networks: state.passwordReducer.networks,
  };
};
const mapDispatchToProps = {
  setNetwork,
};

export default connect(mapStateToProps, mapDispatchToProps)(About);
