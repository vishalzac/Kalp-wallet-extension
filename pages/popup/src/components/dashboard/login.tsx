import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, styled } from '@mui/material';
import unloclWallet from './../../assets/Logo-MaiLabs2.png';
import login from './../../assets/login.png';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import NavBar from './nav';
import { Studio } from './../assets/pin-wallet';

interface DashLoginProps {
  password: string;
  setIsLoggedIn: (status: boolean) => void;
}

const DashLogin: React.FC<DashLoginProps> = props => {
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
    chrome.runtime.sendMessage({
      msg: 'LOGIN_WEB',
    });
    props.setIsLoggedIn(true);
    navigate('/dash/home');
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

  return (
    <>
      <NavBar />

      <Box className="clearsans" sx={{ padding: '1.5rem', margin: 'auto' }}>
        <Box className="flex flex-col items-center mb-4">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <Box className="flex justify-center">
              <img src={login} alt="Logo" style={{ height: 'auto' }} />
            </Box>
            <div className="flex items-center w-full justify-center">
              <h2 className="text-end text-xs leading-9 tracking-tight text-black mr-2">Powered By</h2>
              <Studio />
            </div>
          </div>
          <h2
            style={{ fontSize: '1.5rem' }}
            className="mt-7 text-center font-bold leading-9 tracking-tight text-gray-900">
            Unlock Your Wallet
          </h2>

          <form onSubmit={handleUnlock} className="w-[25rem]">
            <FormControl sx={{ m: 1, width: '95%' }} variant="outlined">
              <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
              <OutlinedInput
                style={{
                  borderRadius: '8px',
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
                      {showPassword ? <VisibilityOff /> : <Visibility />}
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
                className="flex h-14 items-center mt-16 w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                disabled={isUnlockDisabled}>
                Unlock
              </button>
            </Box>
          </form>
        </Box>
      </Box>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(DashLogin);
