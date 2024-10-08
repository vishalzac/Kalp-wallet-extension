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
import DashNavBar from './dash-nav';
import profileImage from './../../assets/profile.png';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

interface Props {
  setIsLoggedIn: (status: boolean) => void;
}

const Profile: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const gotoSettings = () => {
    navigate('/Settings');
  };

  const logout = () => {
    props.setIsLoggedIn(false);
    chrome.runtime.sendMessage({
      msg: 'LOGOUT_WEB',
    });
    navigate('/dash/login');
  };
  const handleBackClick = () => {
    navigate('/dash/home'); // Navigate back to the previous page
  };
  return (
    <>
      <DashNavBar />
      <div
        className="flex flex-col items-center p-6 w-full bg-white justify-center"
        style={{ padding: '24px 20px', height: '37rem' }}>
        {/* User Info */}
        <div className="flex items-center w-full mb-4">
          <IconButton onClick={handleBackClick}>
            <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
          </IconButton>
          <p className="clearsans text-base font-bold flex justify-center">Back</p>
        </div>
        <div className="flex w-full">
          <Avatar
            src={profileImage} // Replace with actual image path or use a placeholder image
            alt="Profile Picture"
            style={{ marginBottom: '1rem', width: '5rem', height: '5rem' }}
          />
          <div className="py-6 px-3">
            <p className="text-xl font-semibold">
              Hello,{' '}
              <span role="img" aria-label="wave">
                👋
              </span>
            </p>
          </div>
        </div>

        {/* Divider */}
        <Divider variant="middle" className="w-full my-4" />

        {/* Menu */}
        <List component="nav" className="w-full">
          <ListItem
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemIcon>
              <AccountCircleOutlined style={{ color: 'black' }} />
            </ListItemIcon>
            <ListItemText
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                },
              }}
              primary="Profile"
            />
          </ListItem>

          <ListItem
            onClick={gotoSettings}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemIcon>
              <SettingsOutlined style={{ color: 'black' }} />
            </ListItemIcon>
            <ListItemText
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                },
              }}
              primary="Settings"
            />
          </ListItem>

          <ListItem
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemIcon>
              <HelpOutlineOutlined style={{ color: 'black' }} />
            </ListItemIcon>
            <ListItemText
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                },
              }}
              primary="Help & Support"
            />
          </ListItem>
        </List>

        {/* Another Divider */}
        <Divider variant="middle" className="w-full my-4" />
        <List component="nav" className="w-full">
          <ListItem
            onClick={logout}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemIcon>
              <LogoutOutlined style={{ color: 'black' }} />
            </ListItemIcon>
            <ListItemText
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                },
              }}
              primary="Log out"
            />
          </ListItem>
        </List>
      </div>
    </>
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

export default connect(mapStateToProps, mapDispatchToProps)(Profile);
