import React from 'react';
import { Avatar, Typography, Button, List, ListItem, ListItemIcon, ListItemText, Divider, Box } from '@mui/material';
import profileImage from './../assets/profile.png';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import logoImage from './../../assets/Logo-MaiLabs2.png';

interface Props {
  setIsLoggedIn: (status: boolean) => void;
}

const NavBar: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  return (
    <div>
      <nav className="bg-white drop-shadow-xl">
        <div className="">
          <div className="flex h-16 items-center justify-between px-8">
            <Box className="flex items-center">
              <img src={logoImage} alt="Logo" style={{ width: '7%' }} />
              <p className="ml-4 text-4xl font-normal text-orange-500" style={{ letterSpacing: '-1px' }}>
                KALP Wallet
              </p>
            </Box>
            <div className="flex items-center">
              <button type="button" className="">
                <HelpOutlineIcon className="text-orange-500" />
              </button>
              <a
                href="https://care.kalpwallet.com/"
                target="_blank"
                style={{ color: '#EF5F14' }}
                className="text-orange-500 text-sm ml-2 font-semibold">
                Help
              </a>
            </div>
          </div>
        </div>
      </nav>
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

export default connect(mapStateToProps, mapDispatchToProps)(NavBar);
