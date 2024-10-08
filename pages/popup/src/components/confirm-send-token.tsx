import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Avatar,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  SwipeableDrawer,
} from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { ArrowBackIos, PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { addSmartContractTransaction, addTransaction } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
import { VisibilityPassword, VisibilityOffPassword } from './assets/transactions-list';
const drawerBleeding = 0;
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
  const gotoHome = () => {
    navigate('/home');
  };
  const handleBackClick = () => {
    navigate('/send-token'); // Navigate back to the previous page
  };
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    console.log('hello boys', newOpen);

    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;

  const NewComponent = () => {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);

    const handleBlur = () => {
      setAnchorEl(null);
    };
    const handleCurrentPasswordChange = (event: any) => {
      const newPassword = event.target.value;
      setCurrentPassword(newPassword);
    };
    const handleClickShowCurrentPassword = () => setShowCurrentPassword(!showCurrentPassword);

    return (
      <div className="p-4 text-center">
        <h2 className="text-slate-800 text-lg font-bold Clearsans">Enter password to remove wallet</h2>
        <FormControl sx={{ m: 1, width: '95%' }} variant="outlined">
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
            Enter Password
          </InputLabel>
          <OutlinedInput
            label="Enter Password"
            fullWidth
            value={currentPassword}
            onBlur={handleBlur}
            onChange={handleCurrentPasswordChange}
            id="outlined-adornment-password"
            type={showCurrentPassword ? 'text' : 'password'}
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
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowCurrentPassword}
                  edge="end"
                  sx={{ color: 'black' }}>
                  {showCurrentPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                </IconButton>
              </InputAdornment>
            }
          />
        </FormControl>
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
                onClick={SendTokens}
                // onClick={() => disconnectDapp(dapp.dappName)}
                type="submit"
                style={{
                  background: 'linear-gradient(to right, #EF5F14, #E88947)',
                }}
                className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-white text-base font-bold Clearsans leading-normal shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  const SendTokens = () => {
    props.addTransaction(
      moment().format(),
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
        date: moment().format(),
        transactionId: 'xyz',
      },
    });
  };

  return (
    <>
      <Box className="clearsans" sx={{ padding: '1.5rem', margin: 'auto', width: '22.5rem', height: '37rem' }}>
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
              className="text-[#767e93] text-xs font-normal leading-normal"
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
              src={
                'https://s3-alpha-sig.figma.com/img/c8f3/748b/e2f7034059709f0a03e6b0c90245f516?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=HH3Wv9nyLvFSUEcHQ1hvxExd8KBvyBj9KtUNAATYJo~FLWvazXSG5KmcMxPVMfDF1qe4S86P2mc37nTFUgaTjG7iK9kBC7TUjyrwJV8MpoaUhXMZSicuxWD-1kbqMQHdmQHUmNEVuAE-Sbgt8GQRMYItDQjRKsgnjxQhuYVXzhWw9OGvM48dsYswFsFgjiX89nXWWqwOKqN7bFcJfbdpWo~oKpLy9b2MYss39HHDNEPOeYA74x4sSHvcO0RUjSAu9XqV2~hws-qDMMWWXRdDjLY4CC3pGgexVPH~V7O5xp~piSFmrWwvM8dtVyqedVD7vM849alfpAWj5keJpi5aPQ__'
              } // Replace with the actual logo URL
              alt=""
              sx={{ width: 35, height: 35, marginRight: '0.75rem' }}
            />
            <Box
              component="p"
              className="text-[#767e93] text-xs font-normal leading-normal"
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
            <p className="text-black text-base font-normal">Total Tokens</p>

            <p className="text-slate-800 text-lg font-medium">{amount} Gini</p>
          </div>

          <div className="flex justify-between w-full">
            <p className="ext-[#767e93] text-base font-normal">Network Fee</p>

            <p className="text-[#767e93] text-lg font-medium">1 Gini</p>
          </div>
        </Box>
      </Box>
      <div className="bg-white w-full mt-6 flex flex-col items-center absolute bottom-2">
        <div className="p-4 w-full">
          <div className="flex mt-4 w-full justify-evenly">
            <button
              type="submit"
              onClick={gotoHome}
              className="flex w-5/12 items-center h-14 ring-1 ring-gray-900/10 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Cancel
            </button>
            <button
              type="submit"
              onClick={toggleDrawer(true)}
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
      <Global
        styles={{
          '.MuiDrawer-root > .MuiPaper-root': {
            padding: '1.5em',
            overflow: 'visible',
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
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
        ModalProps={{
          keepMounted: true,
        }}>
        <Box className="w-12 h-1.5 bg-[#afb4c0] rounded-[100px] mx-auto mb-3"></Box>
        <NewComponent />
      </SwipeableDrawer>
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
