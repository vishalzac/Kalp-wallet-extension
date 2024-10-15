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
  TextField,
} from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { Add, Delete, DeleteOutlineOutlined, Edit, EditOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { deleteAddress, resetAppState } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
import { FilterIcon, SearchIcon, VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
const drawerBleeding = 56;

interface AddressBook {
  enrollmentId: string;
  nickName: string;
  icon: string;
}

interface AddressBookProps {
  window?: () => Window;
  password: string;
  addressBook: AddressBook[];
  deleteAddress: (index: number) => void;
}

const AddressBook: React.FC<AddressBookProps> = props => {
  console.log(props);
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();
  const [addressBook, setAddressBook] = useState([...props.addressBook]);
  const [searchQuery, setSearchQuery] = useState('');
  const addresses = addressBook.filter(address => address.nickName.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleBackClick = () => {
    navigate('/ProfileSidebar'); // Navigate back to the previous page
  };
  const handleAddAddress = () => {
    navigate('/add-address'); // Navigate back to the previous page
  };
  const handleEdit = (enrollmentId: string, nickName: string, currentAvatar: string, index: number) => {
    navigate('/edit-address', { state: { enrollmentId, nickName, currentAvatar, index } });
  };

  const handleDelete = (index: number) => {
    props.deleteAddress(index);
    const updatedAddressBook = addressBook.filter((_, i) => i !== index);
    setAddressBook(updatedAddressBook);
    navigate('/address-book');
  };
  const [skeletonLoading, setskeletonLoading] = useState(true);

  const avatars = [
    'https://s3-alpha-sig.figma.com/img/b877/d600/7d66510404de5d7b89ded598fd4bd864?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=TETrYD-YeczJ6zHUCzn-Fcdde5~n01VuQQ~6mLW~IYqPFA1OEsXeKSY-gHfO67f8of9RatnUuc59V44~hqRMUuMBzIieBie4KTJZ0oU8zdiPOOQEjsmrQPyBw7hgL9Nn4KfbIO5GTN0L3ULDK5ZK3~z4XNNmiRchDNVTmvTDyWZ~vDtlzE0XBvJwyLiVB08yvnH5wMJaWRHDlCXQTXgO61jYUp5Mj6P-QhmGndLimKfwXG3bPQDbL9486MtzjOWE9ROvcVmw4s-vkmcjNs0ZYqnBNUankvfgt~AIA3-bddmjuM1~BB8Qq7lQysHhvZ~A71-2x7XvTOjgRrXAO0STbA__',
  ];
  const [currentAvatar, setCurrentAvatar] = useState('');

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
  const trimValue = (value: string, startLength = 6, endLength = 8) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };
  useEffect(() => {
    generateRandomAvatar();
  }, []);
  const handleSearchChange = (e: any) => {
    const query = e.target.value;
    setSearchQuery(query);
    console.log(' hebh', e.target.value);
  };

  const [showSearch, setShowSearch] = useState(false);

  // Function to toggle the visibility of the div
  const handleSearchClick = () => {
    setShowSearch(prevShowSearch => !prevShowSearch); // Toggle the state
  };

  useEffect(() => {
    // Simulate skeletonloading state
    setTimeout(() => setskeletonLoading(false), 2000);
  }, []);
  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '24px 15px', width: '22.5rem', height: '37rem' }}>
      {/* Back Arrow and Title */}
      <div className="flex items-center w-full mb-4">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Address Book</p>
      </div>
      <Box className="flex items-center mt-4 mb-4 justify-between w-full">
        <button
          onClick={handleAddAddress}
          type="submit"
          style={{
            background: '#e7e7e7',
          }}
          className="h-10 mr-4 py-2 gap-1 inline-flex items-center w-full justify-center rounded-full px-3 leading-6 text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 text-center text-base font-normal font-['Clear Sans'] leading-normal">
          <Add style={{ marginRight: '4px' }} /> {/* Reduce space between icon and text */}
          Add Recipient
        </button>
        <div className="flex">
          <IconButton
            onClick={handleSearchClick}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              // marginRight: '0.75rem',
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <SearchIcon />
          </IconButton>

          {/* <IconButton
            // onClick={toggleDrawer(true)}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <FilterIcon />
          </IconButton> */}
        </div>
      </Box>
      {showSearch && (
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
      )}
      <Box className="py-2 w-full mt-2">
        {addresses.length > 0 ? (
          addresses.map((contact, index) => (
            <Box
              key={contact.enrollmentId}
              className="flex px-2 py-4 border-b border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
              {skeletonLoading ? (
                <Skeleton variant="circular" width={40} height={40} />
              ) : (
                <img
                  src={currentAvatar}
                  alt={contact.enrollmentId}
                  className="w-10 h-10 rounded-full backdrop-blur-[13px]"
                />
              )}

              <div className="flex flex-col flex-1">
                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-slate-800 text-[0.95rem] font-medium leading-tight">{contact.nickName}</p>
                </Box>

                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-[#767e93] text-[0.825rem] font-normal font-['Clear Sans'] leading-normal">
                    {trimValue(contact.enrollmentId)}
                  </p>
                </Box>
              </div>

              {/* Adding the Edit and Delete icons here */}
              <Box className="flex items-center space-x-2">
                <IconButton
                  sx={{ width: '2rem', height: '2rem' }}
                  onClick={() => handleEdit(contact.enrollmentId, contact.nickName, currentAvatar, index)}>
                  <EditOutlined sx={{ color: '#767E93' }} />
                </IconButton>
                <IconButton sx={{ width: '2rem', height: '2rem' }} onClick={() => handleDelete(index)}>
                  <DeleteOutlineOutlined sx={{ color: '#767E93' }} />
                </IconButton>
              </Box>
            </Box>
          ))
        ) : (
          <p className="text-gray-500 w-full flex justify-center text-base">No Addresses found</p>
        )}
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
  deleteAddress,
};
export default connect(mapStateToProps, mapDispatchToProps)(AddressBook);
