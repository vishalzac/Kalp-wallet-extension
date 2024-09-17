import React from 'react';
import clapImage from './../../assets/congrats.jpeg';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import logoImage from './../../assets/b73f6b385374afcce606a9af455e8eca.png';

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
    <>
      <div className="flex items-center justify-center bg-gray-100">
        <div className="flex w-full h-screen bg-white">
          <div className="flex-1 basis-7/12 flex flex-col justify-center p-8" style={{ backgroundColor: '#FBF5F1' }}>
            <div className="w-3/4 mx-auto">
              <Box className="flex items-start mb-7">
                <img src={logoImage} alt="Logo" style={{ width: '10%' }} />
                <p className="basis-3/4 text-5xl text-gray-800">KALP DLT</p>
              </Box>
              <p className="mb-2 text-xs text-gray-600">
                Regulated by Design: The Permissioned Multi-Chain Ecosystem Revolution
              </p>
              <p className="text-5xl font-medium text-gray-800">
                HELPING <span className="font-bold">THE WORLD TRUST</span> WEB3
              </p>
            </div>
          </div>

          <div className={`flex-1 basis-5/12 flex flex-col p-8 justify-center items-center`}>
            <div className="mt-10">
              <Box className="flex justify-center mb-7">
                <img src={clapImage} alt="Logo" style={{ width: '50%' }} />
              </Box>
              <div className="flex flex-col justify-center items-center">
                <div className="mt-7 w-2/3">
                  <p className="mt-7 font-bold text-xl">Congratulations</p>
                  <Box className="flex justify-center">
                    <p className="mt-3 text-sm text-justify text-slate-400">
                      Your wallet is safe and secure! Just don't forget, the key to your wallet's safety is your seed
                      phrase, and it's all up to you to keep it protected.
                    </p>
                  </Box>
                  <Box className="flex justify-center">
                    <p className="mt-3 text-sm text-justify text-slate-400">
                      If you misplace it, Kalp Wallet can't help you get it back. You can always find your seed phrase
                      in the "Settings" under "Security & Privacy." Keep it safe!
                    </p>
                  </Box>
                </div>
                <p className="mt-5 text-xs text-gray-500 w-2/3">
                  <a
                    href="https://example.com/Learn-more"
                    target="_blank"
                    style={{ color: '#EF5F14' }}
                    className="font-semibold leading-6">
                    Learn More.
                  </a>
                </p>
                <div className="mt-7 w-1/2">
                  <button
                    onClick={gotoDashBoard}
                    type="submit"
                    style={{
                      background: 'linear-gradient(to right, #EF5F14, #E88947)',
                    }}
                    className="flex w-full justify-center items-center rounded-full h-12 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Congratulations;
