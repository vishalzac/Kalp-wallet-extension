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

interface Props {
  setIsLoggedIn: (status: boolean) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const SearchToken: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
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
          <div className="flex justify-center items-center w-full">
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
          </div>
          {/* <p className="clearsans text-base font-bold flex justify-center w-3/4">Import Token</p> */}
        </div>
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

export default connect(mapStateToProps, mapDispatchToProps)(SearchToken);
