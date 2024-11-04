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
  Skeleton,
  CircularProgress,
} from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { ArrowBackIos, PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { addRecent, addSmartContractTransaction, addTransaction } from '@src/Action/passwordAction';
import { Global } from '@emotion/react';
import { VisibilityPassword, VisibilityOffPassword } from './assets/transactions-list';
import { evaluateTransaction, submitTransaction } from 'kalp-wallet-ts';
import boyImage from './../assets/boy.png';

const drawerBleeding = 0;
import { Buffer } from 'buffer';
import { decryptText, encryptText } from '@src/utils/encryption';

interface Network {
  networkName: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  rpcURL: string;
  defaultTokenAddress: string;
}

interface Props {
  password: string;
  enrollmentId: string;
  pemPrivateKey: string;
  network: string;
  networks: Network[];
  certsAndKeys: Record<string, { certificate: string }>;
  addRecent: (address: string, nickName: string, icon: string) => void;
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
    currencyName: string,
    network: string,
  ) => void;
}

interface Token {
  enrollmentId: string;
  networkName: string;
  tokenName: string;
  numOfTokens: number;
  currencyName: string;
  balance: number;
  logo: string;
  tokenAddress: string;
  decimals: number;
}

const ConfirmSendToken: React.FC<Props> = props => {
  // State to manage the recipient address and amount
  const [recipientAddress, setRecipientAddress] = useState('');
  const location = useLocation();
  const [amount, setAmount] = useState('');
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const [gasfee, setGasfee] = useState('');
  const [skeletonGasLoading, setskeletonGasLoading] = useState(true);
  const [selectedToken, setSelectedToken] = useState<Token>({
    enrollmentId: '',
    networkName: '',
    tokenName: '',
    numOfTokens: 0,
    currencyName: '',
    balance: 0,
    logo: '',
    decimals: 0,
    tokenAddress: '',
  });

  useEffect(() => {
    const fetchGasFee = async () => {
      try {
        const data = location.state;

        if (data) {
          setRecipientAddress(data.recipientAddress);
          setSelectedToken(data.selectedToken);

          // Convert the amount from string to a number, multiply by 10^18, and set it back as string

          setAmount(data.amount);
        }

        console.log('selected tokn jnajdn', selectedToken, data);
        const privateKeyString = props.pemPrivateKey;
        const certificate = props.certsAndKeys[props.network]?.certificate;

        const network = props.networks.find(network => network.networkName === props.network);

        if (!network) {
          throw new Error('Network not found');
        }

        if (data.selectedToken.tokenAddress === 'klp-6b616c70616363-cc') {
          // Call the async function evaluateTransaction
          const getGasFee = await evaluateTransaction(
            network.networkName,
            network.rpcURL, // Assuming rpcURL is equivalent to nglURL
            props.enrollmentId,
            privateKeyString,
            certificate,
            network.channelName,
            'klp-6b616c70616363-cc',
            'GetGasFees',
            [],
          );
          console.log('Gas fees:', getGasFee);
          const formattedFees = (getGasFee / Math.pow(10, data.selectedToken.decimals)).toFixed(8);
          setskeletonGasLoading(false);
          handleAmountChange(formattedFees, data.amount, data.currentBalance);

          setGasfee(formattedFees); // If you need to store the gas fee in a state
        } else {
          const message = {
            enrollmentID: props.enrollmentId,
            cert: certificate,
            channelName: network.channelName,
            chainCodeName: data.selectedToken.tokenAddress,
            transactionName: 'GetGasFees',
            transactionParams: [],
          };

          const response = await fetch(`${network.rpcURL}/gas-estimate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(message),
          });
          const responseData = await response.json();
          console.log('responseData', responseData);

          // Check if response contains the estimatedGasFees
          if (responseData.success && responseData.estimatedGasFees) {
            // Convert the gas fees from wei (or whatever smallest unit is used) to the standard value (ETH)
            const estimatedGasFeesInETH = parseFloat(responseData.estimatedGasFees) / Math.pow(10, 18);

            // Format it to 8 decimal places
            const formattedGasFees = estimatedGasFeesInETH.toFixed(8);

            // Optionally log or handle this gas fee
            console.log('Estimated Gas Fees:', formattedGasFees);
            handleAmountChange(formattedGasFees, data.amount, data.currentBalance);
            // Set the state with formatted gas fees
            setskeletonGasLoading(false); // Assuming you have loading states
            setGasfee(formattedGasFees); // Assuming setGasfee is your state setter
          } else {
            console.error('Error: Invalid response or gas fees missing');
          }
        }
        // Handle the gas fee result (you might want to store it in a state variable)
      } catch (error) {
        console.error('Error fetching gas fees:', error);
      }
    };

    fetchGasFee();
  }, [location.state, props.network, props.networks, props.enrollmentId, props.pemPrivateKey, props.certsAndKeys]);

  const gotoHome = () => {
    navigate('/send-token-amount');
  };
  const handleBackClick = () => {
    navigate('/send-token-amount'); // Navigate back to the previous page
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
    const [loading, setLoading] = useState<boolean>(false);

    const handleBlur = () => {
      setAnchorEl(null);
    };
    const handleCurrentPasswordChange = (event: any) => {
      const newPassword = event.target.value;
      setCurrentPassword(newPassword);
    };

    console.log('props from send', props);
    const [error, setError] = useState('');

    const handleClickShowCurrentPassword = () => setShowCurrentPassword(!showCurrentPassword);
    const SendTokens = async () => {
      let transactionRes: any;

      if (decryptText(props.password) !== currentPassword) {
        setError('Incorrect Password');
        return;
      }
      setLoading(true);
      try {
        const privateKeyString = props.pemPrivateKey;
        const certificate = props.certsAndKeys[props.network]?.certificate;

        const network = props.networks.find((network: Network) => network.networkName === props.network);

        if (!network) {
          throw new Error('Network not found');
        }

        // const numericAmount = parseFloat(amount) * Math.pow(10, 18);
        let numericAmount = '0';

        if (selectedToken.tokenAddress === network.defaultTokenAddress) {
          numericAmount = (
            BigInt(parseFloat(amount) * 10 ** selectedToken.decimals) +
            BigInt(parseFloat(gasfee) * 10 ** selectedToken.decimals)
          ).toString();
        } else {
          numericAmount = BigInt(parseFloat(amount) * 10 ** selectedToken.decimals).toString();
        }
        const makeTransaction = await submitTransaction(
          network.networkName,
          network.rpcURL, // Assuming rpcURL is equivalent to nglURL
          props.enrollmentId,
          privateKeyString,
          certificate,
          network.channelName,
          selectedToken.tokenAddress,
          'transfer',
          [recipientAddress, numericAmount],
        );

        console.log('make transaction', makeTransaction);
        props.addTransaction(
          moment().format(),
          selectedToken.tokenName,
          props.enrollmentId,
          recipientAddress,
          '',
          'confirmed',
          amount,
          makeTransaction,
          gasfee,
          selectedToken.currencyName,
          props.network,
        );
        transactionRes = {
          selectedToken,
          status: 'confirmed',
          totalTokens: amount,
          networkFee: gasfee,
          from: props.enrollmentId,
          to: recipientAddress,
          createdTime: moment().format('MMMM D, h:mm A'),
          transactionId: makeTransaction,
          currencyName: selectedToken.currencyName,
          page: 'confirm-send-token',
        };
      } catch (error: any) {
        const pattern = /The Token with Id '[^']+' is already minted\./;

        const match = error.message.match(pattern);

        if (match) {
          const errorMessage = match[0] || 'Transaction failed. Please try again.';
          setError(errorMessage);

          console.error('Transaction error catch', error.message);
        } else {
          console.error('Transaction error catch', error.message);
        }

        props.addTransaction(
          moment().format(),
          selectedToken.tokenName,
          props.enrollmentId,
          recipientAddress,
          '',
          'failed',
          amount,
          'Not Generated',
          gasfee,
          selectedToken.currencyName,
          props.network,
        );
        transactionRes = {
          selectedToken,
          status: 'failed',
          totalTokens: amount,
          networkFee: gasfee,
          from: props.enrollmentId,
          to: recipientAddress,
          createdTime: moment().format('MMMM D, h:mm A'),
          transactionId: 'Not Generated',
          currencyName: selectedToken.currencyName,
          page: 'confirm-send-token',
        };
      } finally {
        props.addRecent(recipientAddress, '', '');
        setTimeout(() => {
          setLoading(false);
          navigate('/send-tokens', {
            state: transactionRes,
          });
        }, 2000);
      }
    };
    return (
      <div className="py-4 text-center">
        <h2 className="text-slate-800 text-lg font-bold Clearsans">Enter your login password</h2>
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
        {error && (
          <p className="flex justify-center font-bold" style={{ color: 'red' }}>
            {error}
          </p>
        )}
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
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Send'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const [errorMsg, setErrorMsg] = useState('');

  // Function to handle amount input change
  const handleAmountChange = (gasfee: any, amount: any, currentBalance: any) => {
    console.log('ghe,ml,m', gasfee, amount, currentBalance);
    // Check if the total (amount to send + gas fees) exceeds the current balance
    if (parseFloat(amount) + parseFloat(gasfee) >= currentBalance) {
      setErrorMsg('Insufficient balance. Amount to send plus gas fees exceeds your current balance.');
    } else {
      setErrorMsg(''); // Clear the error message
    }
  };

  return (
    <>
      <Box
        className="clearsans"
        sx={{
          padding: '1.5rem',
          margin: 'auto',
          width: '22.5rem',
          height: '37rem',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto', // Enables vertical scroll
          maxHeight: '100%', // Takes up available height within parent Box
        }}>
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
                fontSize: '0.825rem',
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
              src={boyImage} // Replace with the actual logo URL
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
                fontSize: '0.825rem',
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

            <p className="text-slate-800 w-7/12 text-lg font-medium word-break break-all">
              {amount} {selectedToken.currencyName}
            </p>
          </div>

          <div className="flex justify-between w-full">
            <p className="ext-[#767e93] text-base font-normal">Network Fee</p>

            {skeletonGasLoading ? (
              <Skeleton variant="text" width="60%" height={35} />
            ) : (
              <p className="text-[#767e93] w-7/12 text-lg font-medium word-break break-all">{Number(gasfee)} Gini</p>
            )}
          </div>
        </Box>
        {errorMsg && <div className="error-message bg-red-100 text-red-600 p-2 rounded-md">{errorMsg}</div>}
        <Box sx={{ marginTop: 'auto', width: '100%' }}>
          <div className="flex mt-4 w-full justify-between">
            <button
              type="submit"
              onClick={gotoHome}
              className="flex w-1/2 mr-4 items-center h-14 ring-1 ring-gray-900/10 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Cancel
            </button>
            <button
              type="submit"
              onClick={toggleDrawer(true)}
              disabled={!(recipientAddress && amount && gasfee)}
              style={{
                background:
                  recipientAddress && amount && gasfee
                    ? 'linear-gradient(to right, #EF5F14, #E88947)'
                    : 'linear-gradient(to right, #ccc, #ddd)', // Gray gradient when disabled
              }}
              className="flex w-1/2 items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Send Tokens
            </button>
          </div>
        </Box>
      </Box>

      <Global
        styles={{
          '.MuiDrawer-root > .MuiPaper-root': {
            padding: '1rem',
            paddingBottom: '1.5rem',
            overflow: 'visible',
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            fontFamily: 'Clearsans, sans-serif',
          },
          h3: { fontFamily: 'Clearsans, sans-serif' },
          label: { fontFamily: 'Clearsans, sans-serif' },
          '.MuiSelect-root': { fontFamily: 'Clearsans, sans-serif' },
          '.MuiMenuItem-root': { fontFamily: 'Clearsans, sans-serif' },
          '.MuiPaper-root': { fontFamily: 'Clearsans, sans-serif' },
          body: { fontFamily: 'Clearsans, sans-serif' },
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
        ModalProps={{ keepMounted: true }}>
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
    isSignedUp: state.passwordReducer.isSignedUp,
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    pemPrivateKey: state.passwordReducer.pemPrivateKey,
    pemPublicKey: state.passwordReducer.pemPublicKey,
  };
};

const mapDispatchToProps = {
  addSmartContractTransaction,
  addTransaction,
  addRecent,
};
export default connect(mapStateToProps, mapDispatchToProps)(ConfirmSendToken);
