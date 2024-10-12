import React, { useEffect, useState } from 'react';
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
  Button,
  Skeleton,
  Avatar,
} from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { Add, DeleteOutlineOutlined } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { addAddress, editAddress, resetAppState } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
import { FilterIcon, SearchIcon, VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
const drawerBleeding = 56;

const ShowNotification: React.FC = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const handleBackClick = () => {
    navigate('/notifications'); // Navigate back to the previous page
  };

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const location = useLocation();

  useEffect(() => {
    const data = location.state;
    console.log('data', data);
    setTitle(data.title);
    setDescription(data.description);
  }, [location.state]);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleBlur = () => {
    setAnchorEl(null);
  };

  return (
    <div className="p-4" style={{ width: '22.5rem', height: '37rem' }}>
      {/* Back Arrow and Title */}
      <Box className="flex items-center mb-4 justify-between">
        <div className="flex items-center">
          <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '0.5rem' }}>
            <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
          </Button>
          <p className="clearsans text-lg font-bold flex justify-center w-3/4" style={{ color: '#1A202C' }}>
            Notifications
          </p>
        </div>
      </Box>

      <Box className="flex py-4 border-b border-gray-200 cursor-pointer Clearsans items-center">
        <Box className="flex-1">
          <p
            className="font-normal text-[0.85rem] text-gray-500"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 10,
              WebkitBoxOrient: 'vertical',
              wordBreak: 'break-word', // Break long words
            }}>
            {title}
          </p>
          <p
            className="font-normal text-sm mt-2 text-justify"
            style={{
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              wordBreak: 'break-word', // Ensure long words break
            }}>
            {description}
          </p>
        </Box>
      </Box>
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
    addressBook: state.passwordReducer.addressBook,
  };
};

const mapDispatchToProps = {
  editAddress,
};

export default connect(mapStateToProps, mapDispatchToProps)(ShowNotification);
