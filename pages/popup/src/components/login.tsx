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
import { Studio } from './assets/pin-wallet';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
import moment from 'moment';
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

  const handleClickShowPassword = () => setShowPassword(!showPassword);

  const handleUnlock = (event: any) => {
    event.preventDefault();
    if (password !== props.password) {
      setError('Passwords do not match');
      return;
    }
    console.log('props loggedin 1', props, moment().format('YYYY-MM-DD HH:mm:ss.SSS'));
    props.setIsLoggedIn(true);

    setTimeout(() => {
      console.log('props set timeout', props, moment().format('YYYY-MM-DD HH:mm:ss.SSS'));
      console.log('props loggedin 2', props, moment().format('YYYY-MM-DD HH:mm:ss.SSS'));
    }, 2000);

    setTimeout(() => {
      chrome.runtime.sendMessage({
        msg: 'LOGIN_WEB',
      });
      navigate('/loading-screen');
    }, 5000);
  };

  const gotoForgotPassword = (event: any) => {
    navigate('/dash/forgot-password');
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
    // setStrength(calculateStrength(newPassword));
  };

  useEffect(() => {
    console.log('props in login', props);
    if (props.isLoggedIn) {
      navigate('/loading-screen');
    }
  }, []);
  return (
    <>
      <div
        className="flex flex-col justify-center p-4"
        style={{ width: '22.5rem', height: '37rem', display: 'flex', flexDirection: 'column' }}>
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
