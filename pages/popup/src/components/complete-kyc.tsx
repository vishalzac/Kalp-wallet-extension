import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import kycImage from './../assets/kyc.jpeg';
import { Box } from '@mui/material';

const CompleteKYC: React.FC = props => {
  const navigate = useNavigate();
  const gotoKYCVerification = () => {
    navigate('/kyc-verification');
  };

  const skipKYC = () => {
    navigate('/home');
  };
  return (
    <>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Box className="flex justify-center">
            <img src={kycImage} alt="Logo" style={{ width: '90%', height: 'auto' }} />
          </Box>
          <p className="mt-4 text-center font-bold text-base">Way to Complete Your KYC</p>
          <p className="mt-3 text-center text-slate-400">Complete KYC to start using Kalp Wallet.</p>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <div>
            <button
              onClick={gotoKYCVerification}
              type="submit"
              style={{
                background: 'linear-gradient(to right, #EF5F14, #E88947)',
              }}
              className="flex w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Proceed to KYC
            </button>
          </div>
          <div className="mt-7">
            <button
              onClick={skipKYC}
              type="submit"
              className="flex w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm ring-1 ring-gray-900/10">
              Skip KYC
            </button>
          </div>
        </div>
      </div>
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
    enrollmentId: state.passwordReducer.enrollmentId,
  };
};

export default connect(mapStateToProps, null)(CompleteKYC);
