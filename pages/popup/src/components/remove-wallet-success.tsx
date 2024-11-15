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
import { connect, useDispatch } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { DefaultTokenIcon, LogoutIcon, ProfileIcon, SearchIcon } from './assets/transactions-list';
import { ConfirmedContract } from './assets/brackground-assets';
import { resetAppState } from '@src/Action/passwordAction';

interface Props {
  setIsLoggedIn: (status: boolean) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const RemoveWalletSuccess: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(resetAppState());
      localStorage.clear();
      chrome.runtime.sendMessage({ type: 'CLEAR_STORAGE' }, response => {
        if (response.success) {
          // console.log('Background storage cleared.');
          chrome.runtime.reload();
        } else {
          console.error('Failed to clear background storage.');
        }
      });
      // Redirect to /home
    }, 7000);

    // Cleanup the timer when the component is unmounted
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="flex flex-col items-center justify-center p-6 w-full bg-white"
      style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      {/* User Info */}

      <svg width="121" height="120" viewBox="0 0 121 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle opacity="0.4" cx="60.5" cy="60" r="60" fill="#E0FFEA" />
        <circle opacity="0.6" cx="60.5005" cy="59.6587" r="47.0455" fill="#C7F0C9" />
        <circle cx="60.8427" cy="60.0009" r="37.1591" fill="url(#paint0_linear_6408_27333)" />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M75.1211 48.0633C75.9029 48.6295 76.0735 49.7167 75.5022 50.4915L59.4754 70.5235C58.4982 71.8488 56.543 71.9597 55.4196 70.7536L45.6232 60.2351C44.9664 59.5299 45.0108 58.4306 45.7223 57.7796C46.4338 57.1287 47.543 57.1727 48.1997 57.8779L57.2732 67.62L72.6711 48.441C73.2424 47.6662 74.3393 47.4971 75.1211 48.0633Z"
          fill="white"
        />
        <defs>
          <linearGradient
            id="paint0_linear_6408_27333"
            x1="23.6836"
            y1="97.16"
            x2="79.0215"
            y2="10.6944"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#1BA14A" />
            <stop offset="0.64" stop-color="#53B650" />
            <stop offset="1" stop-color="#A6D55A" />
          </linearGradient>
        </defs>
      </svg>

      <div className="w-[206px] text-center text-[#0cab7c] text-lg font-medium leading-normal">
        Wallet successfully removed. Please reopen the extension to continue.
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(RemoveWalletSuccess);
