import { connect } from 'react-redux';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { resetState } from '@src/Action/passwordAction';
interface WalletSetupButtonsProps {
  gotoCreateWallet: () => void;
  gotoImportWallet: () => void;
}

const WalletSetupButtons: React.FC<WalletSetupButtonsProps> = ({ gotoCreateWallet, gotoImportWallet }) => {
  return (
    <>
      <p className="font-medium text-5xl text-gray-800">Wallet Setup</p>
      <div className="mt-10 w-9/12 flex flex-col items-center justify-center">
        <button
          onClick={gotoCreateWallet}
          type="submit"
          style={{
            background: 'linear-gradient(to right, #EF5F14, #E88947)',
          }}
          className="flex h-16 items-center w-5/6 justify-center rounded-full px-3 py-1.5 text-base font-bold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
          Create a new wallet
        </button>
        <button
          onClick={gotoImportWallet}
          type="submit"
          style={{
            background: '#E6E9EF',
          }}
          className="flex mt-7 h-16 items-center w-5/6 justify-center rounded-full px-3 py-1.5 text-base font-bold leading-6 text-black shadow-sm">
          Import wallet
        </button>
        <p className="mt-10 text-sm text-gray-500 text-center">
          By proceeding, you agree to Kalp Wallet’s{' '}
          <a
            href="https://www.kalp.digital/KalpWalletTerms"
            target="_blank"
            style={{ color: '#EF5F14', textDecoration: 'underline' }}
            className="leading-6">
            Terms and Conditions.
          </a>
        </p>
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
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    connectedDapps: state.passwordReducer.connectedDapps,
  };
};

const mapDispatchToProps = {
  resetState,
};

export default connect(mapStateToProps, mapDispatchToProps)(WalletSetupButtons);
