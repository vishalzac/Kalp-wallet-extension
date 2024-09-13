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
      <div className="mt-10">
        <div>
          <button
            onClick={gotoCreateWallet}
            type="submit"
            style={{
              background: 'linear-gradient(to right, #EF5F14, #E88947)',
            }}
            className="flex h-12 items-center w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            Create a new wallet
          </button>
        </div>
        <div className="mt-7">
          <button
            onClick={gotoImportWallet}
            type="submit"
            className="flex h-12 items-center w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm ring-1 ring-gray-900/10">
            Import wallet
          </button>
        </div>
        <p className="mt-10 text-xs text-gray-500">
          By proceeding, you agree to Kalp Wallet’s{' '}
          <a
            href="https://www.kalp.digital/KalpWalletTerms"
            target="_blank"
            style={{ color: '#EF5F14' }}
            className="font-semibold leading-6">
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
