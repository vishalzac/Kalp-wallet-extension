import React, { useEffect, useState } from 'react';
import { Box, Button, TextField, Avatar } from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import giniLogo from './../assets/gini.png';
import { DefaultTokenIcon } from './assets/transactions-list';

interface Recent {
  address: string;
  nickName?: string;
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
interface Network {
  networkName: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  rpcURL: string;
  defaultTokenAddress: string;
}

interface SendTokenAmountProps {
  network: string;
  networks: Network[];
  tokens: Token[];
  certsAndKeys: Record<string, { certificate: string }>;
  enrollmentId: string;
  recents: Recent[];
}

const SendTokenAmount: React.FC<SendTokenAmountProps> = props => {
  const [recipientAddress, setRecipientAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [currentBalance, setCurrentBalance] = useState('');
  const [error, setError] = useState(false);
  const [recipientAddresserror, setRecipientAddresserror] = useState('');
  const [isRecipientSameAsEnrollment, setIsRecipientSameAsEnrollment] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedToken, setSelectedToken] = useState<Token>({
    enrollmentId: '',
    networkName: '',
    tokenName: '',
    numOfTokens: 0,
    currencyName: '',
    balance: 0,
    logo: '',
    tokenAddress: '',
    decimals: 0,
  });
  const [gasfee, setGasfee] = useState('');
  // console.log('props', props);
  useEffect(() => {
    const data = location.state;
    setSelectedToken(data.selectedToken);
    setRecipientAddress(data.recipientAddress);
    setCurrentBalance((data.selectedToken.balance / Math.pow(10, data.selectedToken.decimals || 0)).toFixed(8));
  }, [location.state]);

  useEffect(() => {
    const fetchGasFee = async () => {
      try {
        const data = location.state;

        const certificate = props.certsAndKeys[props.network]?.certificate;

        const network = props.networks.find(network => network.networkName === props.network);

        if (!network) {
          throw new Error('Network not found');
        }

        const message = {
          enrollmentID: props.enrollmentId,
          cert: certificate,
          channelName: network.channelName,
          chainCodeName: data.selectedToken.tokenAddress,
          transactionName: 'transfer',
          transactionParams: [],
        };

        const response = await fetch(`${network.rpcURL}/gas-estimate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(message),
        });
        const responseData = await response.json();
        // console.log('responseData', responseData);

        // Check if response contains the estimatedGasFees
        if (responseData.success && responseData.message.estimatedGasFees) {
          // Convert the gas fees from wei (or whatever smallest unit is used) to the standard value (ETH)
          const estimatedGasFeesInETH = parseFloat(responseData.message.estimatedGasFees) / Math.pow(10, 18);

          // Format it to 8 decimal places
          const formattedGasFees = estimatedGasFeesInETH.toFixed(8);

          // Optionally log or handle this gas fee
          // console.log('Estimated Gas Fees:', formattedGasFees);
          if (formattedGasFees > amount) {
            setError(true);
          }
          setGasfee(formattedGasFees);
        } else {
          console.error('Error: Invalid response or gas fees missing');
        }
      } catch (error) {
        console.error('Error fetching gas fees:', error);
      }
    };

    fetchGasFee();
  }, [location.state, props.network, props.networks, props.enrollmentId, props.certsAndKeys]);

  // console.log(selectedToken);
  const handleBackClick = () => {
    navigate('/send-token', { state: { selectedToken, recipientAddress } });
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

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setAmountError('');
    // Allow only numeric values
    if (!/^\d*\.?\d*$/.test(value)) {
      return;
    }

    // console.log('valllam', value, gasfee, amount, gasfee > amount);
    setAmount(value);

    // Check if amount exceeds current balance
    if (
      parseFloat(value) > parseFloat((selectedToken.balance / Math.pow(10, selectedToken.decimals || 0)).toFixed(8))
    ) {
      setError(true);
      setAmountError('Amount entered can not be more than current balance.');
    } else if (parseFloat(gasfee) > parseFloat(value)) {
      setError(true);
    } else {
      setError(false);
      setAmountError('');
    }
  };

  const handleMaxClick = () => {
    const isGiniToken = selectedToken.tokenName?.toLowerCase() === 'gini';
    const balanceAmount = selectedToken.balance / Math.pow(10, selectedToken.decimals || 0);
    const network = props.networks.find(network => network.networkName === props.network);

    // Check additional conditions
    const shouldSubtractGasFee =
      isGiniToken ||
      (network?.defaultTokenAddress === selectedToken.tokenAddress &&
        network?.networkName === props.network &&
        parseFloat(gasfee) > balanceAmount);

    const amount = shouldSubtractGasFee ? (balanceAmount - parseFloat(gasfee)).toFixed(8) : balanceAmount.toFixed(8);

    setAmount(amount);
    setError(false);
  };

  const [amountError, setAmountError] = useState('');

  const gotoConfirmationScreen = () => {
    if (!error && !isRecipientSameAsEnrollment) {
      navigate('/confirm-send-token', {
        state: {
          selectedToken,
          amount,
          recipientAddress,
          currentBalance,
        },
      });
    }
  };

  return (
    <Box
      className="relative"
      sx={{
        padding: '1.5rem',
        margin: 'auto',
        width: '22.5rem',
        height: '37rem',
        display: 'flex',
        flexDirection: 'column',
      }}>
      <Box className="flex items-center mb-4">
        <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
          <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
        </Button>
        <p className="text-base flex w-3/4 justify-center font-bold" style={{ color: '#1A202C' }}>
          Send
        </p>
      </Box>

      <p className="text-sm font-bold my-1 mb-2">Token Selected</p>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          border: '1px solid #E0E0E0',
          borderRadius: '8px',
          padding: '0.75rem',
          marginBottom: '0.25rem',
          maxWidth: '100%',
        }}>
        {selectedToken.tokenAddress === 'klp-6b616c70616363-cc' ? (
          // Show GINI logo if token is GINI
          <img src={giniLogo} alt={selectedToken.tokenAddress} className="w-12 h-12 mr-3" />
        ) : selectedToken.logo ? (
          // Show token logo if it's not an empty string
          <img src={selectedToken.logo} alt={selectedToken.tokenAddress} className="w-12 h-12 mr-3" />
        ) : (
          // Show DefaultIcon if no logo is provided
          <div className="w-12 h-12 mr-3">
            <DefaultTokenIcon className="w-12 h-12" />
          </div>
        )}
        {/* <Avatar alt="" sx={{ width: 35, height: 35, background: '#731FF5', marginRight: '0.75rem' }}>
          <PaidSharp />
        </Avatar> */}
        <p className="text-slate-800 text-base font-bold leading-tight">{selectedToken.tokenName}</p>
      </Box>
      <div className="text-[#767e93] text-sm font-light leading-[18px]">
        Balance : {Number((selectedToken.balance / Math.pow(10, 18)).toFixed(8))}
      </div>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Enter Amount"
        sx={{
          marginTop: '2rem',
          marginBottom: '1rem',
          '& .MuiOutlinedInput-root': {
            fontSize: '14px',
            borderRadius: '0.5rem',
          },
        }}
        InputProps={{
          sx: {
            fontSize: '0.875rem',
          },
          endAdornment: (
            <Button
              onClick={handleMaxClick}
              sx={{
                color: '#EF5F14',
                backgroundColor: '#FFEDE8',
                textTransform: 'none',
                height: '2rem',
                '&:hover': {
                  backgroundColor: '#FFEDE8',
                },
              }}>
              Max
            </Button>
          ),
        }}
        value={amount}
        onChange={handleAmountChange}
        error={error}
        helperText={amountError}
      />

      <Box sx={{ marginTop: 'auto', width: '100%' }}>
        <Button
          fullWidth
          onClick={gotoConfirmationScreen}
          disabled={!amount || error}
          className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          sx={{
            background:
              amount && !error
                ? 'linear-gradient(to right, #EF5F14, #E88947)'
                : 'linear-gradient(to right, #ccc, #ddd)',
            color: 'white',
            fontWeight: 'semibold',
            height: '3.5rem',
            borderRadius: '2rem',
            textTransform: 'none',
            '&:disabled': {
              background: 'linear-gradient(to right, #ccc, #ddd)',
            },
          }}>
          Send
        </Button>
      </Box>
    </Box>
  );
};

const mapStateToProps = (state: any) => {
  return {
    enrollmentId: state.passwordReducer.enrollmentId,
    recents: state.passwordReducer.recents,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    tokens: state.passwordReducer.tokens,
  };
};

export default connect(mapStateToProps, null)(SendTokenAmount);
