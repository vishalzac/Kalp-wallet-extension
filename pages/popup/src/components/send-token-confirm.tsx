import React, { useState } from 'react';
import { Box, Button, TextField, Avatar } from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { PaidSharp } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const SendTokenConfirmation: React.FC = (props: any) => {
  // State to manage the recipient address and amount
  const [recipientAddress, setRecipientAddress] = useState('');
  const [amount, setAmount] = useState('');
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  // Handler for address input change
  const handleAddressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRecipientAddress(event.target.value);
  };

  // Handler for amount input change
  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  return (
    <>
      <Box className="font-mono" sx={{ padding: '1.5rem', margin: 'auto', width: '22.5rem', height: '37rem' }}>
        <Box className="flex items-center mb-4">
          <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
            <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
          </Button>
          <p className="text-base font-bold" style={{ color: '#1A202C' }}>
            Confirm
          </p>
        </Box>

        <p className="text-sm font-bold mb-1">From</p>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <Avatar
            src={profileImage} // Replace with the actual logo URL
            alt=""
            sx={{ width: 55, height: 55, marginRight: '0.75rem' }}
          />
          <Box
            component="p"
            sx={{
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
          fullWidth
          variant="outlined"
          placeholder="Enter recipient Address"
          sx={{ marginBottom: '1rem' }}
          InputProps={{
            sx: {
              letterSpacing: '-0.5px',
              fontSize: '0.8rem',
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            },
            endAdornment: (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M18 2H8C6.93913 2 5.92172 2.42143 5.17157 3.17157C4.42143 3.92172 4 4.93913 4 6V18C4 19.0609 4.42143 20.0783 5.17157 20.8284C5.92172 21.5786 6.93913 22 8 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V4C20 3.46957 19.7893 2.96086 19.4142 2.58579C19.0391 2.21071 18.5304 2 18 2ZM6 6C6 5.46957 6.21071 4.96086 6.58579 4.58579C6.96086 4.21071 7.46957 4 8 4H18V14H8C7.29504 14.003 6.60399 14.1964 6 14.56V6ZM8 20C7.46957 20 6.96086 19.7893 6.58579 19.4142C6.21071 19.0391 6 18.5304 6 18C6 17.4696 6.21071 16.9609 6.58579 16.5858C6.96086 16.2107 7.46957 16 8 16H18V20H8ZM10 8H14C14.2652 8 14.5196 7.89464 14.7071 7.70711C14.8946 7.51957 15 7.26522 15 7C15 6.73478 14.8946 6.48043 14.7071 6.29289C14.5196 6.10536 14.2652 6 14 6H10C9.73478 6 9.48043 6.10536 9.29289 6.29289C9.10536 6.48043 9 6.73478 9 7C9 7.26522 9.10536 7.51957 9.29289 7.70711C9.48043 7.89464 9.73478 8 10 8Z"
                  fill="black"
                />
              </svg>
            ),
          }}
          value={recipientAddress}
          onChange={handleAddressChange}
        />

        <p className="text-sm font-bold mb-1">Token Selected</p>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <Avatar alt="" sx={{ width: 35, height: 35, background: '#731FF5', marginRight: '0.75rem' }}>
            <PaidSharp />
          </Avatar>
          <p className="font-semibold">Gini</p>
        </Box>

        <TextField
          fullWidth
          variant="outlined"
          placeholder="Enter Amount"
          sx={{ marginBottom: '1rem' }}
          InputProps={{
            sx: {
              letterSpacing: '-0.5px',
              fontSize: '0.8rem',
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            },
            endAdornment: (
              <Button
                sx={{
                  color: '#EF5F14',
                  backgroundColor: '#FFEDE8',
                  textTransform: 'none',
                  height: '2rem',
                  '&:hover': {
                    backgroundColor: '#FFEDE8',
                  },
                }}>
                Max
              </Button>
            ),
          }}
          value={amount}
          onChange={handleAmountChange}
        />
      </Box>
      <div className="bg-white w-full mt-6 flex flex-col items-center absolute bottom-2">
        <div className="p-4 w-full">
          <div className="flex mt-4 w-full">
            <button
              type="submit"
              disabled={!recipientAddress || !amount} // Disable button if address or amount is not entered
              style={{
                background:
                  recipientAddress && amount
                    ? 'linear-gradient(to right, #EF5F14, #E88947)'
                    : 'linear-gradient(to right, #ccc, #ddd)', // Gray gradient when disabled
              }}
              className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Next
            </button>
          </div>
        </div>
      </div>
    </>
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
  };
};

export default connect(mapStateToProps, null)(SendTokenConfirmation);
