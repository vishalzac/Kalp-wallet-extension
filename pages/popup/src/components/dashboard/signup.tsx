import React, { useEffect, useState } from 'react';
import { Button, Link, Box } from '@mui/material';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import { useLocation, useNavigate } from 'react-router-dom';
import WalletSetupButtons from './wallet-setup';
import CreatePassword from './create-wallet';
import ImportWallet from './import-wallet';
import NavBar from './nav';
import { Studio } from '../assets/pin-wallet';

const WalletSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // const gotoCreateWallet = () => {
  //   navigate('/dash/create-wallet'); // Navigate to the /about route
  // };
  useEffect(() => {
    if (location.state && location.state.op) {
      const { op } = location.state;
      setCurrentComponent(op);
    }
  }, [location.state]);
  const [currentComponent, setCurrentComponent] = useState('createNewWallet');

  const gotoCreateWallet = () => {
    setCurrentComponent('createPassword');
  };
  const gotoImportWallet = () => {
    setCurrentComponent('importWallet');
  };
  return (
    <div className="h-screen flex flex-col">
      <NavBar />

      <div
        className={`flex items-center ${currentComponent !== 'importWallet' ? 'h-full' : ''} justify-center bg-gray-100`}>
        <div className={`flex w-full ${currentComponent !== 'importWallet' ? 'h-full' : ''} bg-white`}>
          <div className="flex-1 basis-7/12 flex flex-col justify-center p-8" style={{ backgroundColor: '#FBF5F1' }}>
            <div className="w-3/4 mx-auto h-[50rem] flex flex-col justify-center">
              <Box className="flex items-start mb-7">
                <img src={logoImage} alt="Logo" style={{ width: '50px' }} />
                <p className="basis-3/4 text-5xl text-gray-800 ml-2">KALP DLT</p>
              </Box>
              <p className="mb-1 text-sm text-gray-600">
                Regulated by Design: The Permissioned Multi-Chain Ecosystem Revolution
              </p>
              <p className="text-6xl font-normal text-gray-800">
                HELPING <span className="font-bold">THE WORLD TRUST</span> WEB3
              </p>
            </div>
            <Box sx={{ marginTop: 'auto', width: '75%', mx: 'auto' }}>
              <div className="flex items-center w-full justify-start">
                <h2 className="text-xs leading-tight text-black mr-2">Powered by</h2>
                <Studio />
              </div>
            </Box>
          </div>

          <div
            className={`flex-1 basis-5/12 flex flex-col p-8 ${currentComponent !== 'createPassword' ? 'justify-center items-center' : ''}`}>
            {currentComponent === 'createNewWallet' && (
              <WalletSetupButtons gotoCreateWallet={gotoCreateWallet} gotoImportWallet={gotoImportWallet} />
            )}
            {currentComponent === 'importWallet' && <ImportWallet />}
            {currentComponent === 'createPassword' && <CreatePassword />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletSetup;
