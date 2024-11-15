import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { addDapp, addSmartContractTransaction, setIsLoggedIn } from '@src/Action/passwordAction';
import { Alert, Avatar, Box, Card, CardContent, CircularProgress, IconButton, Skeleton } from '@mui/material';
import profileImage from './../assets/profile.png';
// import { Tabs } from '@mui/base/Tabs';
// import { TabsList } from '@mui/base/TabsList';
// import { TabPanel } from '@mui/base/TabPanel';
// import { Tab } from '@mui/base/Tab';
import { Buffer } from 'buffer';
import { ContentCopy } from '@mui/icons-material';
import { message } from 'antd';
import { Network, submitTransaction, evaluateTransaction } from 'kalp-wallet-ts';
import moment from 'moment';
import { DefaultTokenIcon } from './assets/transactions-list';
interface TabRootSlotProps {
  selected?: boolean;
  disabled?: boolean;
}
// Define the types
interface ErrorMessage {
  message: {
    error: string;
  };
  status: number;
  success: boolean;
}

interface TransactionResult {
  status: string;
  contractName: string;
  payloadHash: string;
  transactionId: string;
  createdTime: string;
}

interface Network {
  networkName: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
  rpcURL: string;
}

interface CreateTransactionProps {
  status: string;
  contractName: string;
  payloadHash: string;
  transactionId: string;
  enrollmentId: string;
  pemPrivateKey: string;
  network: string;
  networks: Network[];
  certsAndKeys: Record<string, { certificate: string }>;
  addSmartContractTransaction: (
    date: string,
    contractName: string,
    status: string,
    payloadHash: string,
    transactionId: string,
    network: string,
  ) => void;
  dappToken: string;
}

const CreateTransaction: React.FC<CreateTransactionProps> = props => {
  const passwordRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [walletData, setWalletData] = useState<any>(null);
  const [dappIcon, setDappIcon] = useState<string>('');
  const [dappName, setDappName] = useState<string>('');
  const [dappToken, setDappToken] = useState<string>('');
  const [dappURL, setDappURL] = useState<string>('');
  const [gasFees, setGasFees] = useState<string>('');
  const [channelName, setChannelName] = useState<string>('');
  const [chainCodeName, setChainCodeName] = useState<string>('');
  const [transactionName, setTransactionName] = useState<string>('');
  const [transactionParams, setTransactionParams] = useState<string>('');
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [cert, setCert] = useState<string>('');

  const fetchGasFees = async (methodArgs: string[]) => {
    try {
      const response = await fetch('http://localhost:4000/gas-fees/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          enrollmentID: props.enrollmentId,
          cert,
          channelName: methodArgs[0],
          chainCodeName: methodArgs[1],
          transactionName: methodArgs[2],
          transactionParams: methodArgs[3],
        }),
      });

      const data = await response.json();
      setGasFees(data.estimatedGasFees); // Assuming the API response has a field called 'estimatedGasFees'
    } catch (error) {
      console.error('Error fetching gas fees:', error);
    }
  };

  async function performActionsAndClose() {
    try {
      chrome.runtime.sendMessage({ action: 'closePopup' }, response => {
        if (response.success) {
          // console.log('Popup closed successfully.');
        } else {
          console.error('Failed to close the popup.');
        }
      });
    } catch (error) {
      console.error('Error performing actions:', error);
    }
  }

  const rejectTransaction = () => {
    performActionsAndClose();
  };

  const extractErrorMessage = (errorString: string): ErrorMessage | null => {
    const regex = /({\"message\":\{\"error\":.*?\"success\":false\})/;
    const match = errorString.match(regex);

    if (match && match[1]) {
      try {
        const errorMessage = JSON.parse(match[1]) as ErrorMessage;
        return errorMessage;
      } catch (error) {
        console.error('Failed to parse JSON:', error);
        return null;
      }
    } else {
      console.error('No matching JSON message found');
      return null;
    }
  };

  const submit = async () => {
    setLoading(true);
    setError(''); // Clear any previous errors
    let transactionRes: TransactionResult;
    try {
      const privateKeyString = props.pemPrivateKey;

      const network = props.networks.find((network: Network) => network.networkName === props.network);

      if (!network) {
        throw new Error('Network not found');
      }

      const makeTransaction = await submitTransaction(
        network.networkName,
        network.rpcURL, // Assuming rpcURL is equivalent to nglURL
        props.enrollmentId,
        privateKeyString,
        cert,
        channelName,
        chainCodeName,
        transactionName,
        transactionParams,
      );

      transactionRes = {
        status: 'confirmed',
        contractName: chainCodeName,
        payloadHash: Buffer.from(JSON.stringify(makeTransaction), 'utf8').toString('hex'),
        transactionId: makeTransaction,
        createdTime: moment().format(),
      };

      chrome.runtime.sendMessage({
        type: `TRANSACTION_ID:${dappToken}`,
        message: {
          transactionId: makeTransaction,
          error: '',
        },
      });

      props.addSmartContractTransaction(
        moment().format(),
        chainCodeName,
        'confirmed',
        transactionRes.payloadHash,
        makeTransaction,
        props.network,
      );
    } catch (error: any) {
      const pattern = /The Token with Id '[^']+' is already minted\./;

      const match = error.message.match(pattern);

      if (match) {
        const errorMessage = match[0] || 'Transaction failed. Please try again.';
        setError(errorMessage);
        chrome.runtime.sendMessage({
          type: `TRANSACTION_ID:${dappToken}`,
          message: {
            transactionId: '',
            error: `${error}`,
          },
        });
        console.error('Transaction error catch', error.message);
      } else {
        console.error('Transaction error catch', error.message);
      }

      transactionRes = {
        status: 'failed',
        contractName: chainCodeName,
        payloadHash: Buffer.from(JSON.stringify(extractErrorMessage(error.message)), 'utf8').toString('hex'),
        transactionId: 'Not Generated',
        createdTime: moment().format(),
      };

      chrome.runtime.sendMessage({
        type: `TRANSACTION_ID:${dappToken}`,
        message: {
          transactionId: '',
          error: `${JSON.stringify(extractErrorMessage(error.message))}`,
        },
      });

      props.addSmartContractTransaction(
        moment().format(),
        chainCodeName,
        'failed',
        transactionRes.payloadHash,
        'Not Generated',
        props.network,
      );
    } finally {
      setTimeout(() => {
        setLoading(false);
        navigate('/transaction-result', { state: transactionRes });
        setTimeout(() => {
          performActionsAndClose();
        }, 1000);
      }, 2000);
    }
  };

  const payloadToHex = (transactionParams: any) => {
    // Convert payload to a JSON string if it's an object
    const payload = {
      channelName,
      transactionName,
      transactionParams,
    };

    const jsonString = JSON.stringify(payload);

    // Convert the string to a Buffer and then to a hex string
    const hexString = Buffer.from(jsonString, 'utf8').toString('hex');

    return hexString;
  };

  const trimValue = (value: string, startLength = 10, endLength = 10) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };

  const setringData = async (
    channelName1: string,
    chainCodeName1: string,
    transactionNamebalance: number,
    transactionParams: any,
  ) => {
    try {
      const certificate = props.certsAndKeys[props.network]?.certificate;
      setCert(certificate || '');

      const enrollmentID = props.enrollmentId;
      const privateKeyString = props.pemPrivateKey;
      const network = props.networks.find((network: Network) => network.networkName === props.network);

      if (!network) {
        throw new Error('Network not found');
      }

      const balance1 = await evaluateTransaction(
        network.networkName,
        network.rpcURL, // Assuming rpcURL is equivalent to nglURL
        enrollmentID,
        privateKeyString,
        certificate,
        channelName1,
        chainCodeName1,
        transactionNamebalance,
        transactionParams,
      );
      // console.log(`evaluateTransactionBalance is:${balance1}`, balance1);
      return balance1;
    } catch (error: any) {
      // console.log(error.message);
    }
  };
  const [selectedTab, setSelectedTab] = useState(1);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    // console.log('props transaction', props);
    const certificate = props.certsAndKeys[props.network]?.certificate;
    setCert(certificate);
    // console.log('certificate', certificate);
    const handleMessage = (request: any, sender: any, sendResponse: any) => {
      if (request.msg === 'write_transaction') {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const isSignedUp = localStorage.getItem('isSignedUp');

        if (isSignedUp === 'true') {
          if (!isLoggedIn || isLoggedIn === 'false') {
            navigate('/login', { state: { op: '/create-transaction', requestData: request } });
          }
        }
        setWalletData(request.data);
        setDappIcon(request.data.dappIcon);
        setDappName(request.data.dappName);
        setDappToken(request.data.dappToken);
        setDappURL(request.data.dappURL);
        setChainCodeName(request.data.methodArgs[1]);
        setChannelName(request.data.methodArgs[0]);
        setTransactionName(request.data.methodArgs[2]);
        setTransactionParams(request.data.methodArgs[3]);
        fetchGasFees(request.data.methodArgs);
      } else if (request.msg === `read_transaction`) {
        // console.log(`Listening to READ_TRANSACTION_BACKGROUND`);
        let transactionType = request.data;
        // console.log(`TransactionType: ${JSON.stringify(transactionType)}`, transactionType.methodArgs[0]);

        // Extract the first element from methodArgs array
        const channelName1 = transactionType.methodArgs[0];
        const chainCodeName1 = transactionType.methodArgs[1];
        const transactionNameBalance = transactionType.methodArgs[2];
        const transactionParams = transactionType.methodArgs[3];

        const run = async () => {
          const balance = await setringData(channelName1, chainCodeName1, transactionNameBalance, transactionParams);
          console.log(`setringData :${balance}`);
          sendResponse?.(balance);
          performActionsAndClose();
        };
        run();
        return true;
      }
    };

    chrome.runtime.onMessage.addListener(handleMessage);

    return () => {
      chrome.runtime.onMessage.removeListener(handleMessage);
    };
  }, []);
  const location = useLocation();
  useEffect(() => {
    const requestData = location.state?.requestData;

    if (requestData) {
      if (requestData?.msg === 'write_transaction') {
        setWalletData(requestData.data);
        setDappIcon(requestData.data.dappIcon);
        setDappName(requestData.data.dappName);
        setDappToken(requestData.data.dappToken);
        setDappURL(requestData.data.dappURL);
        setChainCodeName(requestData.data.methodArgs[1]);
        setChannelName(requestData.data.methodArgs[0]);
        setTransactionName(requestData.data.methodArgs[2]);
        setTransactionParams(requestData.data.methodArgs[3]);
        fetchGasFees(requestData.data.methodArgs);
      } else if (requestData?.msg === 'read_transaction') {
        // console.log(`Listening to READ_TRANSACTION_BACKGROUND`);
        let transactionType = requestData.data;
        // console.log(`TransactionType: ${JSON.stringify(transactionType)}`, transactionType.methodArgs[0]);

        const channelName1 = transactionType.methodArgs[0];
        const chainCodeName1 = transactionType.methodArgs[1];
        const transactionNameBalance = transactionType.methodArgs[2];
        const transactionParams = transactionType.methodArgs[3];

        const run = async () => {
          const balance = await setringData(channelName1, chainCodeName1, transactionNameBalance, transactionParams);
          // console.log(`setringData :${balance}`);
          performActionsAndClose();
        };
        run();
      }
    }
  }, [location.state]);

  const handleCopy = (text: any) => {
    navigator.clipboard.writeText(text).then(() => {
      messageApi.open({
        type: 'success',
        content: 'Details copied',
      });
    });
  };

  // console.log('props network', props);
  const [skeletonLoading, setskeletonLoading] = useState(true);
  const [skeletonGasLoading, setskeletonGasLoading] = useState(true);

  useEffect(() => {
    // Simulate skeletonloading state
    setTimeout(() => setskeletonLoading(false), 2000);
  }, []);
  const [gasfee, setGasfee] = useState('');

  useEffect(() => {
    const fetchGasFee = async () => {
      try {
        const privateKeyString = props.pemPrivateKey;
        const certificate = props.certsAndKeys[props.network]?.certificate;

        const network = props.networks.find(network => network.networkName === props.network);

        if (!network) {
          throw new Error('Network not found');
        }

        const message = {
          enrollmentID: props.enrollmentId,
          cert: certificate,
          channelName: network.channelName,
          chainCodeName: 'klp-6b616c70616363-cc',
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

          // Set the state with formatted gas fees
          setskeletonGasLoading(false); // Assuming you have loading states
          setGasfee(formattedGasFees); // Assuming setGasfee is your state setter
        } else {
          console.error('Error: Invalid response or gas fees missing');
        }
      } catch (error) {
        console.error('Error fetching gas fees:', error);
      }
    };

    fetchGasFee();
  }, [props.network, props.networks, props.enrollmentId, props.pemPrivateKey, props.certsAndKeys]);

  return (
    <>
      <div
        id="transaction-container"
        className="h-full max-h-full w-full pt-5 bg-white overflow-y-auto"
        style={{ maxHeight: 'calc(100vh - 100px)', overflowY: 'auto', padding: '1rem 0.5rem' }} // Ensure scroll when enlarged
      >
        {contextHolder}
        <div className="w-full bg-white flex justify-center">
          <p className="text-slate-800 text-lg font-bold">Signing Request</p>
        </div>

        <div className="p-4">
          <p className="mb-2 text-slate-800 text-base font-normal">Account</p>

          <Card variant="outlined" className="mt-4 w-full p-2" style={{ borderRadius: '0.5rem' }}>
            <div className="flex items-center">
              <Avatar alt="Remy Sharp" src={profileImage} sx={{ width: 56, height: 56 }} />

              <div className="flex-1 w-full ml-2">
                <p className="text-slate-800 text-base font-normal truncate">Account 1</p>
                <p className="text-[#767e93] text-[0.825rem] font-normal leading-normal truncate">
                  ({trimValue(props.enrollmentId)})
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <div className="w-full font-sans text-sm">
            <div className="w-full px-4 py-1 text-xs text-gray-500 clearsans flex justify-between">
              <p className="text-[#767e93] text-base font-normal">Origin:</p>
              {/* Truncate dappURL to a maximum of 15 characters, followed by "..." if it exceeds the limit */}
              {skeletonLoading ? (
                <DappCardSkeleton />
              ) : (
                <div className="w-full bg-white flex items-center">
                  <div className="w-full flex justify-end items-center">
                    <p className="text-right text-slate-800 text-base font-normal mr-2">
                      {dappURL.length > 15 ? `${dappURL.slice(0, 15)}...` : dappURL}
                    </p>
                    {dappIcon.includes('localhost') ? (
                      <div className="w-7 h-7">
                        <DefaultTokenIcon className="w-7 h-7" />
                      </div>
                    ) : dappIcon ? (
                      <img
                        src={dappIcon}
                        alt="Logo"
                        style={{ width: '25px', height: 'auto' }}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-7 h-7">
                        <DefaultTokenIcon className="w-7 h-7" />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="w-full px-4 py-1 text-xs text-gray-500 clearsans flex justify-between">
              <p className="text-[#767e93] text-base font-normal ">Network:</p>
              <p className="text-right text-slate-800 text-base font-normal">{props.network.toUpperCase()}</p>
            </div>
            <div className="w-full px-4 py-1 text-xs text-gray-500 clearsans flex justify-between">
              <p className="text-[#767e93] text-base font-normal ">Transaction fee:</p>
              {skeletonGasLoading ? (
                <DappCardSkeleton />
              ) : (
                <div className="w-full bg-white flex items-center">
                  <div className="w-full flex justify-end items-center">
                    <p className="text-right text-slate-800 text-base font-normal mr-2">{Number(gasfee)} GINI</p>
                    {dappIcon.includes('localhost') ? (
                      <div className="w-7 h-7">
                        <DefaultTokenIcon className="w-7 h-7" />
                      </div>
                    ) : dappIcon ? (
                      <img
                        src={dappIcon}
                        alt="Logo"
                        style={{ width: '25px', height: 'auto' }}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-7 h-7">
                        <DefaultTokenIcon className="w-7 h-7" />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="mt-4 px-4">
              <Card variant="outlined" className="p-2 rounded-lg w-full" style={{ borderRadius: '0.5rem' }}>
                <div className="w-full p-2 rounded-lg">
                  <div className="flex items-center">
                    <p
                      className="text-gray-900 font-bold overflow-hidden text-ellipsis Clearsans"
                      style={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 3, // Limits to 3 lines
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'normal',
                      }}>
                      <span className="text-[#767e93] text-base font-normal font-['Clear Sans']">
                        Transaction Payload
                      </span>{' '}
                      <span className="text-slate-800 text-xs font-normal">{payloadToHex(transactionParams)}</span>
                    </p>
                    <IconButton
                      onClick={() => handleCopy(payloadToHex(transactionParams))}
                      className="ml-2"
                      size="small"
                      style={{ color: 'gray' }}>
                      <ContentCopy fontSize="small" />
                    </IconButton>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Box sx={{ marginTop: 'auto', width: '100%' }}>
        <div className="flex mt-4 w-full px-4">
          <button
            onClick={rejectTransaction}
            type="submit"
            className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm ring-1 ring-gray-900/10">
            Cancel
          </button>
          <button
            onClick={submit}
            type="submit"
            style={{
              background: 'linear-gradient(to right, #EF5F14, #E88947)',
            }}
            className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign'}
          </button>
        </div>
      </Box>
    </>
  );
};

const DappCardSkeleton = () => {
  return (
    <div className="w-full bg-white flex items-center">
      {/* Skeleton for Image */}
      <div className="flex items-center justify-end w-full">
        <Skeleton variant="text" width="50%" height={25} sx={{ marginRight: '0.5rem' }} />
        <Skeleton variant="circular" width={25} height={25} />
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    enrollmentId: state.passwordReducer.enrollmentId,
    connectedDapps: state.passwordReducer.connectedDapps,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    pemPrivateKey: state.passwordReducer.pemPrivateKey,
    pemPublicKey: state.passwordReducer.pemPublicKey,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
  addDapp,
  addSmartContractTransaction,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateTransaction);
