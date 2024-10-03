import React, { useEffect, useState } from 'react';
import { Box, Button, TextField, Avatar } from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

interface SendTokenProps {
  enrollmentId: string;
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

  useEffect(() => {
    const data = location.state;
    setCurrentBalance(data.currentBalance);
  }, [location.state]);

  const handleBackClick = () => {
    navigate('/home');
  };

  const handleAddressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setRecipientAddress(value);

    // Check if recipient address matches enrollmentId
    if (value === props.enrollmentId) {
      setRecipientAddresserror('Recipient address cannot be the same as the enrollment ID.');
      setIsRecipientSameAsEnrollment(true);
    } else {
      setRecipientAddresserror('');
      setIsRecipientSameAsEnrollment(false);
    }
  };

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
      <Box className="clearsans" sx={{ padding: '1.5rem', margin: 'auto', width: '22.5rem', height: '37rem' }}>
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
            borderRadius: '8px',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <Avatar src={profileImage} alt="" sx={{ width: 55, height: 55, marginRight: '0.75rem' }} />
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
          }}
          value={recipientAddress}
          onChange={handleAddressChange}
          error={Boolean(recipientAddresserror)}
          helperText={recipientAddresserror}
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
                onClick={handleMaxClick}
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
          error={error}
          helperText={error ? 'You cannot transfer more than your balance' : `Balance: ${currentBalance} Gini`}
        />
      </Box>

      <div className="bg-white w-full mt-6 flex flex-col items-center absolute bottom-2">
        <div className="p-4 w-full">
          <div className="flex mt-4 w-full">
            <button
              type="submit"
              onClick={gotoConfirmationScreen}
              disabled={!recipientAddress || !amount || error || isRecipientSameAsEnrollment}
              style={{
                background:
                  recipientAddress && amount && !error && !isRecipientSameAsEnrollment
                    ? 'linear-gradient(to right, #EF5F14, #E88947)'
                    : 'linear-gradient(to right, #ccc, #ddd)',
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

export default connect(mapStateToProps, null)(SendToken);
