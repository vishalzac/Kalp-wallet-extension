import React, { useEffect, useState } from 'react';
import { Select, Space, message } from 'antd';
import { IconButton, Box, Card, Avatar } from '@mui/material';
import profileImage from './../assets/profile.png';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom';
import { connect, useDispatch } from 'react-redux';
import { resetAppState } from '@src/Action/passwordAction';
import { OrangeCopyIcon } from './assets/transactions-list';
import QRCode from 'react-qr-code';
interface UserProfileProps {
  enrollmentId: string;
  network: string;
}
const UserProfile: React.FC<UserProfileProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();
  const [enrollmentID, setEnrollmentID] = useState(props.enrollmentId);
  const [messageApi, contextHolder] = message.useMessage();
  const handleCopy = () => {
    navigator.clipboard.writeText(enrollmentID).then(() => {
      console.log('Public address copied to clipboard');
      messageApi.info('Public address copied!');
    });
  };
  const handleBackClick = () => {
    navigate('/ProfileSidebar'); // Navigate back to the previous page
  };

  const qrValue = JSON.stringify({ enrollmentId: props.enrollmentId, network: props.network });

  const removeWallet = () => {
    dispatch(resetAppState());
    localStorage.clear();
    chrome.runtime.sendMessage({ type: 'CLEAR_STORAGE' }, response => {
      if (response.success) {
        console.log('Background storage cleared.');
        chrome.runtime.reload();
      } else {
        console.error('Failed to clear background storage.');
      }
    });
  };
  const trimValue = (value: string, startLength = 14, endLength = 7) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };

  const gotoViewSeedPhrase = () => {
    navigate('/view-seedphrase');
  };

  const gotoConnectedDapps = () => {
    navigate('/connected-dapps');
  };

  const openNetworksTab = () => {
    chrome.runtime.sendMessage({
      type: 'NETWORKS_TAB',
      data: true,
    });
  };
  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      {contextHolder}
      <div className="flex items-center w-full mb-4">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="text-slate-800 text-lg clearsans-bold leading-tight flex justify-center w-3/4">Profile</p>
      </div>

      <div className="flex flex-col w-full relative">
        <Box className="flex justify-center absolute z-10">
          <Avatar
            alt="Remy Sharp"
            src={profileImage}
            sx={{ width: '40%', height: 'auto' }}
            className="cursor-pointer hover:outline hover:outline-2 hover:outline-gray-500 w-2/5 h-auto"
          />
        </Box>
        <Card variant="outlined" style={{ borderRadius: '0.5rem' }} sx={{ position: 'relative', top: '30%' }}>
          <div className="flex justify-center mt-10">
            <div className="px-3 py-3 bg-[#ef5f14]/5 rounded-lg justify-start items-center gap-1.5 inline-flex">
              <div className="w-2.5 h-2.5 bg-[#f44336] rounded-full"></div>
              <div className="text-black text-xs font-normal font-['Clear Sans'] capitalize leading-4">Test Net</div>
            </div>
          </div>
          {/* Send Button */}
          <Box className="flex items-center cursor-pointer Clearsans gap-[8.88px] justify-center p-6 w-full">
            <div className="w-36 h-36">
              {/* QRCode component replacing the image */}
              <QRCode
                size={200} // Same size as the placeholder image
                style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                value={qrValue} // Pass your desired value here
                viewBox={`0 0 200 200`}
              />
            </div>
          </Box>
          <div className="flex justify-center w-full my-2.5 mb-4">
            <div className="w-11/12 h-11 flex justify-between py-3.5 px-6 bg-[#e6e9ef] rounded-[30px] items-center">
              <div className="text-slate-800 text-xs font-medium">{trimValue(props.enrollmentId)}</div>
              <div
                onClick={handleCopy}
                className="cursor-pointer hover:shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:bg-gray-100 active:bg-gray-700 active:shadow-[0_4px_12px_rgba(0,0,0,0.9)] transition-all duration-300 rounded">
                <OrangeCopyIcon />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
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

export default connect(mapStateToProps, null)(UserProfile);
