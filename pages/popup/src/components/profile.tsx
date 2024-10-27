import React from 'react';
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
import { AddressBook, LogoutIcon, ProfileIcon } from './assets/transactions-list';

interface Props {
  setIsLoggedIn: (status: boolean) => void;
}

const ProfileSidebar: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const gotoSettings = () => {
    navigate('/Settings');
  };

  const gotoAddressBook = () => {
    navigate('/address-book');
  };

  const gotoUserProfile = () => {
    navigate('/user-profile');
  };

  const logout = () => {
    localStorage.setItem('isLoggedIn', 'false');
    props.setIsLoggedIn(false);
    chrome.runtime.sendMessage({
      msg: 'LOGOUT_WEB',
    });
    navigate('/login');
  };
  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };
  const handleClick = () => {
    window.open('https://care.kalpwallet.com/', '_blank');
  };

  return (
    <div
      className="flex flex-col items-center p-6 w-full bg-white"
      style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      {/* User Info */}
      <div className="flex items-center w-full cursor-pointer">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="Clearsans text-base font-bold flex justify-center">Back</p>
      </div>

      {/* Menu */}
      <List component="nav" className="w-full">
        <ListItem
          onClick={gotoUserProfile}
          style={{
            marginTop: '1rem',
            marginBottom: '1rem',
            padding: '1rem',
            cursor: 'pointer',
            transition: '#d2d1d1 0.3s ease',
            borderRadius: '8px', // Add rounded corners
            width: '100%',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
          <ListItemIcon style={{ display: 'flex', justifyContent: 'center' }}>
            <ProfileIcon />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              style: {
                fontFamily: 'Clearsans',
              },
            }}
            primary="Profile"
          />
        </ListItem>
        <ListItem
          onClick={gotoSettings}
          style={{
            marginTop: '1rem',
            marginBottom: '1rem',
            padding: '1rem',
            cursor: 'pointer',
            transition: '#d2d1d1 0.3s ease',
            borderRadius: '8px', // Add rounded corners
            width: '100%',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
          <ListItemIcon style={{ display: 'flex', justifyContent: 'center' }}>
            <SettingsOutlined style={{ color: 'black' }} />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              style: {
                fontFamily: 'Clearsans',
              },
            }}
            primary="Settings"
          />
        </ListItem>
        <ListItem
          onClick={gotoAddressBook}
          style={{
            marginTop: '1rem',
            marginBottom: '1rem',
            padding: '1rem',
            cursor: 'pointer',
            transition: '#d2d1d1 0.3s ease',
            borderRadius: '8px', // Add rounded corners
            width: '100%',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
          <ListItemIcon style={{ display: 'flex', justifyContent: 'center' }}>
            <AddressBook />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              style: {
                fontFamily: 'Clearsans',
              },
            }}
            primary="Address Book"
          />
        </ListItem>
        <ListItem
          onClick={handleClick}
          style={{
            marginTop: '1rem',
            marginBottom: '1rem',
            padding: '1rem',
            cursor: 'pointer',
            transition: '#d2d1d1 0.3s ease',
            borderRadius: '8px', // Add rounded corners
            width: '100%',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
          <ListItemIcon style={{ display: 'flex', justifyContent: 'center' }}>
            <HelpOutlineOutlined style={{ color: 'black' }} />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              style: {
                fontFamily: 'Clearsans',
              },
            }}
            primary={
              <span>
                <a target="_blank" href="https://care.kalpwallet.com/">
                  Help & Support
                </a>
              </span>
            }
          />
        </ListItem>
        <ListItem
          onClick={logout}
          style={{
            marginTop: '1rem',
            marginBottom: '1rem',
            padding: '1rem',
            cursor: 'pointer',
            transition: '#d2d1d1 0.3s ease',
            borderRadius: '8px', // Add rounded corners
            width: '100%',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
          <ListItemIcon style={{ display: 'flex', justifyContent: 'center' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primaryTypographyProps={{
              style: {
                fontFamily: 'Clearsans',
              },
            }}
            primary="Log out"
          />
        </ListItem>
      </List>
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

export default connect(mapStateToProps, mapDispatchToProps)(ProfileSidebar);
