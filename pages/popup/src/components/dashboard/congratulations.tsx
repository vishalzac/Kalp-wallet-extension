import React from 'react';
import clapImage from './../../assets/clap.jpeg';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import NavBar from './nav';

const Congratulations: React.FC = () => {
  const navigate = useNavigate();
  const gotoDashBoard = () => {
    chrome.runtime.sendMessage({
      type: 'ACCOUNT_UP',
      data: true,
    });
    navigate('/dash/pin-wallet'); // Navigate to the /about route
  };
  return (
    <div className="h-screen flex flex-col">
      <NavBar />
      <div className="flex items-center h-full justify-center bg-gray-100">
        <div className="flex w-full h-full bg-white">
          <div className="flex-1 basis-7/12 flex flex-col justify-center p-8" style={{ backgroundColor: '#FBF5F1' }}>
            <div className="w-3/4 mx-auto">
              <Box className="flex items-start mb-7">
                <img src={logoImage} alt="Logo" style={{ width: '50px' }} />
                <p className="basis-3/4 text-5xl text-gray-800 ml-2">KALP DLT</p>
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
            <div className="mt-10">
              <Box className="flex justify-center mb-4">
                <img src={clapImage} alt="Logo" style={{ width: '50%' }} />
              </Box>
              <div className="flex flex-col justify-center items-center">
                <div className="mt-7 w-2/3">
                  <p className="mt-7 font-bold text-xl">Congratulations</p>
                  <Box className="flex justify-center">
                    <p className="mt-3 text-sm leading-6 text-start text-slate-400">
                      Your wallet is safe and secure! Just don't forget, the key to your wallet's safety is your seed
                      phrase, and it's all up to you to keep it protected.
                    </p>
                  </Box>
                  <Box className="flex justify-center">
                    <p className="mt-4 text-sm leading-6 text-start text-slate-400">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Congratulations;
