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

interface AddressBook {
  enrollmentId: string;
  nickName: string;
}

interface EditAddressProps {
  window?: () => Window;
  password: string;
  addressBook: AddressBook[];
  editAddress: (enrollmentId: string, nickName: string, index: number) => void;
}

const EditAddress: React.FC<EditAddressProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();
  const [addressBook, setAddressBook] = useState([...props.addressBook]);

  const handleBackClick = () => {
    navigate('/address-book'); // Navigate back to the previous page
  };
  const [skeletonLoading, setskeletonLoading] = useState(true);

  const [error, setError] = useState('');
  const [currentAvatar, setCurrentAvatar] = useState('');

  const submit = () => {
    // console.log('Address', address, nickName);
    const hexRegex = /^(0x)?[0-9A-Fa-f]+$/;
    if (!hexRegex.test(address)) {
      console.error('Wallet  is invalid.');
      return;
    }

    if (address.length !== 40) {
      setError('Wallet  must be exactly 40 characters long.');
      return;
    }

    const enrollmentExists = addressBook.some((entry, idx) => entry.enrollmentId === address && idx !== index);
    if (enrollmentExists) {
      setError('Wallet  already exists. Please use a unique Wallet .');
      return;
    }
    props.editAddress(address, nickName, index);
    navigate('/address-book');
  };
  // Random avatar generator ensuring no consecutive repeats

  useEffect(() => {
    // Simulate skeletonloading state
    setTimeout(() => setskeletonLoading(false), 2000);
  }, []);
  const [address, setAddress] = useState('');
  const [nickName, setNickName] = useState('');
  const [index, setIndex] = useState(-1);
  const location = useLocation();

  useEffect(() => {
    const data = location.state;
    // console.log('data', data);
    setAddress(data.enrollmentId);
    setNickName(data.nickName);
    setCurrentAvatar(data.currentAvatar);
    setIndex(data.index);
  }, [location.state]);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleBlur = () => {
    setAnchorEl(null);
  };

  const handleAddressChange = (event: any) => {
    const address = event.target.value;
    setAddress(address);
  };

  const handleNickNameChange = (event: any) => {
    const nickName = event.target.value;
    setNickName(nickName);
  };
  const trimValue = (value: string, startLength = 6, endLength = 8) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };

  return (
    <div
      className="flex flex-col items-start p-4"
      style={{ padding: '24px 15px', width: '22.5rem', height: '37rem', display: 'flex', flexDirection: 'column' }}>
      {/* Back Arrow and Title */}
      <div className="flex items-center w-full mb-4">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Edit Member</p>
      </div>

      <div className="flex w-full items-center my-4 flex-col">
        {skeletonLoading ? (
          <Skeleton variant="circular" width={'7rem'} height={'7rem'} />
        ) : (
          <Avatar
            alt={address}
            src={currentAvatar}
            sx={{ width: '7rem', height: 'auto' }}
            className="cursor-pointer hover:outline hover:outline-2 hover:outline-gray-500 w-2/5 h-auto"
          />
        )}
        <p className="text-lg font-bold my-1">{nickName!.length > 15 ? trimValue(nickName!) : nickName}</p>
      </div>
      <p className="text-sm font-bold my-1">Enter Wallet </p>
      <FormControl sx={{ my: 1, width: '100%' }} variant="outlined">
        <OutlinedInput
          label=""
          fullWidth
          value={address}
          onBlur={handleBlur}
          onChange={handleAddressChange}
          id="outlined-adornment-password"
          type="text"
          sx={{
            fontSize: '14px',
            fontFamily: 'ClearSans',
            borderRadius: '8px',
            '& .MuiFormControl-root': {
              margin: '10px 0',
            },
            '&.MuiOutlinedInput-root': {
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
          }}
        />
      </FormControl>

      <FormControl sx={{ my: 3, width: '100%' }} variant="outlined">
        <InputLabel
          htmlFor="outlined-adornment-password"
          sx={{
            fontSize: '14px',
            fontWeight: 'bold',
            fontFamily: 'ClearSans',
            color: '#AFB4C0',
            '&.Mui-focused': {
              color: '#AFB4C0',
              fontWeight: 'normal', // Prevent the blue color on focus
            },
          }}>
          NickName
        </InputLabel>
        <OutlinedInput
          label="NickName"
          fullWidth
          value={nickName}
          onBlur={handleBlur}
          onChange={handleNickNameChange}
          id="outlined-adornment-password"
          sx={{
            fontSize: '14px',
            fontFamily: 'ClearSans',
            borderRadius: '8px',
            '& .MuiFormControl-root': {
              margin: '10px 0',
            },
            '&.MuiOutlinedInput-root': {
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
          }}
        />
      </FormControl>
      {error && (
        <p className="flex justify-center font-bold w-full text-sm text-center" style={{ color: 'red' }}>
          {error}
        </p>
      )}
      <Box sx={{ marginTop: 'auto', width: '100%' }}>
        <div className="flex mt-4 w-full">
          <button
            type="submit"
            onClick={submit}
            disabled={!address || !nickName}
            style={{
              background:
                address && nickName
                  ? 'linear-gradient(to right, #EF5F14, #E88947)'
                  : 'linear-gradient(to right, #ccc, #ddd)',
            }}
            className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            Save Member
          </button>
        </div>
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

export default connect(mapStateToProps, mapDispatchToProps)(EditAddress);
