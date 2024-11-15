import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Avatar,
  OutlinedInput,
  InputLabel,
  FormControl,
  InputAdornment,
  IconButton,
  SwipeableDrawer,
  Skeleton,
  CircularProgress,
} from '@mui/material';
import profileImage from './../assets/profile.png';
import boyImage from './../assets/boy.png';
import girlImage from './../assets/girl.png';
import { connect } from 'react-redux';
import { EditOutlined, PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { AddressBook, SearchIcon } from './assets/transactions-list';
import { Global } from '@emotion/react';
const drawerBleeding = 0;

interface Token {
  enrollmentId: string;
  networkName: string;
  tokenName: string;
  numOfTokens: number;
  currencyName: string;
  balance: number;
  logo: string;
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

interface Recent {
  address: string;
  nickName?: string;
}
interface AddressBook {
  enrollmentId: string;
  nickName: string;
  icon: string;
}
interface SendTokenProps {
  enrollmentId: string;
  recents: Recent[];
  networks: Network[];
  addressBook: AddressBook[];
}

const SendToken: React.FC<SendTokenProps> = props => {
  const [recipientAddress, setRecipientAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [currentBalance, setCurrentBalance] = useState('');
  const [error, setError] = useState(false);
  const [recipientAddresserror, setRecipientAddresserror] = useState('');
  const [isRecipientSameAsEnrollment, setIsRecipientSameAsEnrollment] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedToken, setSelectedToken] = useState<Token>({
    enrollmentId: '',
    networkName: '',
    tokenName: '',
    numOfTokens: 0,
    currencyName: '',
    balance: 0,
    logo: '',
  });
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    // props.networks.forEach(async (network: any) => {
    //   if (selectedToken.networkName === network.networkName) {
    //     const isUserRegistered = await checkUserRegistration(network.nglURL, recipientAddress, network.nglChannelName);

    //     if (!isUserRegistered) {
    //       setError(true);
    //       setRecipientAddresserror('Invalid Public Address');
    //       return;
    //     } else {
    setOpen(newOpen);
    //     }
    //   }
    // });
  };
  const [loading, setLoading] = useState<boolean>(false);

  const [openAddressBook, setOpenAddressBook] = React.useState(false);
  const [addressBook, setAddressBook] = useState([...props.addressBook]);
  const [skeletonLoading, setskeletonLoading] = useState(true);
  useEffect(() => {
    // Simulate skeletonloading state
    setTimeout(() => setskeletonLoading(false), 2000);
  }, []);
  const toggleAddressDrawer = (newOpen: boolean) => () => {
    setOpenAddressBook(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;
  useEffect(() => {
    if (location.state && location.state.selectedToken) {
      const { selectedToken } = location.state;
      setSelectedToken(selectedToken); // Set selected token details
    }
  }, [location.state]);

  const gotoSendTokenAmount = () => {
    navigate('/send-token-amount', { state: { selectedToken, recipientAddress } });
  };
  // useEffect(() => {
  //   const data = location.state;
  //   setCurrentBalance(data.currentBalance);
  // }, [location.state]);

  const handleBackClick = () => {
    navigate('/home');
  };

  const handleAddressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    // console.log('value rece', value);
    setRecipientAddress(value);
    setError(false);

    // Check if recipient address matches enrollmentId
    const hexRegex = /^(0x)?[0-9A-Fa-f]+$/;
    if (!hexRegex.test(value)) {
      setRecipientAddresserror('Address is invalid.');
      setIsRecipientSameAsEnrollment(true);
    } else if (value.length !== 40) {
      setRecipientAddresserror('Address must be exactly 40 characters long');
      setIsRecipientSameAsEnrollment(true);
    } else if (value === props.enrollmentId) {
      setRecipientAddresserror('Recipient address cannot be the same as the enrollment ID.');
      setIsRecipientSameAsEnrollment(true);
    } else {
      setRecipientAddresserror('');
      setIsRecipientSameAsEnrollment(false);
    }
  };
  const trimValue = (value: string, startLength = 6, endLength = 8) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };
  const [recents, setRecents] = useState(props.recents);

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    // Allow only numeric values
    if (!/^\d*\.?\d*$/.test(value)) {
      return;
    }

    setAmount(value);

    // Check if amount exceeds current balance
    if (parseFloat(value) > parseFloat(currentBalance)) {
      setError(true);
    } else {
      setError(false);
    }
  };

  const handleMaxClick = () => {
    setAmount(currentBalance);
    setError(false);
  };

  const getRandomAvatar = () => {
    const avatars = [boyImage, girlImage];
    const randomIndex = Math.floor(Math.random() * avatars.length);
    return avatars[randomIndex];
  };

  const currentAvatar = getRandomAvatar();

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: any) => {
    const query = e.target.value;
    setSearchQuery(query);
    // console.log(' hebh', e.target.value);
  };
  const checkUserRegistration = async (nglURL: string, enrollmentId: string, nglChannelName: string) => {
    setLoading(true);
    setError(false);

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
      setLoading(false);

      return data.isregistered;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const filteredAddresses = addressBook.filter(contact =>
    contact.nickName.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  // Random avatar generator ensuring no consecutive repeats

  const filteredContacts = addressBook.filter(contact =>
    contact.nickName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const gotoConfirmationScreen = () => {
    if (!error && !isRecipientSameAsEnrollment) {
      navigate('/confirm-send-token', {
        state: {
          amount,
          recipientAddress,
        },
      });
    }
  };

  return (
    <>
      <Box className="relative" sx={{ padding: '1.5rem', margin: 'auto', width: '22.5rem', height: '37rem' }}>
        <Box className="flex items-center mb-4">
          <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
            <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
          </Button>
          <p className="text-base flex w-3/4 justify-center font-bold" style={{ color: '#1A202C' }}>
            Send
          </p>
        </Box>

        <p className="text-sm font-bold mb-1">From</p>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #E0E0E0',
            borderRadius: '0.5rem',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <Avatar src={profileImage} alt="" sx={{ width: 55, height: 55, marginRight: '0.75rem' }} />
          <Box
            component="p"
            sx={{
              fontSize: '0.825rem',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flexGrow: 1,
            }}>
            {props.enrollmentId}
          </Box>
        </Box>

        <p className="text-sm font-bold mb-1">Send To</p>

        <TextField
          placeholder="Enter Recipient Address"
          variant="outlined"
          className="w-full bg-white py-4"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={toggleAddressDrawer(true)}
                  aria-label="toggle password visibility"
                  edge="end"
                  sx={{ color: 'black' }}>
                  <AddressBook />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiFormControl-root': {
              margin: '10px 0',
            },
            '& .MuiOutlinedInput-root': {
              fontSize: '14px',
              fontFamily: 'ClearSans',
              borderRadius: '0.5rem',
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
          value={recipientAddress}
          onChange={handleAddressChange}
          error={Boolean(recipientAddresserror)}
          helperText={recipientAddresserror}
        />

        <p className="text-sm font-bold mt-6 mb-2">Recents</p>
        <Box className="overflow-y-auto h-1/3 w-full">
          {recents.map(recent => (
            <Box
              onClick={() => {
                setRecipientAddress(recent.address);
                setRecipientAddresserror('');
                setIsRecipientSameAsEnrollment(false);
              }}
              // onClick={() => gotoTransactionResult(status, title, '', transactionId)}
              className="flex px-2 py-4 border-b border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
              {/* Token Logo */}
              {skeletonLoading ? (
                <Skeleton variant="circular" width={40} height={40} />
              ) : (
                <img src={currentAvatar} alt={recent.address} className="w-10 h-10 rounded-full backdrop-blur-[13px]" />
              )}
              {/* Token Name */}
              <div className="flex flex-col">
                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-slate-800 text-sm font-medium leading-tight">
                    {recent.nickName!.length > 15 ? trimValue(recent.nickName!) : recent.nickName}
                  </p>
                  <br />
                </Box>

                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-[#767e93] text-xs font-normal leading-normal">
                    {recent.address.length > 15 ? trimValue(recent.address) : recent.address}
                  </p>
                </Box>
              </div>
            </Box>
          ))}
        </Box>
        <Box className="bg-white w-full flex flex-col items-center" sx={{ position: 'absolute', bottom: 0, left: 0 }}>
          <div className="p-4 w-full">
            <div className="flex mt-2 w-full" onClick={toggleDrawer(true)}>
              <button
                type="submit"
                onClick={toggleDrawer(true)}
                disabled={!recipientAddress || error || isRecipientSameAsEnrollment}
                style={{
                  background:
                    recipientAddress && !error && !isRecipientSameAsEnrollment
                      ? 'linear-gradient(to right, #EF5F14, #E88947)'
                      : 'linear-gradient(to right, #ccc, #ddd)',
                }}
                className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Next'}
              </button>
            </div>
          </div>
        </Box>
      </Box>

      <Global
        styles={{
          '.MuiDrawer-root > .MuiPaper-root': {
            padding: '1rem',
            paddingBottom: '1.5rem',
            overflow: 'visible',
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            fontFamily: 'Clearsans, sans-serif', // Add Clearsans font here
          },
          h3: {
            fontFamily: 'Clearsans, sans-serif', // Ensure headers use Clearsans
          },
          label: {
            fontFamily: 'Clearsans, sans-serif', // Ensure labels use Clearsans
          },
          '.MuiSelect-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to select inputs
          },
          '.MuiMenuItem-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to menu items
          },
          '.MuiPaper-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the drawer paper
          },
          body: {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the whole body
          },
        }}
      />
      <SwipeableDrawer
        container={container}
        anchor="bottom"
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        swipeAreaWidth={drawerBleeding}
        disableSwipeToOpen={false}
        sx={{ padding: 0 }}
        ModalProps={{
          keepMounted: true,
        }}>
        {/* Grey Bar */}
        <Box className="w-12 h-1.5 bg-[#afb4c0] rounded-[100px] mx-auto mb-3"></Box>
        <p className="my-3 text-slate-800 text-lg font-bold">You are sending to</p>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #E0E0E0',
            borderRadius: '0.5rem',
            padding: '0.15rem 0.5rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <Avatar src={profileImage} alt="" sx={{ width: 55, height: 55, marginRight: '0.75rem' }} />
          <Box
            component="p"
            sx={{
              fontSize: '0.875rem',
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flexGrow: 1,
            }}>
            {recipientAddress}
          </Box>
        </Box>
        <div className="bg-white w-full flex flex-col items-center bottom-2">
          <div className="p-4 w-full">
            <div className="flex mt-4 w-full">
              <button
                onClick={toggleDrawer(false)}
                type="submit"
                className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-slate-800 text-base font-bold Clearsans leading-normal shadow-sm ring-1 ring-gray-900/10">
                Cancel
              </button>
              <button
                onClick={gotoSendTokenAmount}
                // onClick={() => disconnectDapp(dapp.dappName)}
                type="submit"
                style={{
                  background: 'linear-gradient(to right, #EF5F14, #E88947)',
                }}
                className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-white text-base font-bold Clearsans leading-normal shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Continue
              </button>
            </div>
          </div>
        </div>
      </SwipeableDrawer>
      <SwipeableDrawer
        container={container}
        anchor="bottom"
        open={openAddressBook}
        onClose={toggleAddressDrawer(false)}
        onOpen={toggleAddressDrawer(true)}
        swipeAreaWidth={drawerBleeding}
        disableSwipeToOpen={false}
        sx={{
          padding: 0,
        }}
        ModalProps={{
          keepMounted: true,
        }}>
        {/* Grey Bar */}
        <Box className="w-12 h-1.5 bg-[#afb4c0] rounded-[100px] mx-auto mb-3"></Box>
        <p className="my-3 text-slate-800 text-lg font-bold">Address Book</p>

        {/* Wrapper for scrollable content */}
        <Box
          sx={{
            maxHeight: '50vh', // Limit the drawer's height to half the viewport height
            overflowY: 'auto', // Enable scrolling if content exceeds max height
          }}>
          <div className="flex flex-col w-full items-center">
            <TextField
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search Addresses"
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
                  borderRadius: '8px',
                  '& fieldset': {
                    borderColor: '#e7e7e7',
                    borderWidth: '1px',
                  },
                  '&:hover fieldset': {
                    borderColor: '#e7e7e7',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#e7e7e7',
                    borderWidth: '1px',
                  },
                },
                '& .MuiInputBase-input': {
                  fontFamily: 'Clearsans',
                  padding: '10px 14px 10px 0',
                },
              }}
            />

            {/* Conditional display of search results */}
            {searchQuery && (
              <Box className="mt-12 absolute w-[96.25%] bg-white shadow-lg rounded-lg z-10">
                <Box className="py-2 px-4">
                  {filteredContacts.length > 0 ? (
                    filteredContacts.map(contact => (
                      <Box
                        key={contact.enrollmentId}
                        onClick={() => {
                          setRecipientAddress(contact.enrollmentId);
                          setRecipientAddresserror('');
                          setIsRecipientSameAsEnrollment(false);
                          setOpenAddressBook(false);
                          toggleAddressDrawer(false);
                        }}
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
                            <p className="text-slate-800 text-[0.95rem] font-medium leading-tight">
                              {contact.nickName}
                            </p>
                          </Box>
                          <Box className="flex-1 flex items-center pl-2.5">
                            <p className="text-[#767e93] text-[0.825rem] font-normal font-['Clear Sans'] leading-normal">
                              {trimValue(contact.enrollmentId)}
                            </p>
                          </Box>
                        </div>
                      </Box>
                    ))
                  ) : (
                    <p className="text-gray-500 mt-3 w-full flex justify-center text-base Clearsans">
                      No addresses found
                    </p>
                  )}
                </Box>
              </Box>
            )}
          </div>

          <Box className="py-2 w-full mt-2">
            {addressBook.length > 0 ? (
              addressBook.map(contact => (
                <Box
                  onClick={() => {
                    setRecipientAddress(contact.enrollmentId);
                    setRecipientAddresserror('');
                    setIsRecipientSameAsEnrollment(false);
                    setOpenAddressBook(false);
                    toggleAddressDrawer(false);
                  }}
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
                </Box>
              ))
            ) : (
              <p className="text-gray-500 mt-3 w-full flex justify-center text-base Clearsans">No addresses found</p>
            )}
          </Box>
        </Box>
      </SwipeableDrawer>
    </>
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
    recents: state.passwordReducer.recents,
    addressBook: state.passwordReducer.addressBook,
    networks: state.passwordReducer.networks,
  };
};

export default connect(mapStateToProps, null)(SendToken);
