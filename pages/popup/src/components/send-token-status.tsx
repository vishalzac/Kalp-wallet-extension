import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Divider } from '@mui/material';
import moment from 'moment';
import { useLocation, useNavigate } from 'react-router-dom';
import { ContentCopy } from '@mui/icons-material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import {
  FailedContractBackground,
  PendingContractBackground,
  SuccessContractBackground,
} from './assets/brackground-assets';
import { Select, Space, message } from 'antd';
import { OrangeCopyIcon } from './assets/transactions-list';
import { setNetwork, updateTokenBalance } from '@src/Action/passwordAction';
import { evaluateTransaction } from 'kalp-wallet-ts';
import { connect } from 'react-redux';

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
  decimals: number;
}

interface Props {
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
}

const SendTokenStatus: React.FC<Props> = props => {
  const [page, setPage] = useState('');
  const [status, setStatus] = useState('');
  const [totalTokens, setTotalTokens] = useState('');
  const [networkFee, setNetworkFee] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [currencyName, setCurrencyName] = useState('');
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

  const trimValue = (value: string, startLength = 10, endLength = 10) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };
  const location = useLocation();
  const navigate = useNavigate();
  const gotoDashBoard = () => {
    if (page === 'transaction-list') {
      // console.log('page is :', page);
      navigate('/transactions'); // Navigate to the /about route
    } else if (page === 'confirm-send-token') {
      navigate('/home');
    }
    // navigate('/transactions'); // Navigate to the /about route
  };
  const [messageApi, contextHolder] = message.useMessage();
  const handleCopy = () => {
    navigator.clipboard.writeText(transactionId).then(() => {
      // console.log('Transaction ID copied to clipboard');
      messageApi.info('Transaction ID copied!');
    });
  };
  useEffect(() => {
    const data = location.state;
    // console.log(data);
    setPage(data.page);
    setStatus(data.status);
    setTotalTokens(data.totalTokens);
    setNetworkFee(data.networkFee);
    setTransactionId(data.transactionId);
    setFrom(data.from);
    setTo(data.to);
    setDate(data.createdTime);
    setCurrencyName(data.currencyName);
    const fetchBalanceForGini = async () => {
      try {
        let giniDecimals = 0;
        const GINIToken = props.tokens.find(
          token => token.tokenAddress === 'klp-6b616c70616363-cc' && props.network === token.networkName,
        );
        if (GINIToken) {
          giniDecimals = GINIToken.decimals;
          // console.log('GINI decimak', GINIToken.decimals);
          // setCurrentBalance(Number((GINIToken.balance / Math.pow(10, GINIToken.decimals)).toFixed(8)));
        }

        fetchBalanceForOtherTokens();
        const privateKeyString = props.pemPrivateKey;
        const certificate = props.certsAndKeys[props.network]?.certificate;

        const network = props.networks.find(network => network.networkName === props.network);

        if (!network) {
          throw new Error('Network not found');
        }

        const balance = await evaluateTransaction(
          network.networkName,
          network.rpcURL, // Assuming rpcURL corresponds to nglURL
          props.enrollmentId, // Enrollment ID
          privateKeyString, // Private key
          certificate, // Certificate
          network.channelName, // Channel name
          'klp-6b616c70616363-cc', // Token contract address
          'balanceOf', // Function name to get balance
          [props.enrollmentId], // Parameters for 'balanceOf'
        );
        props.updateTokenBalance('klp-6b616c70616363-cc', balance, props.network);
        // console.log('Gas decimals:', giniDecimals);

        const formattedBalance = Number((balance / Math.pow(10, giniDecimals || 0)).toFixed(8));
        // setCurrentBalance(formattedBalance);

        // gotoSendToken(formattedBalance);
      } catch (error) {
        // console.error('Error fetching balance:', error);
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
                // console.log(`Error fetching balance for ${token.tokenAddress}: ${e.message}`);
                // return { tokenName: token.tokenName, balance: 0 }; // Fallback to 0 if error occurs
              }
            }
          });

          const results = Promise.all(promises);
        };

        fetchTokenBalances();
      } catch (error) {
        console.error('Error fetching gas fees:', error);
      }
    };
    fetchBalanceForGini();
  }, []);

  const renderStatusIcon = () => {
    switch (status) {
      case 'confirmed':
        return (
          <svg width="121" height="120" viewBox="0 0 121 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle opacity="0.4" cx="60.5" cy="60" r="60" fill="#E0FFEA" />
            <circle opacity="0.6" cx="60.5005" cy="59.6587" r="47.0455" fill="#C7F0C9" />
            <circle cx="60.8427" cy="60.0009" r="37.1591" fill="url(#paint0_linear_6408_27333)" />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M75.1211 48.0633C75.9029 48.6295 76.0735 49.7167 75.5022 50.4915L59.4754 70.5235C58.4982 71.8488 56.543 71.9597 55.4196 70.7536L45.6232 60.2351C44.9664 59.5299 45.0108 58.4306 45.7223 57.7796C46.4338 57.1287 47.543 57.1727 48.1997 57.8779L57.2732 67.62L72.6711 48.441C73.2424 47.6662 74.3393 47.4971 75.1211 48.0633Z"
              fill="white"
            />
            <defs>
              <linearGradient
                id="paint0_linear_6408_27333"
                x1="23.6836"
                y1="97.16"
                x2="79.0215"
                y2="10.6944"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#1BA14A" />
                <stop offset="0.64" stop-color="#53B650" />
                <stop offset="1" stop-color="#A6D55A" />
              </linearGradient>
            </defs>
          </svg>
        );
      case 'pending':
        return (
          <svg width="121" height="120" viewBox="0 0 121 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle opacity="0.4" cx="60.5" cy="60" r="60" fill="#E0FFEA" />
            <circle opacity="0.6" cx="60.5005" cy="59.6587" r="47.0455" fill="#C7F0C9" />
            <circle cx="60.8427" cy="60.0009" r="37.1591" fill="url(#paint0_linear_6408_27333)" />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M75.1211 48.0633C75.9029 48.6295 76.0735 49.7167 75.5022 50.4915L59.4754 70.5235C58.4982 71.8488 56.543 71.9597 55.4196 70.7536L45.6232 60.2351C44.9664 59.5299 45.0108 58.4306 45.7223 57.7796C46.4338 57.1287 47.543 57.1727 48.1997 57.8779L57.2732 67.62L72.6711 48.441C73.2424 47.6662 74.3393 47.4971 75.1211 48.0633Z"
              fill="white"
            />
            <defs>
              <linearGradient
                id="paint0_linear_6408_27333"
                x1="23.6836"
                y1="97.16"
                x2="79.0215"
                y2="10.6944"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#1BA14A" />
                <stop offset="0.64" stop-color="#53B650" />
                <stop offset="1" stop-color="#A6D55A" />
              </linearGradient>
            </defs>
          </svg>
        );
      case 'failed':
        return (
          <svg width="121" height="120" viewBox="0 0 121 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle opacity="0.1" cx="60.5" cy="60" r="60" fill="#FFC6C1" />
            <circle opacity="0.1" cx="60.5005" cy="59.6587" r="47.0455" fill="#D13A2F" />
            <circle cx="60.8407" cy="60.0009" r="37.1591" fill="url(#paint0_linear_6408_27359)" />
            <path
              d="M60.9998 64.6665C60.6701 64.6665 60.3479 64.7642 60.0738 64.9474C59.7997 65.1305 59.5861 65.3908 59.46 65.6953C59.3338 65.9999 59.3008 66.335 59.3651 66.6583C59.4294 66.9816 59.5882 67.2786 59.8213 67.5116C60.0544 67.7447 60.3513 67.9035 60.6746 67.9678C60.9979 68.0321 61.333 67.9991 61.6376 67.8729C61.9421 67.7468 62.2024 67.5332 62.3856 67.2591C62.5687 66.985 62.6664 66.6628 62.6664 66.3331C62.6664 65.8911 62.4909 65.4672 62.1783 65.1546C61.8657 64.8421 61.4418 64.6665 60.9998 64.6665ZM78.7831 67.1165L65.3664 43.7831C64.9328 43.0057 64.2994 42.3581 63.5318 41.9072C62.7641 41.4564 61.89 41.2188 60.9998 41.2188C60.1095 41.2188 59.2354 41.4564 58.4678 41.9072C57.7001 42.3581 57.0668 43.0057 56.6331 43.7831L43.2998 67.1165C42.8511 67.8732 42.61 68.7348 42.6009 69.6145C42.5917 70.4942 42.8148 71.3607 43.2476 72.1266C43.6804 72.8924 44.3076 73.5306 45.0659 73.9765C45.8242 74.4225 46.6868 74.6605 47.5664 74.6665H74.4331C75.3199 74.6752 76.193 74.4479 76.963 74.008C77.7329 73.568 78.372 72.9312 78.8148 72.1628C79.2575 71.3945 79.4878 70.5221 79.4823 69.6354C79.4767 68.7486 79.2354 67.8792 78.7831 67.1165ZM75.8998 70.4498C75.7537 70.7097 75.5406 70.9257 75.2826 71.0752C75.0246 71.2247 74.7313 71.3023 74.4331 71.2998H47.5664C47.2683 71.3023 46.9749 71.2247 46.717 71.0752C46.459 70.9257 46.2459 70.7097 46.0998 70.4498C45.9535 70.1964 45.8765 69.909 45.8765 69.6165C45.8765 69.3239 45.9535 69.0365 46.0998 68.7831L59.4331 45.4498C59.573 45.1768 59.7855 44.9477 60.0472 44.7877C60.3089 44.6277 60.6097 44.5431 60.9164 44.5431C61.2232 44.5431 61.524 44.6277 61.7857 44.7877C62.0474 44.9477 62.2599 45.1768 62.3998 45.4498L75.8164 68.7831C75.9818 69.0329 76.0768 69.3225 76.0915 69.6217C76.1061 69.9209 76.0399 70.2184 75.8998 70.4831V70.4498ZM60.9998 51.3331C60.5578 51.3331 60.1338 51.5087 59.8213 51.8213C59.5087 52.1339 59.3331 52.5578 59.3331 52.9998V59.6665C59.3331 60.1085 59.5087 60.5324 59.8213 60.845C60.1338 61.1575 60.5578 61.3331 60.9998 61.3331C61.4418 61.3331 61.8657 61.1575 62.1783 60.845C62.4909 60.5324 62.6664 60.1085 62.6664 59.6665V52.9998C62.6664 52.5578 62.4909 52.1339 62.1783 51.8213C61.8657 51.5087 61.4418 51.3331 60.9998 51.3331Z"
              fill="white"
            />
            <defs>
              <linearGradient
                id="paint0_linear_6408_27359"
                x1="23.6816"
                y1="97.16"
                x2="79.0196"
                y2="10.6944"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#D13A2F" />
                <stop offset="0.64" stop-color="#C73D32" />
                <stop offset="1" stop-color="#EC734D" />
              </linearGradient>
            </defs>
          </svg>
        );
      default:
        return null;
    }
  };
  return (
    <>
      <div className="relative flex justify-center" style={{ width: '22.5rem', height: '37rem' }}>
        {/* Background Layer */}
        {contextHolder}
        {status === 'confirmed' ? (
          <SuccessContractBackground className="absolute inset-0" />
        ) : status === 'pending' ? (
          <PendingContractBackground className="absolute inset-0" />
        ) : (
          <FailedContractBackground className="absolute inset-0" />
        )}

        {/* Content Layer */}
        <div
          className="clearsans flex flex-col relative"
          style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
          <Box className="flex items-center mb-4">
            <Button onClick={gotoDashBoard} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
              <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
            </Button>
            <p className="text-base font-bold" style={{ color: '#1A202C' }}>
              Back
            </p>
          </Box>

          <div className="clearsans flex flex-col items-center">
            {renderStatusIcon()}
            <p
              className={`text-center text-lg font-medium leading-normal ${status === 'confirmed' ? 'text-[#0cab7c]' : status === 'pending' ? 'text-[#ffa500]' : 'text-[#ff0000]'}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </p>
            <Card
              variant="outlined"
              className="text-sm mt-3 w-full rounded-2xl"
              style={{ maxWidth: 400, padding: '10px', borderRadius: '0.75rem' }}>
              <CardContent>
                <div className="flex w-full justify-between">
                  <p className="text-black text-base font-normal" color="textSecondary">
                    Total Tokens
                  </p>
                  <p className="text-slate-800 text-lg font-medium" color="textSecondary">
                    {totalTokens} {currencyName}
                  </p>
                </div>
                <div className="flex w-full justify-between">
                  <p className="text-[#767e93] text-base font-normal">Network Fee</p>
                  <p className="text-right text-[#767e93] text-base font-normal">
                    {networkFee} {currencyName}
                  </p>
                </div>

                <Divider style={{ margin: '16px 0' }} />
                <div className="flex w-full justify-between mb-5">
                  <p className="text-[#767e93] text-sm font-normal">From</p>
                  <p className="text-right text-slate-800 text-sm font-normal">{trimValue(from)}</p>
                </div>
                <div className="flex w-full justify-between mb-5">
                  <p className="text-[#767e93] text-sm font-normal">To</p>
                  <p className="text-right text-slate-800 text-sm font-normal">{trimValue(to)}</p>
                </div>
                <div className="flex w-full justify-between mb-5">
                  <p className="text-[#767e93] text-sm font-normal">Date & Time</p>
                  <p className="text-right text-slate-800 text-sm font-normal">{date}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p className="text-[#767e93] text-sm font-normal">Transaction ID</p>
                  {/* <ContentCopy
                onClick={() => navigator.clipboard.writeText(transactionId)}
                style={{ cursor: 'pointer', color: '#fe763f', fontSize: '20px' }}
              /> */}
                  <div
                    onClick={handleCopy}
                    className="cursor-pointer hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:bg-gray-100 active:bg-gray-700 active:shadow-[0_4px_12px_rgba(0,0,0,0.9)] transition-all duration-300 rounded">
                    <OrangeCopyIcon />
                  </div>
                </div>
                <p
                  style={{
                    wordBreak: 'break-all',
                    display: '-webkit-box',
                    WebkitLineClamp: 1,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    marginTop: '0.2rem',
                  }}>
                  {transactionId}
                </p>
              </CardContent>
            </Card>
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
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    connectedDapps: state.passwordReducer.connectedDapps,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    createCSRKey: state.passwordReducer.createCSRKey,
    pemPrivateKey: state.passwordReducer.pemPrivateKey,
    tokens: state.passwordReducer.tokens,
    notificationLastId: state.passwordReducer.notificationLastId,
  };
};

const mapDispatchToProps = {
  setNetwork,
  updateTokenBalance,
};

export default connect(mapStateToProps, mapDispatchToProps)(SendTokenStatus);
