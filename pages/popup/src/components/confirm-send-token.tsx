import React, { useEffect, useState } from 'react';
import { Box, Button, TextField, Avatar } from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { ArrowBackIos, PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { addSmartContractTransaction, addTransaction } from '@src/Action/passwordAction';

interface Props {
  enrollmentId: string;
  addTransaction: (
    date: string,
    token: string,
    from: string,
    to: string,
    type: string,
    status: string,
    amount: string,
    transactionId: string,
    networkFee: string,
  ) => void;
}

const ConfirmSendToken: React.FC<Props> = props => {
  // State to manage the recipient address and amount
  const [recipientAddress, setRecipientAddress] = useState('');
  const location = useLocation();
  const [amount, setAmount] = useState('');
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  useEffect(() => {
    const data = location.state;

    setRecipientAddress(data.recipientAddress);
    setAmount(data.amount);
  });

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  const SendTokens = () => {
    props.addTransaction(
      moment().format('MMMM D YYYY, HH:mm'),
      'GINI',
      props.enrollmentId,
      recipientAddress,
      '',
      'confirmed',
      amount,
      'xyz',
      '1',
    );
    navigate('/send-tokens', {
      state: {
        status: 'confirmed',
        totalTokens: amount,
        networkFee: '1',
        from: props.enrollmentId,
        to: recipientAddress,
        date: moment().format('MMMM D YYYY, HH:mm'),
        transactionId: 'xyz',
      },
    });
  };

  return (
    <>
      <Box className="font-mono" sx={{ padding: '1.5rem', margin: 'auto', width: '22.5rem', height: '37rem' }}>
        <Box className="flex items-center mb-4">
          <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
            <ArrowBackIos sx={{ fontSize: '1rem', color: '#1A202C' }} />
          </Button>
          <p className="text-base flex w-3/4 justify-center font-bold" style={{ color: '#1A202C' }}>
            Confirm
          </p>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <p className="text-sm font-bold mb-1">From</p>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              maxWidth: '100%',
            }}>
            <Avatar
              src={profileImage} // Replace with the actual logo URL
              alt=""
              sx={{ width: 40, height: 40, marginRight: '0.75rem' }}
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
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <p className="text-sm font-bold mb-1">To</p>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              maxWidth: '100%',
            }}>
            <Avatar
              src={profileImage} // Replace with the actual logo URL
              alt=""
              sx={{ width: 40, height: 40, marginRight: '0.75rem' }}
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
              {recipientAddress}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            padding: '0.75rem',
            marginBottom: '1rem',
            maxWidth: '100%',
          }}>
          <div className="flex justify-between w-full">
            <p className="font-semibold">Total Tokens</p>

            <p className="font-semibold">{amount} Gini</p>
          </div>

          <div className="flex justify-between w-full">
            <p className="">Network Fee</p>

            <p className="">1 Gini</p>
          </div>
        </Box>
      </Box>
      <div className="bg-white w-full mt-6 flex flex-col items-center absolute bottom-2">
        <div className="p-4 w-full">
          <div className="flex mt-4 w-full justify-evenly">
            <button
              type="submit"
              disabled={!recipientAddress || !amount} // Disable button if address or amount is not entered
              className="flex w-5/12 items-center h-14 ring-1 ring-gray-900/10 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Cancel
            </button>
            <button
              type="submit"
              onClick={SendTokens}
              disabled={!recipientAddress || !amount} // Disable button if address or amount is not entered
              style={{
                background:
                  recipientAddress && amount
                    ? 'linear-gradient(to right, #EF5F14, #E88947)'
                    : 'linear-gradient(to right, #ccc, #ddd)', // Gray gradient when disabled
              }}
              className="flex w-5/12 items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Send Tokens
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

const mapDispatchToProps = {
  addSmartContractTransaction,
  addTransaction,
};
export default connect(mapStateToProps, mapDispatchToProps)(ConfirmSendToken);
