import React, { useEffect, useState } from 'react';
import { Select, Space, message } from 'antd';
import { Box, Button, TextField, Avatar, SwipeableDrawer } from '@mui/material';
import profileImage from './../assets/profile.png';
import { connect } from 'react-redux';
import { PaidSharp } from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const drawerBleeding = 56;
import { Global } from '@emotion/react';
import QRCode from 'react-qr-code';
import { OrangeCopyIcon } from './assets/transactions-list';
interface ReceiveTokenProps {
  enrollmentId: string;
  network: string;
}
interface Token {
  enrollmentId: string;
  networkName: string;
  tokenName: string;
  numOfTokens: number;
  currencyName: string;
  balance: number;
  logo: string;
}
const ReceiveToken: React.FC<ReceiveTokenProps> = props => {
  const [network, setNetwork] = useState(props.network);
  const [enrollmentID, setEnrollmentID] = useState(props.enrollmentId);
  const [messageApi, contextHolder] = message.useMessage();
  const handleCopy = () => {
    navigator.clipboard.writeText(enrollmentID).then(() => {
      // console.log('Public address copied to clipboard');
      messageApi.info('Public address copied!');
    });
  };
  const [token, setToken] = useState<Token>({
    enrollmentId: '',
    networkName: '',
    tokenName: '',
    numOfTokens: 0,
    currencyName: '',
    balance: 0,
    logo: '',
  });
  const qrValue = JSON.stringify({ enrollmentId: props.enrollmentId, network: props.network });

  const navigate = useNavigate();
  const location = useLocation();

  //   useEffect(() => {
  //     const data = location.state;
  //     setEnrollmentID(data.enrollmentID);
  //     setToken(data.token);

  //   }, [location.state]);

  const handleBackClick = () => {
    navigate('/home');
  };

  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;
  const trimValue = (value: string, startLength = 14, endLength = 7) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };

  return (
    <>
      <Global
        styles={{
          '.MuiDrawer-root > .MuiPaper-root': {
            paddingTop: '0rem',
            paddingBottom: '1.5rem',
            overflow: 'visible',
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            fontFamily: 'Clearsans, sans-serif', // Add Clearsans font here
          },
          h3: {
            fontFamily: 'Clearsans, sans-serif', // Ensure headers use Clearsans
          },
          label: {
            fontFamily: 'Clearsans, sans-serif', // Ensure labels use Clearsans
          },
          '.MuiSelect-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to select inputs
          },
          '.MuiMenuItem-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to menu items
          },
          '.MuiPaper-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the drawer paper
          },
          body: {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the whole body
          },
        }}
      />
      <Box className="w-full h-[33rem]">
        {/* Grey Bar */}
        {contextHolder}
        <Box className="w-12 h-1.5 bg-[#afb4c0] rounded-[100px] mx-auto my-3"></Box>
        <div className="text-slate-800 text-lg font-bold font-['Clear Sans'] pt-3 pl-8">Receive</div>

        <div className="flex justify-center mt-4">
          <div className="px-3 py-3 bg-[#ef5f14]/5 rounded-lg justify-start items-center gap-1.5 inline-flex">
            <div className="w-2.5 h-2.5 bg-[#f44336] rounded-full"></div>
            <div className="text-black text-xs font-normal font-['Clear Sans'] capitalize leading-4">
              {props.network}
            </div>
          </div>
        </div>
        {/* Send Button */}
        <Box className="flex items-center cursor-pointer Clearsans gap-[8.88px] justify-center p-6 w-full">
          <div className="w-64 h-64">
            {/* QRCode component replacing the image */}
            <QRCode
              size={256} // Same size as the placeholder image
              style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
              value={qrValue} // Pass your desired value here
              viewBox={`0 0 256 256`}
            />
          </div>
        </Box>
        <div className="text-[#767e93] text-lg font-normal flex justify-center font-['Clear Sans']">
          Scan address to receive payment
        </div>
        <div className="flex justify-center w-full my-2.5">
          <div className="w-11/12 h-11 flex justify-between py-3.5 px-6 bg-[#e6e9ef] rounded-[30px] items-center">
            <div className="text-slate-800 text-xs font-normal font-['Clear Sans']">
              {trimValue(props.enrollmentId)}
            </div>
            <div
              onClick={handleCopy}
              className="cursor-pointer hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:bg-gray-100 active:bg-gray-700 active:shadow-[0_4px_12px_rgba(0,0,0,0.9)] transition-all duration-300 rounded">
              <OrangeCopyIcon />
            </div>
          </div>
        </div>
      </Box>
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
  };
};

export default connect(mapStateToProps, null)(ReceiveToken);
