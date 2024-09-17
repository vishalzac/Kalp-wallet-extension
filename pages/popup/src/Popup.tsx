import '@src/Popup.css';
import { useStorage, withErrorBoundary, withSuspense } from '@extension/shared';
import { exampleThemeStorage } from '@extension/storage';
import type { ComponentPropsWithoutRef } from 'react';
import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/login';
import ConfirmSeedphrase from './components/dashboard/confirm-seedphrase';
import Congratulations from './components/dashboard/congratulations';
import HomeDash from './components/dashboard/home';
import CompleteKyc from './components/complete-kyc';
import KycVerified from './components/kyc-verified';
import ConnectDapp from './components/connect-dapp';
import KycForm from './components/kyc-form';
import ConnectingDapp from './components/connecting-dapp';
import WalletSetup from './components/dashboard/signup';
import CreateWallet from './components/dashboard/create-wallet';
import SecureWallet from './components/dashboard/secure-wallet';
import ImportWallet from './components/dashboard/import-wallet';
import SendToken from './components/send_token';
import TransactionsList from './components/transactions-list';
import ConfirmationScreen from './components/confirmation-screen';
import CreateTransaction from './components/transaction';
import ProfileSidebar from './components/profile';
import Settings from './components/settings';
import AddNetworkForm from './components/dashboard/networks';
import ViewSeedphrase from './components/view-seedphrase';
import ConfirmSendToken from './components/confirm-send-token';
import SendTokenStatus from './components/send-token-status';
import AccountLoggedin from './components/dashboard/account-loggedin';
import PinWallet from './components/dashboard/pin-wallet';
import DashLogin from './components/dashboard/login';
import Home from './components/home';
import ConnectedDapps from './components/connected-dapps';
import ConnectedDappScreen from './components/connected-dapp-screen';
import DashProfile from './components/dashboard/dash-profile';

const Popup = () => {
  const theme = useStorage(exampleThemeStorage);
  const isLight = theme === 'light';
  const logo = isLight ? 'popup/logo_vertical.svg' : 'popup/logo_vertical_dark.svg';

  const injectContentScript = async () => {
    const [tab] = await chrome.tabs.query({ currentWindow: true, active: true });

    await chrome.scripting
      .executeScript({
        target: { tabId: tab.id! },
        files: ['/content-runtime/index.iife.js'],
      })
      .catch(err => {
        if (err.message.includes('Cannot access a chrome:// URL')) {
          alert('You cannot inject script here!');
        }
      });
  };
  const dummyTransactionData = {
    status: 'confirmed',
    contractName: 'ExampleContract',
    payloadHash: '0x1234567890abcdef',
    transactionId: '0xabcdef1234567890',
    dappToken: 'token123',
  };

  return (
    <div className={`App font-mono`}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dash/wallet-setup" element={<WalletSetup />} />
          <Route path="/dash/create-wallet" element={<CreateWallet />} />
          <Route path="/dash/secure-wallet" element={<SecureWallet />} />
          <Route path="/dash/confirm-seed-phrase" element={<ConfirmSeedphrase />} />
          <Route path="/dash/congratulations" element={<Congratulations />} />
          <Route path="/dash/import-wallet" element={<ImportWallet />} />
          <Route path="/dash/home" element={<HomeDash />} />
          <Route path="/dash/Settings" element={<AddNetworkForm />} />
          <Route path="/import-wallet" element={<Login />} />
          <Route path="/secure-wallet" element={<SecureWallet />} />
          <Route path="/confirm-seed-phrase" element={<ConfirmSeedphrase />} />
          <Route path="/complete-kyc" element={<CompleteKyc />} />
          <Route path="/kyc-verification" element={<KycVerified />} />
          <Route path="/connect-dapp" element={<ConnectDapp />} />
          <Route path="/connecting-dapp" element={<ConnectingDapp />} />
          <Route path="/create-transaction" element={<CreateTransaction {...dummyTransactionData} />} />
          <Route path="/kyc-form" element={<KycForm />} />
          <Route path="/send-token" element={<SendToken />} />
          <Route path="/confirm-send-token" element={<ConfirmSendToken />} />
          <Route path="/transactions" element={<TransactionsList />} />
          <Route path="/transaction-result" element={<ConfirmationScreen />} />
          <Route path="/ProfileSidebar" element={<ProfileSidebar />} />
          <Route path="/Settings" element={<Settings />} />
          <Route path="/view-seedphrase" element={<ViewSeedphrase />} />
          <Route path="/dash/account-ready" element={<AccountLoggedin />} />
          <Route path="/send-tokens" element={<SendTokenStatus />} />
          <Route path="dash/pin-wallet" element={<PinWallet />} />
          <Route path="dash/login" element={<DashLogin />} />
          <Route path="/connected-dapps" element={<ConnectedDapps />} />
          <Route path="/connection-details" element={<ConnectedDappScreen />} />
          <Route path="/dash/profile" element={<DashProfile />} />
        </Routes>
      </Router>
    </div>
  );
};

export default withErrorBoundary(withSuspense(Popup, <div> Loading ... </div>), <div> Error Occur </div>);
