import React, { useEffect, useState } from 'react';
import { CircularProgress, Box, Typography } from '@mui/material'; // MUI components for loader and text
import logoImage from './../assets/Logo-MaiLabs2.png'; // Import the logo image
import loader from './../assets/loader.gif'; // Import the logo image
import { connect } from 'react-redux';
import { updateTokenBalance, updateTokenDecimals } from '@src/Action/passwordAction';
import { useNavigate } from 'react-router-dom';
import { evaluateTransaction } from 'kalp-wallet-ts';
import moment from 'moment';

interface Network {
  networkName: string;
  rpcURL: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  defaultTokenAddress: string;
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
  // console.log('props', props);
  const [decimals, setDecimals] = useState(0);
  useEffect(() => {
    // console.log('props in loading-screen', props, moment().format('YYYY-MM-DD HH:mm:ss.SSS'));
    const fetchBalanceForToken = async () => {
      props.networks.forEach(network => {
        // console.log('network', network);
        const privateKeyString = props.pemPrivateKey;
        const certificate = props.certsAndKeys[network.networkName]?.certificate;

        props.tokens.forEach(async token => {
          if (token.networkName === network.networkName) {
            // console.log('network with token', network, token);
            let decimals;
            try {
              decimals = await evaluateTransaction(
                network.networkName,
                network.rpcURL, // Assuming rpcURL is equivalent to nglURL
                props.enrollmentId,
                privateKeyString,
                certificate,
                network.channelName,
                token.tokenAddress,
                'Decimals',
                [],
              );
            } catch (error) {
              console.error(`Error fetching decimals for token ${token.tokenName}:`, error);
              decimals = 0; // Use fallback value of 0 if fetching decimals fails
            }
            props.updateTokenDecimals(token.tokenAddress, decimals, network.networkName);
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
            props.updateTokenBalance(token.tokenAddress, balance, network.networkName);
            const formattedBalance = Number((balance / Math.pow(10, decimals || 0)).toFixed(8));
            setCurrentBalance(formattedBalance);
            gotoSendToken(formattedBalance, decimals);
          }
        });
      });
    };

    fetchBalanceForToken();
  }, [props.network]);
  const gotoSendToken = (formattedBalance: number, decimals: number) => {
    // console.log('formateeted balance', formattedBalance, props);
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
