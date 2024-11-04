import React from 'react';
import clapImage from './../../assets/clap.jpeg';
import { Box, IconButton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import NavBar from './nav';
import pinScreen from './../../assets/pin.png';
import { MoreVert, MoreVertOutlined, PushPinOutlined } from '@mui/icons-material';

const Congratulations: React.FC = () => {
  const navigate = useNavigate();
  const gotoDashBoard = () => {
    chrome.runtime.sendMessage({
      type: 'ACCOUNT_UP',
      data: true,
    });
    navigate('/loading-screen'); // Navigate to the /about route
  };
  return (
    <div className="flex flex-col">
      <NavBar />
      <div className="flex items-center h-full justify-center bg-gray-100">
        <div className="flex w-full h-full bg-white">
          <div className="flex-1 basis-7/12 flex flex-col justify-center p-8" style={{ backgroundColor: '#FBF5F1' }}>
            <div className="w-3/4 mx-auto">
              <Box className="flex items-start mb-7">
                <img src={logoImage} alt="Logo" style={{ width: '50px' }} />
                <p className="basis-3/4 text-5xl text-gray-800 ml-2">KALP WALLET</p>
              </Box>
              <p className="mb-2 text-sm text-gray-600">
                Regulated by Design: The Permissioned Multi-Chain Ecosystem Revolution
              </p>
              <p className="text-6xl font-normal text-gray-800">
                HELPING <span className="font-bold">THE WORLD TRUST</span> WEB3
              </p>
            </div>
          </div>

          <div className={`flex-1 basis-5/12 flex flex-col p-8`}>
            <div className="mt-6">
              <Box className="flex justify-center mb-2">
                <img src={clapImage} alt="Logo" style={{ width: '40%' }} />
              </Box>
              <div className="flex flex-col justify-center items-center">
                <div className="mt-1 w-7/12">
                  <p className="mt-7 font-bold text-xl">Congratulations</p>
                  <Box className="flex justify-center">
                    <p className="mt-3 text-[#767e93] leading-6 text-sm font-normal text-justify">
                      Your wallet is safe and secure! Just don't forget, the key to your wallet's safety is your seed
                      phrase, and it's all up to you to keep it protected.
                    </p>
                  </Box>
                  <Box className="flex justify-center">
                    <p className="mt-4 text-[#767e93] leading-6 text-sm font-normal text-justify">
                      If you misplace it, Kalp Wallet can't help you get it back. You can always find your seed phrase
                      in the "Settings" under "View Seed Phrase" Keep it safe!
                    </p>
                  </Box>
                </div>

                <div className="mt-7 w-1/2">
                  <button
                    onClick={gotoDashBoard}
                    type="submit"
                    style={{
                      background: 'linear-gradient(to right, #EF5F14, #E88947)',
                    }}
                    className="flex w-full justify-center items-center rounded-full h-16 px-3 py-1.5 text-center text-white text-base font-bold leading-normal shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    Done
                  </button>
                </div>
                <div className="text-center w-7/12 text-slate-800 text-sm font-normal leading-normal mt-12">
                  Click at the top right of your browser and pin Kalp Wallet for easy access.
                </div>
                <img className="mt-3" src={pinScreen} />

                <div className="flex justify-between items-center p-4 mt-5 w-1/2">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Congratulations;
