import React, { useEffect, useState } from 'react';
import { CircularProgress, Box, Typography } from '@mui/material'; // MUI components for loader and text
import logoImage from './../assets/Logo-MaiLabs2.png'; // Import the logo image
import loader from './../assets/loader.gif'; // Import the logo image
import { connect } from 'react-redux';
import { updateTokenBalance, updateTokenDecimals } from '@src/Action/passwordAction';
import { useNavigate } from 'react-router-dom';
import { evaluateTransaction } from 'kalp-wallet-ts';

interface Network {
  networkName: string;
  rpcURL: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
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
}

interface LoadingProps {
  network: string;
  isLoggedIn: boolean;
  isKYCed: boolean;
  enrollmentId: string;
  networks: Network[];
  tokens: Token[];
  notificationLastId: string;
  certsAndKeys: Record<string, { certificate: string }>;
  pemPrivateKey: string;
  updateTokenBalance: (tokenAddress: string, balance: number, networkName: string) => void;
  updateTokenDecimals: (tokenAddress: string, decimals: number, networkName: string) => void;
}

const LoadingScreen: React.FC<LoadingProps> = props => {
  const [currentBalance, setCurrentBalance] = useState(0);
  const navigate = useNavigate();
  console.log('props', props);
  const [decimals, setDecimals] = useState(0);
  useEffect(() => {
    const fetchDecimals = async () => {
      try {
        const privateKeyString = props.pemPrivateKey;
        const certificate = props.certsAndKeys[props.network]?.certificate;

        const network = props.networks.find(network => network.networkName === props.network);

        if (!network) {
          throw new Error('Network not found');
        }

        // Call the async function evaluateTransaction
        const getDecimals = await evaluateTransaction(
          network.networkName,
          network.rpcURL, // Assuming rpcURL is equivalent to nglURL
          props.enrollmentId,
          privateKeyString,
          certificate,
          network.channelName,
          'klp-6b616c70616363-cc',
          'Decimals',
          [],
        );

        props.updateTokenDecimals('klp-6b616c70616363-cc', getDecimals, props.network);
        // Handle the gas fee result (you might want to store it in a state variable)
        console.log('Gas fees:', getDecimals);
        setDecimals(getDecimals); // If you need to store the gas fee in a state
        return getDecimals;
      } catch (error) {
        console.error('Error fetching gas fees:', error);
      }
    };
    const fetchBalanceForGini = async () => {
      try {
        const giniDecimals = await fetchDecimals();
        fetchBalanceForOtherTokens();
        const url =
          props.network === 'Kalp Stagenet'
            ? 'https://stg-kalp-faucet.p2eppl.com/faucet/getbalance'
            : 'https://faucet-test.kalp.network/faucet/getbalance';

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            enrollmentId: props.enrollmentId,
          }),
        });
        const data = await response.json();
        props.updateTokenBalance('klp-6b616c70616363-cc', data.balance, props.network);
        console.log('Gas decimals:', giniDecimals);

        const formattedBalance = Number((data.balance / Math.pow(10, giniDecimals || 0)).toFixed(8));
        setCurrentBalance(formattedBalance);

        gotoSendToken(formattedBalance);
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };

    const fetchBalanceForOtherTokens = async () => {
      try {
        const fetchTokenBalances = async () => {
          const privateKeyString = props.pemPrivateKey;
          const certificate = props.certsAndKeys[props.network]?.certificate;

          const network = props.networks.find(network => network.networkName === props.network);

          if (!network) {
            throw new Error('Network not found');
          }

          const promises = props.tokens.map(async (token: Token) => {
            if (token.tokenAddress !== 'klp-6b616c70616363-cc') {
              try {
                const balance = await evaluateTransaction(
                  network.networkName,
                  network.rpcURL, // Assuming rpcURL corresponds to nglURL
                  props.enrollmentId, // Enrollment ID
                  privateKeyString, // Private key
                  certificate, // Certificate
                  network.channelName, // Channel name
                  token.tokenAddress, // Token contract address
                  'balanceOf', // Function name to get balance
                  [props.enrollmentId], // Parameters for 'balanceOf'
                );
                props.updateTokenBalance(token.tokenAddress, balance, props.network);

                return { tokenAddress: token.tokenAddress, balance }; // Return token name and balance
              } catch (e: any) {
                console.log(`Error fetching balance for ${token.tokenAddress}: ${e.message}`);
                // return { tokenName: token.tokenName, balance: 0 }; // Fallback to 0 if error occurs
              }
            }
          });

          const results = Promise.all(promises);
        };

        fetchTokenBalances();
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };

    fetchBalanceForGini();
  }, [props.network]);
  const gotoSendToken = (formattedBalance: number) => {
    console.log('formateeted balance', formattedBalance);
    navigate('/home', { state: { currentBalance: formattedBalance, decimals } }); // Pass selected token details
  };
  return (
    <Box
      className="clearsans flex justify-center items-center"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        backgroundColor: '#fff',
        boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)',
        padding: '20px',
        width: '100%', // Optionally restrict width for smaller devices
        maxWidth: '400px', // Maximum width to control how large the card gets
        margin: '0 auto', // Center it horizontally
      }}>
      {/* Container for loader and logo */}
      <Box
        sx={{
          position: 'relative',
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '35rem',
        }}>
        <img
          src={loader} // Replace with the path to your GIF
          alt="Loading"
          style={{
            width: '100%', // Make the image fill the parent container
            height: 'auto', // Preserve aspect ratio
          }}
        />

        {/* Logo inside the loader */}
        <Box
          sx={{
            position: 'absolute',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
          }}>
          <img
            src={logoImage} // Using the imported logo image
            alt="MaiLabs Logo"
            style={{ width: '6rem', height: '6rem' }} // Adjust size as needed
          />
        </Box>
      </Box>

      {/* Loading text */}
      <p className="text-2xl font-normal text-[#ce5210]">Loading...</p>
    </Box>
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
    network: state.passwordReducer.network,
    connectedDapps: state.passwordReducer.connectedDapps,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    createCSRKey: state.passwordReducer.createCSRKey,
    tokens: state.passwordReducer.tokens,
    pemPrivateKey: state.passwordReducer.pemPrivateKey,
    notificationLastId: state.passwordReducer.notificationLastId,
  };
};

const mapDispatchToProps = {
  updateTokenBalance,
  updateTokenDecimals,
};

export default connect(mapStateToProps, mapDispatchToProps)(LoadingScreen);
