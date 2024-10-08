import React, { useState } from 'react';
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SwipeableDrawer,
  Box,
  OutlinedInput,
  InputAdornment,
} from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { DeleteOutlineOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { resetAppState } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
import { VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
const drawerBleeding = 56;

interface AddressBookProps {
  window?: () => Window;
  password: string;
}

const AddressBook: React.FC<AddressBookProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();

  const handleBackClick = () => {
    navigate('/ProfileSidebar'); // Navigate back to the previous page
  };

  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '24px 15px', width: '22.5rem', height: '37rem' }}>
      {/* Back Arrow and Title */}
      <div className="flex items-center w-full mb-4">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Address Book</p>
      </div>
      {/* Security & Privacy Section */}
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
    connectedDapps: state.passwordReducer.connectedDapps, // connectedDapps added to props
  };
};

export default connect(mapStateToProps, null)(AddressBook);
