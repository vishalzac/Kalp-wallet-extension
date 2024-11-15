import {
  Box,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  SwipeableDrawer,
  styled,
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import unloclWallet from './../assets/Logo-MaiLabs2.png';
import login from './../assets/login.png';
import { Studio, Tick } from './assets/pin-wallet';
import { useLocation, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
import moment from 'moment';
import { decryptText, encryptText } from '@src/utils/encryption';
interface Props {
  password: string;
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
}

const Login: React.FC<Props> = props => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation(); // Access the location to get state
  const [showSuccessMessage, setShowSuccessMessage] = useState(location.state?.showSuccessMessage || false);
  const [op, setOp] = useState('');
  const [requestData, setRequestData] = useState();
  const handleClickShowPassword = () => setShowPassword(!showPassword);
  useEffect(() => {
    // console.log('loactioaj', location);
    if (location.state && location.state.op) {
      const { op } = location.state;
      setOp(op);
      setRequestData(location.state?.requestData);
    }
  }, [location.state]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    // Check if isLoggedIn is either null, undefined, or "false" (string form)
    if (!isLoggedIn || isLoggedIn === 'false') {
      navigate('/login');
    } else {
      navigate('/loading-screen');
    }
  }, []);
  useEffect(() => {
    if (showSuccessMessage) {
      const timer = setTimeout(() => {
        setShowSuccessMessage(false);
      }, 2000); // Hide after 2 seconds

      return () => clearTimeout(timer); // Clear timeout if component unmounts
    }
  }, [showSuccessMessage]);
  const handleUnlock = (event: any) => {
    event.preventDefault();
    // console.log('passwir', password, decryptText(props.password));
    if (password !== decryptText(props.password)) {
      setError('Passwords do not match');
      return;
    }
    localStorage.setItem('isLoggedIn', 'true');
    props.setIsLoggedIn(true);
    // Now wait until the state is updated and then proceed
    chrome.runtime.sendMessage(
      {
        msg: 'LOGIN_WEB',
      },
      response => {
        // console.log('Message sent, response received:', response);
        if (op) {
          navigate(op, { state: { requestData: requestData } });
        } else {
          // Only navigate after the message has been successfully sent and handled
          navigate('/loading-screen');
        }
      },
    );
  };

  // const gotoForgotPassword = (event: any) => {
  //   navigate('/dash/forgot-password');
  // };

  const gotoForgotPassword = () => {
    chrome.runtime.sendMessage({
      type: 'FORGOT_PASSWORD',
      data: true,
    });
  };

  const [anchorEl, setAnchorEl] = useState(null);

  const handleFocus = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleBlur = () => {
    setAnchorEl(null);
  };
  const isUnlockDisabled = password.length === 0;
  const [errorMessage, setErrorMessage] = useState('');

  const handlePasswordChange = (event: any) => {
    const newPassword = event.target.value;
    setPassword(newPassword);
    setError('');
    // setStrength(calculateStrength(newPassword));
  };

  return (
    <>
      <div
        className="flex flex-col justify-center p-4"
        style={{ width: '22.5rem', height: '37rem', display: 'flex', flexDirection: 'column' }}>
        {showSuccessMessage && (
          <Box
            sx={{
              position: 'absolute',
              width: '90%',
              top: '3rem',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: '#E1F7E8', // light green background
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              padding: '10px', // padding for space around the content
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // slight shadow for depth
            }}>
            <Tick />
            <p style={{ marginLeft: '10px', fontSize: '12px', width: '100%', fontWeight: 800, color: '#0cab7c' }}>
              Password Updated Successfully.
            </p>
          </Box>
        )}
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Box className="flex flex-col justify-center items-center mt-12">
            {/* <img src={login} alt="Logo" style={{ height: 'auto' }} /> */}
            <img src={unloclWallet} alt="Logo" style={{ height: 'auto', width: '25%' }} />
            <div className="text-[#ef5f14] text-xl font-bold">KALP Wallet</div>
          </Box>
          {/* <div className="flex items-center w-full justify-center">
            <h2 className="text-end text-xs leading-9 tracking-tight text-black mr-2">Powered By</h2>
            <Studio />
          </div> */}
        </div>
        <h2 style={{ fontSize: '1.5rem' }} className="mt-7 text-center text-slate-800 text-[32px] font-bold">
          {/* Unlock Your Wallet */}
          Login to Your Wallet
        </h2>

        <form onSubmit={handleUnlock}>
          <FormControl sx={{ m: 1, width: '95%' }} variant="outlined">
            <InputLabel
              htmlFor="outlined-adornment-password"
              sx={{
                fontSize: '14px',
                fontWeight: 'bold',
                fontFamily: 'ClearSans',
                color: '#AFB4C0',
                '&.Mui-focused': {
                  color: '#AFB4C0', // Prevent the blue color on focus
                },
              }}>
              Password
            </InputLabel>
            <OutlinedInput
              sx={{
                fontSize: '14px',
                fontFamily: 'ClearSans',
                borderRadius: '8px',
                '&.MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderColor: '#AFB4C0', // Default border color
                  },
                  '&:hover fieldset': {
                    borderColor: '#AFB4C0', // Border color on hover
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#AFB4C0', // Custom focus border color (removes blue)
                  },
                },
              }}
              label="Password"
              fullWidth
              value={password}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handlePasswordChange}
              id="outlined-adornment-password"
              type={showPassword ? 'text' : 'password'}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    // onMouseDown={handleMouseDownPassword}
                    edge="end">
                    {showPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                  </IconButton>
                </InputAdornment>
              }
            />
          </FormControl>
          {error && (
            <p className="flex justify-center font-bold" style={{ color: 'red' }}>
              {error}
            </p>
          )}
          <Box className="flex justify-center">
            <button
              type="submit"
              style={{
                background: isUnlockDisabled ? '#D3D3D3' : 'linear-gradient(to right, #EF5F14, #E88947)',
              }}
              className="flex h-14 items-center mt-12 w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              disabled={isUnlockDisabled}>
              Unlock
            </button>
          </Box>
        </form>

        <div
          onClick={gotoForgotPassword}
          className="text-[#ef5f14] text-sm font-bold leading-normal text-center mt-6 cursor-pointer">
          Forgot Password?
        </div>
        <Box sx={{ marginTop: 'auto', width: '100%' }}>
          <div className="flex items-center w-full justify-center">
            <h2 className="text-end text-xs leading-9 tracking-tight text-black mr-2">Powered By</h2>
            <Studio />
          </div>
        </Box>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    isLoggedIn: state.passwordReducer.isLoggedIn,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);
