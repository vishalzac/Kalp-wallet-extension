import React from 'react';
import NavBar from './nav';
import { useNavigate } from 'react-router-dom';
import { Box, IconButton } from '@mui/material';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import pinScreen from './../../assets/pin.png';
import { MoreVert, MoreVertOutlined, PushPinOutlined } from '@mui/icons-material';

const ImportWalletSuccess: React.FC = () => {
  const navigate = useNavigate();

  const gotoDownloadWallet = () => {
    chrome.runtime.sendMessage({
      type: 'ACCOUNT_UP',
      data: true,
    });
    // navigate('/dash/download-wallet')
    navigate('/loading-screen');
  };

  return (
    <div className="h-screen">
      <NavBar />
      <div className="flex flex-col justify-center items-center mt-20">
        {/* circle */}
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

        <div className="text-center text-[#0cab7c] text-lg font-medium font-['Clear Sans Medium'] leading-normal mt-4">
          You have successfully imported wallet.
        </div>

        <div className="text-center text-slate-800 text-sm font-normal font-['Clear Sans'] leading-normal mt-2">
          Remember to keep your secret seed phrase safe!
        </div>

        <div className="px-5 py-3.5 bg-[#fbf5f1] rounded-[10px] flex-col justify-center items-center gap-2.5 flex mt-9">
          <div className="justify-start items-center gap-[19px] inline-flex">
            <div className="w-[227px] text-[#767e93] text-[0.825rem] font-normal font-['Clear Sans'] leading-5">
              To enable seamless dApp connections, Kalp Wallet is set to default.{' '}
            </div>
            <div className="w-12 h-6 relative">
              <div className="w-12 h-6 left-0 top-0 absolute bg-[#ef5f14] rounded-[60px]" />
              <div className="w-4 h-4 left-[28px] top-[4px] absolute bg-white rounded-full shadow" />
            </div>
          </div>
        </div>

        <button
          onClick={gotoDownloadWallet}
          className="w-80 h-14 py-4 bg-gradient-to-r from-[#ef5f14] to-[#e88947] rounded-full justify-center items-center gap-2.5 inline-flex mt-6">
          <div className="text-white text-base font-bold font-['Clear Sans'] leading-normal">Open Wallet</div>
        </button>

        <div className="text-center text-slate-800 text-sm font-normal leading-normal mt-12">
          Click at the top right of your browser and pin Kalp Wallet for easy access.
        </div>
        <img className="mt-3" src={pinScreen} />

        <div className="flex justify-between items-center p-4 mt-5 w-96">
          <div className="flex items-center space-x-2">
            {/* Replace with your actual logo */}
            <img src={logoImage} alt="Kalp Wallet Logo" className="w-6 h-6" />
            <span className="text-slate-800 text-lg font-medium">KALP Wallet</span>
          </div>

          {/* Right side: Pin Icon and More Options */}
          <div className="flex items-center space-x-2">
            {/* Pin Icon */}
            <IconButton className="bg-white shadow-md cursor-default" disabled>
              <PushPinOutlined className="text-gray-700" />
            </IconButton>

            {/* More Options Icon */}
            <IconButton className="cursor-default" disabled>
              <MoreVert fontSize="large" className="text-gray-500" />
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportWalletSuccess;
