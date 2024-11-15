import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { addDapp, setIsLoggedIn } from '@src/Action/passwordAction';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { Alert, Box, Skeleton } from '@mui/material';
import { Warning } from '@mui/icons-material';
import moment from 'moment';
import { DefaultTokenIcon } from './assets/transactions-list';

interface Props {
  addDapp: (name: string, icon: string, url: string, connectedTime: string) => void;
}

const ConnectDapp: React.FC<Props> = props => {
  const passwordRef = useRef();
  const navigate = useNavigate();
  const [walletData, setWalletData] = useState(null);
  const [dappIcon, setDappIcon] = useState('');
  const [dappName, setDappName] = useState('');
  const [dappToken, setDappToken] = useState('');
  const [dappURL, setDappURL] = useState('');
  const location = useLocation();

  // console.log('hello props', props);
  const gotoConnectingDapp = () => {
    // if (isAlreadyConnected) {
    //   return 'Already connected';
    // } else {
    props.addDapp(dappName, dappIcon, dappURL, moment().format('D MMMM YYYY'));
    navigate('/connecting-dapp', { state: walletData });
    // }
  };

  const permissions = [
    'Request transactions',
    'View account balance',
    // 'View activity',
    // 'View all accounts',
    // 'Change active account',
  ];
  useEffect(() => {
    const handleMessage = (request: any, sender: any, sendResponse: any) => {
      if (request.msg === 'connect_wallet') {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const isSignedUp = localStorage.getItem('isSignedUp');
        // Check if isLoggedIn is either null, undefined, or "false" (string form)
        if (isSignedUp === 'true') {
          if (!isLoggedIn || isLoggedIn === 'false') {
            navigate('/login', { state: { op: '/connect-dapp', requestData: request } });
          }
        }
        // Store the request data in the state variable
        setWalletData(request.data);
        // console.log('request.data', request.data);
        setDappIcon(request.data.dappIcon);
        setDappName(request.data.dappName);
        setDappToken(request.data.dappToken);
        setDappURL(request.data.dappURL);
      }
    };

    chrome.runtime.onMessage.addListener(handleMessage);

    // Cleanup the listener on component unmount
    return () => {
      chrome.runtime.onMessage.removeListener(handleMessage);
    };
  }, []);
  useEffect(() => {
    const requestData = location.state?.requestData;
    if (requestData) {
      setWalletData(requestData.data);
      // console.log('requestData.data', requestData.data);
      setDappIcon(requestData.data.dappIcon);
      setDappName(requestData.data.dappName);
      setDappToken(requestData.data.dappToken);
      setDappURL(requestData.data.dappURL);
    }
  }, [location.state]);

  // console.log('props network', props);
  const [skeletonLoading, setskeletonLoading] = useState(true);

  useEffect(() => {
    // Simulate skeletonloading state
    setTimeout(() => setskeletonLoading(false), 2000);
  }, []);

  return (
    <div
      className="py-5 flex flex-col"
      style={{ padding: '24px 15px', width: '22.5rem', height: '37rem', display: 'flex', flexDirection: 'column' }}>
      <div className="w-full bg-white flex flex-col items-center justify-center">
        <p className="text-lg font-bold">Approve Request</p>
        <p className="text-base font-bold">{dappName} wants to connect your wallet</p>
      </div>
      {skeletonLoading ? (
        <DappCardSkeleton />
      ) : (
        <div className="w-full bg-white flex justify-center flex-col items-center">
          <div className="w-full text-white py-4 justify-center flex items-center">
            {dappIcon.includes('localhost') ? (
              <div className="w-12 h-12">
                <DefaultTokenIcon className="w-12 h-12" />
              </div>
            ) : dappIcon ? (
              <img src={dappIcon} alt="Logo" style={{ width: '90%', height: 'auto' }} />
            ) : (
              <div className="w-12 h-12">
                <DefaultTokenIcon className="w-12 h-12" />
              </div>
            )}
          </div>
          <div className="w-4/5 flex flex-col items-center">
            <p>{dappName}</p>
            <p>{dappURL}</p>
          </div>
        </div>
      )}
      <div className="p-4">
        <p className="text-[#8e8f93] mb-2 font-semibold">This app would like to:</p>
        <ul>
          {permissions.map((permission, index) => (
            <li key={index} className="flex items-center mb-2">
              <CheckCircleOutlineOutlinedIcon sx={{ fontSize: 18 }} className="text-[#048f38] text-sm" />

              <p className="text-gray-800 text-sm clearsans ml-2">{permission}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-full p-4 clearsans">
        <Alert
          variant="outlined"
          severity="error"
          icon={<Warning fontSize="inherit" />}
          sx={{
            fontSize: '0.7rem',
            bgcolor: 'rgba(250,229,228,0.2)',
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          }}>
          Only Approve websites you trust.
        </Alert>
      </div>

      <Box sx={{ marginTop: 'auto', width: '100%' }}>
        <div className="flex mt-4 w-full">
          <button
            // onClick={gotoImportWallet}
            type="submit"
            className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm ring-1 ring-gray-900/10">
            Reject
          </button>
          <button
            onClick={gotoConnectingDapp}
            type="submit"
            style={{
              background: 'linear-gradient(to right, #EF5F14, #E88947)',
            }}
            className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            Approve
          </button>
        </div>
      </Box>
    </div>
  );
};

const DappCardSkeleton = () => {
  return (
    <div className="w-full bg-white flex justify-center flex-col items-center">
      {/* Skeleton for Image */}
      <div className="p-4 flex items-center">
        <Skeleton variant="circular" width={60} height={60} />
      </div>

      {/* Skeleton for Text */}
      <div className="w-4/5 flex flex-col items-center">
        <Skeleton variant="text" width="80%" height={25} />
        <Skeleton variant="text" width="80%" height={20} />
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    isSignedUp: state.passwordReducer.isSignedUp,
    enrollmentId: state.passwordReducer.enrollmentId,
    connectedDapps: state.passwordReducer.connectedDapps,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
  addDapp,
};

export default connect(mapStateToProps, mapDispatchToProps)(ConnectDapp);
