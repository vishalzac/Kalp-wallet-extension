import React, { useState } from 'react';
import {
  TextField,
  IconButton,
  InputAdornment,
  Popper,
  Typography,
  List,
  ListItem,
  Box,
  FormControl,
  InputLabel,
  OutlinedInput,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  ArrowBackIos,
  VisibilityOffOutlined,
  VisibilityOutlined,
} from '@mui/icons-material';
import CheckIcon from '@mui/icons-material/Check';

import { connect } from 'react-redux';
import { getSeedPhrase } from 'kalp-wallet-ts';
import { setPassword, setSeedPhrase } from '@src/Action/passwordAction';
import { useNavigate } from 'react-router-dom';
import { VisibilityOffPassword, VisibilityPassword } from '../assets/transactions-list';
import { decryptText, encryptText } from '@src/utils/encryption';
// Define Props interface
interface CreatePasswordProps {
  password: string;
  setPassword: (password: string, arg1: string, arg2: number, arg3: boolean, arg4: boolean) => void;
  setSeedPhrase: (seedPhrase: string, arg1: number) => void;
}

const CreatePassword: React.FC<CreatePasswordProps> = props => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);
  const [strength, setStrength] = useState(0);
  const [password, setPassword] = useState(decryptText(props.password));
  const [confirmPassword, setConfirmPassword] = useState(decryptText(props.password));
  const getStrengthLabel = (strength: any) => {
    switch (strength) {
      case 0:
        return 'Very Weak';
      case 1:
        return 'Weak';
      case 2:
        return 'Fair';
      case 3:
        return 'Good';
      case 4:
        return 'Strong';
      case 5:
        return 'Very Strong';
      default:
        return '';
    }
  };

  const getStrengthColor = (strength: any) => {
    switch (strength) {
      case 0:
        return '#ff1744'; // red
      case 1:
        return '#ff1744'; // red
      case 2:
        return '#ff9100'; // orange
      case 3:
        return '#2979ff'; // blueSignup
      case 4:
        return '#25ae6b'; // green
      case 5:
        return '#25ae6b'; // green
      default:
        return '#000000'; // black
    }
  };

  const [errorMessage, setErrorMessage] = useState('');

  const callAPI = async () => {
    try {
      const seed = await getSeedPhrase();
      // console.log(`seed is ${seed}`, seed);
      props.setPassword(encryptText(password), '', 1, true, true);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('isSignedUp', 'true');
      props.setSeedPhrase(seed, 1);
      chrome.runtime.sendMessage({
        type: 'PASSWORD_DONE',
        data: true,
      });
      navigate('/dash/secure-wallet');
    } catch (error: any) {
      throw Error(error);
    }
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();

    // console.log('password', password);

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^.&*()_+])[A-Za-z\d!@#$%^.&*()_+]{8,}$/;

    if (!password.trim()) {
      // console.log('Please', password);

      setErrorMessage('Please enter a password.');
      return;
    }

    if (password.length < 8) {
      // console.log('enter', password);

      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (!password.match(passwordRegex)) {
      // console.log('a', password);

      setErrorMessage(
        'Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 digit, and 1 special character.',
      );
      return;
    }
    if (password !== confirmPassword) {
      // console.log('abcd', password);

      setErrorMessage('Passwords do not match');
      return;
    } else {
      if (localStorage.getItem('publicCertificate')) {
        // console.log('right inside');
      } else {
        // console.log('example usage call');
        callAPI();
        // console.log('call api');
      }
    }
  };

  const calculateStrength = (password: any) => {
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    return strength;
  };

  const handlePasswordChange = (event: any) => {
    const newPassword = event.target.value;
    setPassword(newPassword);
    setStrength(calculateStrength(newPassword));
    setErrorMessage('');
  };

  const handleConfirmPasswordChange = (event: any) => {
    const newPassword = event.target.value;
    setConfirmPassword(newPassword);
    setErrorMessage('');
  };

  const handleFocus = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleBlur = () => {
    setAnchorEl(null);
  };

  const passwordCriteria = {
    length: password.length >= 8 && password.length <= 20,
    digit: /\d/.test(password),
    upperCase: /[A-Z]/.test(password),
    lowerCase: /[a-z]/.test(password),
    specialChar: /[@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <div className="basis-1/6 flex mb-6 clearsans">
        <div className="flex justify-center">
          <ArrowBackIos
            onClick={() => navigate('/dash/wallet-setup', { state: { op: 'createNewWallet' } })}
            className="mr-2 text-black cursor-pointer"
          />
          <a
            onClick={() => navigate('/dash/wallet-setup', { state: { op: 'createNewWallet' } })}
            href="#/dash/wallet-setup"
            className="text-black font-semibold text-base hover:text-gray-800"
            style={{ height: '1rem', lineHeight: 'normal' }}>
            Go back
          </a>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="flex basis-1/2 flex-col items-center justify-center p-4 clearsans">
          <div className="w-full max-w-md bg-white p-8">
            <p className="mb-4 font-semibold text-2xl text-gray-800">Create Password</p>
            <p className="mb-4 text-sm text-gray-600">
              This password will unlock your Kalp Wallet wallet only on this device.
            </p>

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
                New Password
              </InputLabel>
              <OutlinedInput
                label="New Password"
                fullWidth
                value={password}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handlePasswordChange}
                id="outlined-adornment-password"
                type={showPassword ? 'text' : 'password'}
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
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                      sx={{ color: 'black' }}>
                      {showPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                    </IconButton>
                  </InputAdornment>
                }
              />
              {password && (
                <Box ml={2}>
                  <p style={{ fontSize: '14px', color: '#767E93', fontFamily: 'ClearSans' }}>
                    Password strength:{' '}
                    <p
                      style={{
                        display: 'inline',
                        fontFamily: 'ClearSans',
                        fontSize: '14px',
                        color: getStrengthColor(strength),
                      }}>
                      {getStrengthLabel(strength)}
                    </p>
                  </p>
                </Box>
              )}
            </FormControl>

            <FormControl sx={{ m: 1, mt: 2, width: '95%' }} variant="outlined">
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
                Confirm Password
              </InputLabel>
              <OutlinedInput
                label="Confirm Password"
                fullWidth
                value={confirmPassword}
                onBlur={handleBlur}
                onChange={handleConfirmPasswordChange}
                id="outlined-adornment-password"
                type={showConfirmPassword ? 'text' : 'password'}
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
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowConfirmPassword}
                      edge="end"
                      sx={{ color: 'black' }}>
                      {showConfirmPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </FormControl>

            {errorMessage && (
              <p className="flex justify-center font-bold" style={{ color: 'red' }}>
                {errorMessage}
              </p>
            )}
            <Popper open={open} anchorEl={anchorEl} placement="right-start" style={{ zIndex: 1, marginLeft: 10 }}>
              <div
                className="border rounded-lg shadow-lg clearsans"
                style={{
                  position: 'relative',
                  width: '22.5rem',
                  padding: '1rem',
                  lineHeight: '2rem',
                  backgroundColor: '#1E2029',
                  bottom: '6rem',
                  right: '2rem',
                }}>
                <p className="text-white text-xs font-bold">Password should contain:</p>
                <List dense>
                  <ListItem style={{ color: passwordCriteria.length ? '#0CAB7C' : '#F44336' }}>
                    <p className="flex w-full font-medium justify-between">
                      8 - 20 characters
                      {passwordCriteria.length && <CheckIcon />}
                    </p>
                  </ListItem>
                  <ListItem style={{ color: passwordCriteria.digit ? '#0CAB7C' : '#F44336' }}>
                    <p className="flex w-full font-medium justify-between">
                      1 digit
                      {passwordCriteria.digit && <CheckIcon />}
                    </p>
                  </ListItem>
                  <ListItem style={{ color: passwordCriteria.upperCase ? '#0CAB7C' : '#F44336' }}>
                    <p className="flex w-full font-medium justify-between">
                      1 upper case alphabet
                      {passwordCriteria.upperCase && <CheckIcon />}
                    </p>
                  </ListItem>
                  <ListItem style={{ color: passwordCriteria.lowerCase ? '#0CAB7C' : '#F44336' }}>
                    <p className="flex w-full font-medium justify-between">
                      1 lower case alphabet
                      {passwordCriteria.lowerCase && <CheckIcon />}
                    </p>
                  </ListItem>
                  <ListItem style={{ color: passwordCriteria.specialChar ? '#0CAB7C' : '#F44336' }}>
                    <p className="flex w-full font-medium justify-between">
                      1 special character (@#$%^&*(),.?":{}|)
                      {passwordCriteria.specialChar && <CheckIcon />}
                    </p>
                  </ListItem>
                </List>
                <div
                  style={{
                    position: 'absolute',
                    width: 0,
                    height: 0,
                    borderTop: '10px solid transparent',
                    borderBottom: '10px solid transparent',
                    borderLeft: '10px solid #1E2029',
                    top: '50%',
                    right: '-10px',
                    transform: 'translateY(-50%)',
                  }}></div>
              </div>
            </Popper>

            <p className="my-5 text-sm text-gray-500">
              I understand that Kalp Wallet cannot recover this password for me.{'  '}
              <a
                href="https://docs.kalp.studio/"
                target="_blank"
                style={{ color: '#EF5F14', textDecoration: 'underline' }}
                className="font-semibold leading-6">
                Learn more.
              </a>
            </p>

            <button
              type="submit"
              disabled={!Object.values(passwordCriteria).every(Boolean)}
              style={{
                background: 'linear-gradient(to right, #EF5F14, #E88947)',
              }}
              className="h-14 py-4 bg-gradient-to-r from-[#ef5f14] to-[#e88947] gap-2.5 inline-flex items-center w-full justify-center rounded-full px-3 leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 text-center text-base font-bold font-['Clear Sans'] leading-normal">
              Create Password
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    isSignedUp: state.passwordReducer.isSignedUp,
    seedPhrase: state.passwordReducer.seedPhrase,
  };
};

const mapDispatchToProps = {
  setPassword,
  setSeedPhrase,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreatePassword);
