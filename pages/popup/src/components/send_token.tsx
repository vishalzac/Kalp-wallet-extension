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
} from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { AddressBook } from './assets/transactions-list';
import { Global } from '@emotion/react';
const drawerBleeding = 0;

interface Recent {
  address: string;
  nickName?: string;
}

interface SendTokenProps {
  enrollmentId: string;
  recents: Recent[];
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
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;
  useEffect(() => {
    const data = location.state;
    setCurrentBalance(data.currentBalance);
  }, [location.state]);

  const gotoSendTokenAmount = () => {
    navigate('/send-token-amount', { state: { currentBalance, recipientAddress } });
  };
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
  const [recents, setRecents] = useState(props.recents);

  const avatars = [
    'https://s3-alpha-sig.figma.com/img/c8f3/748b/e2f7034059709f0a03e6b0c90245f516?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=HH3Wv9nyLvFSUEcHQ1hvxExd8KBvyBj9KtUNAATYJo~FLWvazXSG5KmcMxPVMfDF1qe4S86P2mc37nTFUgaTjG7iK9kBC7TUjyrwJV8MpoaUhXMZSicuxWD-1kbqMQHdmQHUmNEVuAE-Sbgt8GQRMYItDQjRKsgnjxQhuYVXzhWw9OGvM48dsYswFsFgjiX89nXWWqwOKqN7bFcJfbdpWo~oKpLy9b2MYss39HHDNEPOeYA74x4sSHvcO0RUjSAu9XqV2~hws-qDMMWWXRdDjLY4CC3pGgexVPH~V7O5xp~piSFmrWwvM8dtVyqedVD7vM849alfpAWj5keJpi5aPQ__',
    'https://s3-alpha-sig.figma.com/img/d5f9/366c/8d4de80d8630585755f8b10a10333962?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Jf1hrE117G8L4alARF-9pxXf0NSVVnqagS2sKm4g5Px56Qcimd35yGWokCAZ3xQofCULmjeTuJvXVT1NZe8HT8fo6v4zSuBfPNtIORMA5RJIQYb2EKlbm9rRn~IJISAwWCQJx0Son2aYUp4pMoxX0UXNOdLzTIT305NuN9JSqWw-FEn9Q-kGOwKTokjIOH-GaOUHNuiFuCT83JRUqQ3CaPn6RfwDjF5bK4s~9zqhJd0UhLDNAWqDepmZdnPmmHji3cZnXe2~f-oY~unx5XzKqmm3D2xt-vw5U85cdfSFjuOGGk4ESjyZ9P~9qbixJjf0pYOdF3VEmSdeu1T6xOVzvA__',
    'https://s3-alpha-sig.figma.com/img/444e/273c/9d393123d087a5b686510257a52dd7b0?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=nLs057XDBOxH6rf69Z8oFxWSe34s9GE25HVlF-l1JLhOlVotPNwBK5mqmKGy4-98Bx3sIc9-IXZ6n4fYt8QqXWY2EUBdyF5c7nnNVHBe~i8l~7XE20novY--4~wmlDnjilEbvkloq2rGqXnObmaCbCjkRpRaDfqTU4CcXhXziUd1Epe8dMvIbYEaKU8Z~RFT-qdlHcdCh9xEWJIMrU8605NWIVuEFm8eeNm9e-N8PmdN43qF34YUfSmgD3pmj8v24GZZ9wEowvruNoaQM0BHBRF0ykaABGEdVlmLqVW2mdnVbo-HA~PG832Pp0DLD3yp-atnSY3GSLgQVPTC-bgjjA__',
    'https://s3-alpha-sig.figma.com/img/b877/d600/7d66510404de5d7b89ded598fd4bd864?Expires=1728864000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=TETrYD-YeczJ6zHUCzn-Fcdde5~n01VuQQ~6mLW~IYqPFA1OEsXeKSY-gHfO67f8of9RatnUuc59V44~hqRMUuMBzIieBie4KTJZ0oU8zdiPOOQEjsmrQPyBw7hgL9Nn4KfbIO5GTN0L3ULDK5ZK3~z4XNNmiRchDNVTmvTDyWZ~vDtlzE0XBvJwyLiVB08yvnH5wMJaWRHDlCXQTXgO61jYUp5Mj6P-QhmGndLimKfwXG3bPQDbL9486MtzjOWE9ROvcVmw4s-vkmcjNs0ZYqnBNUankvfgt~AIA3-bddmjuM1~BB8Qq7lQysHhvZ~A71-2x7XvTOjgRrXAO0STbA__',
  ];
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

  useEffect(() => {
    generateRandomAvatar();
  }, []);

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
            borderRadius: '0.5rem',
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
          placeholder="Enter Recipient Address"
          variant="outlined"
          className="w-full bg-white py-4"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  // onClick={handleClickShowAddressBook}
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
              // onClick={toggleDrawer(true)}
              // onClick={() => gotoTransactionResult(status, title, '', transactionId)}
              className="flex px-2 py-4 border-b border-gray-200 cursor-pointer Clearsans hover:bg-gray-100 transition-colors duration-200">
              {/* Token Logo */}
              <img src={currentAvatar} alt={recent.address} className="w-8 h-8 rounded-full backdrop-blur-[13px]" />

              {/* Token Name */}
              <div className="flex flex-col">
                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-slate-800 text-sm font-medium leading-tight">{recent.nickName}</p>
                  <br />
                </Box>

                <Box className="flex-1 flex items-center pl-2.5">
                  <p className="text-[#767e93] text-xs font-normal leading-normal">{recent.address}</p>
                </Box>
              </div>
            </Box>
          ))}
        </Box>
      </Box>

      <div className="bg-white w-full mt-6 flex flex-col items-center absolute bottom-2">
        <div className="p-4 w-full">
          <div className="flex mt-4 w-full" onClick={toggleDrawer(true)}>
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
              Next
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
    recents: state.passwordReducer.recents,
  };
};

export default connect(mapStateToProps, null)(SendToken);
