import React, { useState } from 'react';
import {
  TextField,
  IconButton,
  Button,
  List,
  ListItem,
  Box,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Popper,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { ArrowBackIos, Visibility, VisibilityOff } from '@mui/icons-material';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import CheckIcon from '@mui/icons-material/Check';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import WalletSetupButtons from './wallet-setup';
import CreatePassword from './create-wallet';
import ImportWallet from './import-wallet';
import { setConfirmSeedPhrase, setCertsAndAddress, setPassword, setSeedPhrase } from '@src/Action/passwordAction';
import { createCsr, getEnrollmentId, getKeyPairFromSeedPhrase, getSecret, enrollCsr } from 'kalp-wallet-ts';
import { VisibilityOffPassword, VisibilityPassword } from '../assets/transactions-list';
import NavBar from './nav';
import { encryptText } from '@src/utils/encryption';
import { Studio } from '../assets/pin-wallet';

interface ImportWalletProps {
  setPassword: (password: string, enrollmentID: string, a: number, b: boolean, c: boolean) => void;
  setSeedPhrase: (seedPhrase: string, page: number) => void;
  setCertsAndAddress: (
    enrollmentID: string,
    privateKey: string,
    publicKey: string,
    csrKey: string,
    certificates: any[],
  ) => void;
  networks: Array<{
    networkName: string;
    nglURL: string;
    channelName: string;
    nglChannelName: string;
  }>;
  network: string;
}

interface WalletSetupButtonsProps {
  gotoCreateWallet: () => void;
  gotoImportWallet: () => void;
}

const ForgotPassword: React.FC<ImportWalletProps> = props => {
  const [showPassword, setShowPassword] = useState(false);
  const [showSeedphrase, setShowSeedphrase] = useState(false);

  const toggleSeedphraseVisibility = () => {
    setShowSeedphrase(prevShowSeedphrase => !prevShowSeedphrase);
  };
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const navigate = useNavigate();
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);
  const [strength, setStrength] = useState(0);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = event.clipboardData.getData('Text').trim();
    const words = pasteData.split(/\s+/); // Split pasted text by spaces
    if (words.length === 12) {
      setSeedphrase(words);
      event.preventDefault(); // Prevent default paste action in the input field
    }
  };

  const defaultNetwork = props.networks?.find((network: any) => network.networkName === 'Kalp Testnet') || {
    networkName: '',
    rpcURL: '',
    nglURL: '',
    channelName: '',
    nglChannelName: '',
  };
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedNetwork, setSelectedNetwork] = useState(defaultNetwork);

  const handleSubmit = (event: any) => {
    event.preventDefault();

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;

    if (!password.trim()) {
      setErrorMessage('Please enter a password.');
      return;
    }

    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (!password.match(passwordRegex)) {
      setErrorMessage(
        'Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 digit, and 1 special character.',
      );
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    } else {
      if (localStorage.getItem('publicCertificate')) {
        // async function createPassword() {
        //   localStorage.setItem('Password', password);
        //   //   navigate('/Login');
        // }
        // createPassword();
      } else {
        // console.log('example usage call');
        handleSubmitSeedPhrase();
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

  //   const handlePasswordChange = (e: any) => {
  //     setPassword(e.target.value);
  //   };

  const handleFocus = (event: any) => {
    setAnchorEl(event.currentTarget);
  };
  const [loading, setLoading] = useState<boolean>(false);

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
  const [seedphrase, setSeedphrase] = React.useState(Array(12).fill(''));

  const handleInputChange = (index: any, event: any) => {
    const newValues = [...seedphrase];
    newValues[index] = event.target.value;
    setSeedphrase(newValues);
    setErrorMessage('');
  };

  //   const [seedphrase, setSeedphrase] = useState(''); // State for seedphrase input
  const [message, setMessage] = useState(''); // State for error message

  const handleSubmitSeedPhrase = async () => {
    //
    const words = seedphrase.join(' ');
    setLoading(true);

    // console.log('words', words);
    if (seedphrase.length !== 12) {
      setErrorMessage('Seedphrase must contain exactly 12 words.');
      setLoading(false);
    } else {
      // console.log(`seedphrase is :${seedphrase}`);
      // Handle valid seedphrase (security note: DO NOT store seedphrase in browser storage)
      // console.log('Seedphrase:', words);  Log for debugging purposes (remove in production)
      const { pemPublicKey, pemPrivateKey } = await getKeyPairFromSeedPhrase(words);
      // console.log(`public is ${pemPublicKey}`);
      // console.log(`private is ${pemPrivateKey}`);
      const enrollmentID = await getEnrollmentId(pemPublicKey);
      // console.log(`enrollmentID is :${enrollmentID}`);

      // there should be 1st check enrollment Id

      // const endpoint = 'https://ngl-userreg-test.kalp.network/v1/pki/isuserregistered';
      const endpoint = `${selectedNetwork.nglURL}/pki/isuserregistered`;
      // console.log('network is :', `${selectedNetwork.nglURL}`);
      // Kalp Stagenet: https://stg-userreg-gov.p2eppl.com/v1:kalpstagenet
      const headers = {
        Authorization: 'f5b1aca0717e01d0dbca408d281e9e5145250acb146ff9f0844d53e95aab30b5',
        'Content-Type': 'application/json',
      };
      const body = {
        enrollmentid: enrollmentID,
        channel: 'prod-test-mainnet',
      };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(body),
      });

      if (response.ok) {
        // console.log('correct enrollmentid');

        const createCSRKey = createCsr(enrollmentID, pemPrivateKey, pemPublicKey);
        // console.log(`createCSRKey is :${createCSRKey}`);
        chrome.runtime.sendMessage({
          type: `ENROLLMENT_ID`,
          message: enrollmentID,
        });
        const userSecret = await getSecret(enrollmentID);
        // console.log(`secret is :${userSecret}`);

        const certificates = await Promise.all(
          props.networks.map(async (network: any) => {
            const certificate = await enrollCsr(
              network.networkName,
              network.nglURL,
              network.nglChannelName,
              enrollmentID,
              userSecret,
              createCSRKey,
            );
            // console.log(`enrollCsr data for ${network.networkName}: ${certificate}`);
            // console.log(`enrollCsr data for value ${network.networkName}: ${network.nglURL}:${network.nglChannelName}`);

            return { networkName: network.networkName, certificate };
          }),
        );

        const network = props.networks.find((network: any) => network.networkName === props.network);

        // console.log(`Certificate: ${certificate}`);
        // localStorage.setItem('enrollmentId', enrollmentID);
        // localStorage.setItem('csr', createCSRKey);
        // localStorage.setItem('privateKey', pemPrivateKey);
        // localStorage.setItem('publicKey', pemPublicKey);
        // localStorage.setItem('cert', certificate);
        props.setCertsAndAddress(enrollmentID, pemPrivateKey, pemPublicKey, createCSRKey, certificates);

        props.setPassword(encryptText(password), enrollmentID, 1, true, true);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('isSignedUp', 'true');
        props.setSeedPhrase(words, 1);
        chrome.runtime.sendMessage({
          type: 'SEEDPHRASE_CONFIRMED',
          data: true,
        });
        chrome.runtime.sendMessage({
          type: 'ACCOUNT_UP',
          data: true,
        });
        setLoading(false);
        navigate('/dash/password-update');
      } else {
        setErrorMessage('User is not registered');
        setLoading(false);
        // console.log('User is not registered');
      }
    }
  };

  //
  const [currentComponent, setCurrentComponent] = useState('createNewWallet');

  const gotoCreateWallet = () => {
    setCurrentComponent('createPassword');
  };
  const gotoImportWallet = () => {
    setCurrentComponent('importWallet');
  };

  return (
    <>
      <div className="h-screen flex flex-col">
        <NavBar />

        <div className="flex items-center h-full justify-center bg-gray-100">
          <div className="flex w-full h-full bg-white">
            <div className="flex-1 basis-7/12 flex flex-col justify-center p-8" style={{ backgroundColor: '#FBF5F1' }}>
              <div className="w-3/4 mx-auto h-[50rem] flex flex-col justify-center">
                <Box className="flex items-start mb-7">
                  <img src={logoImage} alt="Logo" style={{ width: '50px' }} />
                  <p className="basis-3/4 text-5xl text-gray-800 ml-2">KALP DLT</p>
                </Box>
                <p className="mb-1 text-sm text-gray-600">
                  Regulated by Design: The Permissioned Multi-Chain Ecosystem Revolution
                </p>
                <p className="text-6xl font-normal text-gray-800">
                  HELPING <span className="font-bold">THE WORLD TRUST</span> WEB3
                </p>
              </div>
              <Box sx={{ marginTop: 'auto', width: '75%', mx: 'auto' }}>
                <div className="flex items-center w-full justify-start">
                  <h2 className="text-xs leading-tight text-black mr-2">Powered by</h2>
                  <Studio />
                </div>
              </Box>
            </div>

            <div
              className={`flex-1 basis-5/12 flex flex-col p-8 ${currentComponent !== 'createPassword' ? 'justify-center items-center' : ''}`}>
              <div className="basis-1/6 flex mb-6 mt-6 clearsans">
                <div className="flex justify-center">
                  <ArrowBackIos className="mr-2 text-black cursor-pointer" />
                  <a
                    href="#/login"
                    className="text-black font-semibold text-base hover:text-gray-800"
                    style={{ height: '1rem', lineHeight: 'normal' }}>
                    Go back
                  </a>
                </div>
                <Box className="flex flex-col Clearsans items-center px-6 py-3 h-full max-w-md mx-auto">
                  <p className="text-slate-800 text-lg font-bold font-['Clear Sans'] leading-7">Forgot Password</p>
                  <div className="flex justify-between w-full my-4 items-center">
                    <p className="text-slate-800 text-lg font-bold font-['Clear Sans'] leading-7">
                      Enter Seed Phrase :
                    </p>
                    <IconButton sx={{ color: 'black' }} onClick={toggleSeedphraseVisibility}>
                      {showSeedphrase ? <VisibilityPassword /> : <VisibilityOffPassword />}
                    </IconButton>
                  </div>
                  <Alert sx={{ fontFamily: 'Clearsans' }} severity="info">
                    You can paste your entire secret recovery phrase into any field.
                  </Alert>

                  <form onSubmit={handleSubmit}>
                    <div className="flex basis-1/2 flex-col items-center justify-start">
                      <div className="w-full max-w-md bg-white">
                        <Box className="grid grid-cols-3 gap-x-4 gap-y-2 w-full mt-5 mb-5">
                          {Array.from({ length: 12 }).map((_, index) => (
                            <FormControl key={index} sx={{ m: 0.5, width: '90%' }} variant="outlined">
                              <InputLabel
                                htmlFor={`outlined-adornment-${index}`}
                                sx={{
                                  fontSize: '16px',
                                  fontFamily: 'ClearSans',
                                  color: 'black',
                                  top: '-5px',
                                  '&.Mui-focused': {
                                    color: 'black',
                                    fontWeight: 'normal', // Prevent the blue color on focus
                                  },
                                }}>{`${index + 1}.`}</InputLabel>
                              <OutlinedInput
                                type={showSeedphrase ? 'text' : 'password'}
                                label={`${index + 1}.`}
                                value={seedphrase[index]}
                                onChange={event => handleInputChange(index, event)}
                                id={`outlined-adornment-${index}`}
                                onPaste={handlePaste}
                                sx={{
                                  fontSize: '14px',
                                  fontFamily: 'ClearSans',
                                  borderRadius: '8px',
                                  '& .MuiOutlinedInput-input': {
                                    height: '30px', // Set the desired height for the input element
                                    padding: '8px', // Adjust padding for better alignment
                                  },
                                  '&.MuiOutlinedInput-root': {
                                    '& fieldset': {
                                      borderColor: '#AFB4C0', // Default border color
                                    },
                                    '&:hover fieldset': {
                                      borderColor: '#AFB4C0', // Border color on hover
                                    },
                                    '&.Mui-focused fieldset': {
                                      borderColor: '#ef5f14', // Custom focus border color (removes blue)
                                      borderWidth: '1px',
                                    },
                                  },
                                }}
                                endAdornment={null} // Removed empty endAdornment
                              />
                            </FormControl>
                          ))}
                        </Box>

                        <FormControl sx={{ my: 1, width: '100%' }} variant="outlined">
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

                        <FormControl sx={{ my: 1, mt: 2, width: '100%' }} variant="outlined">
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
                        <Popper
                          open={open}
                          anchorEl={anchorEl}
                          placement="right-start"
                          style={{ zIndex: 1, marginLeft: 10 }}>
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

                        <p className="text-gray-500 mt-4 text-center text-sm font-normal font-['Clear Sans'] leading-normal">
                          This password will unlock your Kalp Wallet only on this device.
                        </p>
                      </div>
                    </div>
                    <p className="my-5 mt-6 text-center text-gray-500 text-sm font-normal font-['Clear Sans'] leading-normal">
                      By proceeding, you agree to Kalp Wallet's V{' '}
                      <a
                        href="https://www.kalp.digital/KalpWalletTerms"
                        target="_blank"
                        style={{ color: '#EF5F14', textDecoration: 'underline' }}
                        className="font-normal leading-6">
                        Terms and Conditions
                      </a>
                    </p>

                    <button
                      type="submit"
                      disabled={!Object.values(passwordCriteria).every(Boolean)}
                      style={{
                        background: 'linear-gradient(to right, #EF5F14, #E88947)',
                      }}
                      className="flex h-14 mt-4 items-center w-full justify-center rounded-full px-3 py-1.5 text-center text-base font-bold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                      {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Password'}
                    </button>
                  </form>
                </Box>
              </div>
            </div>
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
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
  };
};

const mapDispatchToProps = {
  setPassword,
  setConfirmSeedPhrase,
  setCertsAndAddress,
  setSeedPhrase,
};

export default connect(mapStateToProps, mapDispatchToProps)(ForgotPassword);
