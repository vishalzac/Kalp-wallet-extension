import React from 'react';
import SignupStepper from './stepper';
import clapImage from './../assets/a3250555d7f00d9589a462acc4c00776.jpeg';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Congratulations: React.FC = () => {
  const navigate = useNavigate();
  const gotoKYCComplete = () => {
    navigate('/complete-kyc'); // Navigate to the /about route
  };
  return (
    <>
      <SignupStepper activeStep={3} />
      <Box className="flex justify-center mt-8">
        <img src={clapImage} alt="Logo" style={{ width: '90%', height: 'auto' }} />
      </Box>

      <p className="mt-7 font-bold text-base">Congratulations</p>
      <Box className="flex justify-center">
        <p className="mt-3 text-sm text-justify text-slate-400">
          Your wallet is safe and secure! Just don't forget, the key to your wallet's safety is your seed phrase, and
          it's all up to you to keep it protected.
        </p>
      </Box>
      <Box className="flex justify-center">
        <p className="mt-3 text-sm text-justify text-slate-400">
          If you misplace it, Kalp Wallet can't help you get it back. You can always find your seed phrase in the
          "Settings" under "Security & Privacy." Keep it safe!
        </p>
      </Box>

      <div className="mt-7">
        <button
          onClick={gotoKYCComplete}
          type="submit"
          style={{
            background: 'linear-gradient(to right, #EF5F14, #E88947)',
          }}
          className="flex w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
          Done
        </button>
      </div>
    </>
  );
};

export default Congratulations;
