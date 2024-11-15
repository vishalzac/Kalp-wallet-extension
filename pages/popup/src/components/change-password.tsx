import React, { useState } from 'react';
import {
  IconButton,
  Box,
  Card,
  Avatar,
  OutlinedInput,
  FormControl,
  InputAdornment,
  InputLabel,
  Chip,
  FormHelperText,
} from '@mui/material';
import profileImage from './../assets/profile.png';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { resetAppState, setPassword } from '@src/Action/passwordAction';
import { GreenTick, OrangeCopyIcon, VisibilityOffPassword, VisibilityPassword } from './assets/transactions-list';
import QRCode from 'react-qr-code';
import { CheckCircleOutline } from '@mui/icons-material';
import { decryptText, encryptText } from '@src/utils/encryption';
interface ChangePasswordProps {
  enrollmentId: string;
  network: string;
  password: string;
  setPassword: (password: string, arg1: string, arg2: number, arg3: boolean, arg4: boolean) => void;
}
const ChangePassword: React.FC<ChangePasswordProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();

  const handleBackClick = () => {
    navigate('/Settings'); // Navigate back to the previous page
  };

  const qrValue = JSON.stringify({ enrollmentId: props.enrollmentId, network: props.network });

  const trimValue = (value: string, startLength = 14, endLength = 7) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClickShowCurrentPassword = () => setShowCurrentPassword(!showCurrentPassword);
  const handleClickShowNewPassword = () => setShowNewPassword(!showNewPassword);
  const handleClickShowConfirmNewPassword = () => setShowConfirmNewPassword(!showConfirmNewPassword);
  const [strength, setStrength] = useState(0);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isMatch, setIsMatch] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [helperErrorMessage, setHelperErrorMessage] = useState('');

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

  const handleSubmit = (event: any) => {
    event.preventDefault();

    // console.log('password', newPassword, currentPassword);
    if (currentPassword === newPassword) {
      // console.log('abcd', newPassword);

      setErrorMessage('Current Password and New Password can not be same.');
      return;
    }

    if (currentPassword !== decryptText(props.password)) {
      // console.log('abcd', newPassword);

      setErrorMessage('Incorrect Password');
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^.&*()_+])[A-Za-z\d!@#$%^.&*()_+]{8,}$/;

    if (!newPassword.trim()) {
      // console.log('Please', newPassword);

      setErrorMessage('Please enter a password.');
      return;
    }

    if (newPassword.length < 8) {
      // console.log('enter', newPassword);

      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (!newPassword.match(passwordRegex)) {
      // console.log('a', newPassword);

      setErrorMessage(
        'Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 digit, and 1 special character.',
      );
      return;
    }
    if (currentPassword && newPassword && confirmNewPassword && isMatch) {
      setIsValid(true);
      // console.log('All conditions satisfied. Proceed with password change.');
      if (newPassword === confirmNewPassword && currentPassword === decryptText(props.password)) {
        props.setPassword(encryptText(newPassword), '', 1, true, true);
        localStorage.setItem('isLoggedIn', 'false');
        localStorage.setItem('isSignedUp', 'true');

        navigate('/login', { state: { showSuccessMessage: true } });
      }
      // Add your API call here if needed
    } else {
      setIsValid(false);
    }
    if (newPassword !== confirmNewPassword && currentPassword === decryptText(props.password)) {
      // console.log('abcd', newPassword);

      setErrorMessage('Passwords do not match');
      return;
    } else {
      if (localStorage.getItem('publicCertificate')) {
        // console.log('right inside');
      } else {
        // console.log('example usage call');
        // console.log('call api');
      }
    }
  };

  const handleKeyDown = (event: { key: string }) => {
    if (event.key === 'Enter') {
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

  const handleCurrentPasswordChange = (event: any) => {
    const newPassword = event.target.value;
    setErrorMessage('');
    setCurrentPassword(newPassword);
  };
  // console.log(
  //   'newPassword && confirmNewPassword && isMatch',
  //   newPassword && confirmNewPassword && isMatch,
  //   newPassword,
  //   confirmNewPassword,
  //   isMatch,
  // );

  const handleNewPasswordChange = (event: any) => {
    const newPassword = event.target.value;
    setNewPassword(newPassword);
    setErrorMessage('');
    setStrength(calculateStrength(newPassword));
    if (confirmNewPassword === newPassword) {
      setIsMatch(true);
      setHelperErrorMessage('');
    } else {
      setIsMatch(false);
      setHelperErrorMessage('Password Mismatch');
    }
  };

  const handleConfirmNewPasswordChange = (event: any) => {
    const password = event.target.value;
    setErrorMessage('');
    setConfirmNewPassword(password);
    if (newPassword === password) {
      setIsMatch(true);
      setHelperErrorMessage('');
    } else {
      setIsMatch(false);
      setHelperErrorMessage('Password Mismatch');
    }
  };

  const handleFocus = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleBlur = () => {
    setAnchorEl(null);
  };

  const passwordCriteria = {
    length: newPassword.length >= 8 && newPassword.length <= 20,
    digit: /\d/.test(newPassword),
    upperCase: /[A-Z]/.test(newPassword),
    lowerCase: /[a-z]/.test(newPassword),
    specialChar: /[@#$%^&*(),.?":{}|<>]/.test(newPassword),
  };

  const conditions = [
    { label: '1 Lowercase letter', test: (pwd: any) => /[a-z]/.test(pwd) },
    { label: '1 Special character', test: (pwd: any) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) },
    { label: '1 Digit', test: (pwd: any) => /\d/.test(pwd) },
    { label: '1 Uppercase letter', test: (pwd: any) => /[A-Z]/.test(pwd) },
    { label: '8-20 characters', test: (pwd: any) => pwd.length >= 8 && pwd.length <= 20 },
  ];
  const open = Boolean(anchorEl);

  return (
    <div
      className="flex flex-col items-start p-4 relative"
      style={{ padding: '24px 15px', width: '22.5rem', height: '37rem' }}>
      <div className="flex items-center w-full">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="text-slate-800 text-lg clearsans-bold leading-tight flex justify-center w-3/4">Settings</p>
      </div>

      <div className="flex flex-col w-full mt-4">
        <p className="text-black text-base font-medium leading-tight mb-4">Change Password</p>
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
            Current Password
          </InputLabel>
          <OutlinedInput
            label="Current Password"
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
            New Password
          </InputLabel>
          <OutlinedInput
            label="New Password"
            fullWidth
            value={newPassword}
            onBlur={handleBlur}
            onChange={handleNewPasswordChange}
            id="outlined-adornment-password"
            type={showNewPassword ? 'text' : 'password'}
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
                  onClick={handleClickShowNewPassword}
                  edge="end"
                  sx={{ color: 'black' }}>
                  {showNewPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                </IconButton>
              </InputAdornment>
            }
          />

          {newPassword && (
            <Box ml={2}>
              <p style={{ fontSize: '14px', color: '#767E93', fontFamily: 'ClearSans' }}>
                Password strength:{' '}
                <span
                  style={{
                    display: 'inline',
                    fontFamily: 'ClearSans',
                    fontSize: '14px',
                    color: getStrengthColor(strength),
                  }}>
                  {getStrengthLabel(strength)}
                </span>
              </p>
            </Box>
          )}
        </FormControl>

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
            Confirm New Password
          </InputLabel>
          <OutlinedInput
            label="Confirm New Password"
            fullWidth
            value={confirmNewPassword}
            onBlur={handleBlur}
            onChange={handleConfirmNewPasswordChange}
            id="outlined-adornment-password"
            type={showConfirmNewPassword ? 'text' : 'password'}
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
            error={Boolean(helperErrorMessage)}
            endAdornment={
              <InputAdornment position="end">
                {isMatch && (
                  <IconButton aria-label="toggle password visibility" edge="end" sx={{ color: 'black' }}>
                    <CheckCircleOutline style={{ color: 'green', marginRight: '10px' }} />
                  </IconButton>
                )}
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowConfirmNewPassword}
                  edge="end"
                  sx={{ color: 'black' }}>
                  {showConfirmNewPassword ? <VisibilityPassword /> : <VisibilityOffPassword />}
                </IconButton>
              </InputAdornment>
            }
          />
          {helperErrorMessage && <FormHelperText style={{ color: 'red' }}>{helperErrorMessage}</FormHelperText>}
        </FormControl>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '5px', mt: 2 }}>
          {conditions.map((condition, index) => {
            const isFulfilled = condition.test(newPassword); // Check if the condition is fulfilled
            return (
              <Chip
                key={index}
                icon={isFulfilled ? <GreenTick /> : undefined}
                label={condition.label} // Add padding here
                size="small"
                sx={{
                  backgroundColor: isFulfilled ? '#d4f5ec' : '#f7f7f7',
                  color: isFulfilled ? '#00A86B' : '#888888',
                  fontWeight: 'normal',
                  borderRadius: '25px',
                  padding: '0 5px',
                  fontSize: '0.75rem',
                  margin: '0.15rem 0',
                  '& .MuiChip-label': {
                    paddingRight: '0px',
                    paddingLeft: '5px',
                  },
                }}
              />
            );
          })}
        </Box>
        {errorMessage && (
          <p className="flex justify-center font-bold mt-2 text-sm" style={{ color: 'red' }}>
            {errorMessage}
          </p>
        )}

        <div className="p-4" style={{ position: 'absolute', bottom: 0, left: 0 }}>
          <div className="text-center mt-3">
            <span className="text-[#767e93] text-sm font-normal font-['Clear Sans']">
              I understand that Kalp Wallet cannot recover this password for me.
            </span>
            <span className="text-[#767e93] text-sm font-normal font-['Clear Sans'] underline"> </span>
            <a
              href="https://docs.kalp.studio/"
              target="_blank"
              style={{ color: '#EF5F14', textDecoration: 'underline' }}
              className="font-semibold leading-6">
              Learn more
            </a>
          </div>
          <Box className="flex justify-center">
            <button
              type="submit"
              onClick={handleSubmit}
              style={{
                background:
                  newPassword && confirmNewPassword && isMatch
                    ? 'linear-gradient(to right, #EF5F14, #E88947)'
                    : '#D3D3D3',
              }}
              className="flex h-14 items-center mt-4 w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              disabled={!isMatch}>
              Change Password
            </button>
          </Box>
        </div>
      </div>
    </div>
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
    network: state.passwordReducer.network,
  };
};

const mapDispatchToProps = {
  setPassword,
};

export default connect(mapStateToProps, mapDispatchToProps)(ChangePassword);
