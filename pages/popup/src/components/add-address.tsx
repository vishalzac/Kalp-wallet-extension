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
} from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { Add, DeleteOutlineOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { addAddress, resetAppState } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
const drawerBleeding = 56;

interface AddressBook {
  enrollmentId: string;
  nickName: string;
  icon: string;
}

interface Network {
  networkName: string;
  rpcURL: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  defaultTokenAddress: string;
}

interface AddAddressProps {
  window?: () => Window;
  password: string;
  addressBook: AddressBook[];
  networks: Network[];
  addAddress: (enrollmentId: string, nickName: string, icon: string) => void;
}

const AddAddress: React.FC<AddAddressProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();
  const [addressBook, setAddressBook] = useState([...props.addressBook]);

  const handleBackClick = () => {
    navigate('/address-book'); // Navigate back to the previous page
  };
  const [skeletonLoading, setskeletonLoading] = useState(true);

  const avatars = [
    'https://s3-alpha-sig.figma.com/img/b877/d600/7d66510404de5d7b89ded598fd4bd864?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=TETrYD-YeczJ6zHUCzn-Fcdde5~n01VuQQ~6mLW~IYqPFA1OEsXeKSY-gHfO67f8of9RatnUuc59V44~hqRMUuMBzIieBie4KTJZ0oU8zdiPOOQEjsmrQPyBw7hgL9Nn4KfbIO5GTN0L3ULDK5ZK3~z4XNNmiRchDNVTmvTDyWZ~vDtlzE0XBvJwyLiVB08yvnH5wMJaWRHDlCXQTXgO61jYUp5Mj6P-QhmGndLimKfwXG3bPQDbL9486MtzjOWE9ROvcVmw4s-vkmcjNs0ZYqnBNUankvfgt~AIA3-bddmjuM1~BB8Qq7lQysHhvZ~A71-2x7XvTOjgRrXAO0STbA__',
  ];
  const [currentAvatar, setCurrentAvatar] = useState('');
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const checkUserRegistration = async (nglURL: string, enrollmentId: string, nglChannelName: string) => {
    // setLoading(true);
    setError('');

    try {
      const res = await fetch(`${nglURL}/pki/isuserregistered`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          enrollmentid: enrollmentId,
          channel: nglChannelName,
        }),
      });

      if (!res.ok) {
        throw new Error('User is not registered');
      }

      const data = await res.json();
      return data.isregistered;
    } catch (err: any) {
      setError(err.message);
      // setLoading(false);
    }
  };
  const submit = async () => {
    const enrollmentExists = addressBook.some(entry => entry.enrollmentId === address);
    const hexRegex = /^(0x)?[0-9A-Fa-f]+$/;
    if (!hexRegex.test(address)) {
      console.error('Public ID is invalid.');
      return;
    }

    // for (const network of props.networks) {
    //   const isUserRegistered = await checkUserRegistration(network.nglURL, address, network.nglChannelName);

    //   if (!isUserRegistered) {
    //     setError('Invalid Public Address');
    //     return; // Exit the function if user registration check fails
    //   }
    // }

    // Log the filtered addresses

    // Check if Public ID is exactly 40 characters
    if (address.length !== 40) {
      setError('Wallet address must be exactly 40 characters long.');
      return;
    }

    // Throw an error if the enrollmentId already exists
    if (enrollmentExists) {
      setError('Wallet address already exists. Please use a unique Wallet address.');
      return;
    }

    // console.log('Address', address, nickName);
    props.addAddress(address, nickName, currentAvatar);
    navigate('/address-book');
  };
  // Random avatar generator ensuring no consecutive repeats
  const generateRandomAvatar = () => {
    let randomIndex;
    let newAvatar;

    // Ensure the new avatar is not the same as the current one
    do {
      randomIndex = Math.floor(Math.random() * avatars.length);
      newAvatar = avatars[randomIndex];
    } while (newAvatar === currentAvatar);

    setCurrentAvatar(newAvatar);
  };

  useEffect(() => {
    generateRandomAvatar();
  }, []);

  useEffect(() => {
    // Simulate skeletonloading state
    setTimeout(() => setskeletonLoading(false), 2000);
  }, []);
  const [address, setAddress] = useState('');
  const [nickName, setNickName] = useState('');

  const [anchorEl, setAnchorEl] = useState(null);

  const handleBlur = () => {
    setAnchorEl(null);
  };

  const handleAddressChange = (event: any) => {
    const address = event.target.value;
    setAddress(address);
    setError('');
  };

  const handleNickNameChange = (event: any) => {
    const nickName = event.target.value;
    setNickName(nickName);
    setError('');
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
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Address Book</p>
      </div>

      <p className="text-sm font-bold my-1">Enter Wallet Address</p>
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
            Add Member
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
    isSignedUp: state.passwordReducer.isSignedUp,
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    addressBook: state.passwordReducer.addressBook,
    networks: state.passwordReducer.networks,
  };
};

const mapDispatchToProps = {
  addAddress,
};

export default connect(mapStateToProps, mapDispatchToProps)(AddAddress);
