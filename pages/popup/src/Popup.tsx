import '@src/Popup.css';
import { useStorage, withErrorBoundary, withSuspense } from '@extension/shared';
import { exampleThemeStorage } from '@extension/storage';
import { useEffect, type ComponentPropsWithoutRef } from 'react';
import { HashRouter as Router, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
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
import ReceiveToken from './components/receive_token';
import UserProfile from './components/user_profile';
import Notifications from './components/notifications';
import ChangePassword from './components/change-password';
import ImportToken from './components/import-token';
import SearchToken from './components/search-token';
import AddressBook from './components/address-book';
import SendTokenAmount from './components/send-token-amount';
import ConfirmImportToken from './components/confirm-import-token';
import ImportTokenSuccess from './components/import-token-success';
import AddAddress from './components/add-address';
import EditAddress from './components/edit-address';
import ImportWalletSuccess from './components/dashboard/import-wallet-success';
import DownloadWallet from './components/dashboard/download-wallet';
import ShowNotification from './components/show-notification';
import { Card } from '@mui/material';
import LoadingScreen from './components/loading-screen';
import SearchTransaction from './components/search-transaction';
import ForgotPassword from './components/dashboard/forgot-password';
import PasswordUpdate from './components/dashboard/password-update';
import SomethingWentWrong from './components/something-went-wrong';
import moment from 'moment';
import About from './components/about';
import RemoveWalletSuccess from './components/remove-wallet-success';

const Popup = () => {
  return (
    <Router>
      <WrappedApp />
    </Router>
  );
};

const WrappedApp = () => {
  const theme = useStorage(exampleThemeStorage);
  const isLight = theme === 'light';
  const logo = isLight ? 'popup/logo_vertical.svg' : 'popup/logo_vertical_dark.svg';
  const navigate = useNavigate();
  chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
    // console.log('hello home', message.msg);
    if (message.msg === 'LOGOUT_WEB') {
      navigate('/login');
    } else if (message.msg === 'LOGIN_WEB') {
      navigate('/loading-screen');
    }
  });
  // useEffect(() => {
  //   const isLoggedIn = localStorage.getItem('isLoggedIn');
  //   const isSignedUp = localStorage.getItem('isSignedUp');
  //   // Check if isLoggedIn is either null, undefined, or "false" (string form)
  //   if (isSignedUp === 'true') {
  //     if (!isLoggedIn || isLoggedIn === 'false') {
  //       navigate('/login');
  //     } else {
  //       navigate('/loading-screen');
  //     }
  //   }
  // }, []);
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
  const location = useLocation();

  // Check if the current route starts with "/dash"
  const isDashRoute = location.pathname.startsWith('/dash');
  // console.log('bahbjnd', location);
  return (
    <div className={`clearsans`}>
      {isDashRoute ? (
        <Routes>
          <Route path="/dash/wallet-setup" element={<WalletSetup />} />
          <Route path="/dash/create-wallet" element={<CreateWallet />} />
          <Route path="/dash/secure-wallet" element={<SecureWallet />} />
          <Route path="/dash/confirm-seed-phrase" element={<ConfirmSeedphrase />} />
          <Route path="/dash/congratulations" element={<Congratulations />} />
          <Route path="/dash/import-wallet" element={<ImportWallet />} />
          <Route path="/dash/home" element={<HomeDash />} />
          <Route path="/dash/Settings" element={<AddNetworkForm />} />
          <Route path="/dash/pin-wallet" element={<PinWallet />} />
          <Route path="/dash/login" element={<DashLogin />} />
          <Route path="/dash/profile" element={<DashProfile />} />
          <Route path="/dash/import-wallet-success" element={<ImportWalletSuccess />} />
          <Route path="/dash/download-wallet" element={<DownloadWallet />} />
          <Route path="/dash/forgot-password" element={<ForgotPassword />} />
          <Route path="/dash/password-update" element={<PasswordUpdate />} />
        </Routes>
      ) : (
        <div className="clearsans flex justify-center h-screen items-center">
          <Card variant="outlined" className={`w-[22.5rem] h-[37rem]`} sx={{ borderRadius: '10px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
              <Route path="/something-went-wrong" element={<SomethingWentWrong />} />
              <Route path="/connect-dapp" element={<ConnectDapp />} />
              <Route path="/connecting-dapp" element={<ConnectingDapp />} />
              <Route path="/create-transaction" element={<CreateTransaction {...dummyTransactionData} />} />
              <Route path="/kyc-form" element={<KycForm />} />
              <Route path="/send-token" element={<SendToken />} />
              <Route path="/receive-token" element={<ReceiveToken />} />
              <Route path="/confirm-send-token" element={<ConfirmSendToken />} />
              <Route path="/transactions" element={<TransactionsList />} />
              <Route path="/transaction-result" element={<ConfirmationScreen />} />
              <Route path="/ProfileSidebar" element={<ProfileSidebar />} />
              <Route path="/Settings" element={<Settings />} />
              <Route path="/view-seedphrase" element={<ViewSeedphrase />} />
              <Route path="/dash/account-ready" element={<AccountLoggedin />} />
              <Route path="/search-transaction" element={<SearchTransaction />} />
              <Route path="/send-tokens" element={<SendTokenStatus />} />
              <Route path="/connected-dapps" element={<ConnectedDapps />} />
              <Route path="/connection-details" element={<ConnectedDappScreen />} />
              <Route path="/user-profile" element={<UserProfile />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/change-password" element={<ChangePassword />} />
              <Route path="/import-token" element={<ImportToken />} />
              <Route path="/search-token" element={<SearchToken />} />
              <Route path="/address-book" element={<AddressBook />} />
              <Route path="/send-token-amount" element={<SendTokenAmount />} />
              <Route path="/confirm-import-token" element={<ConfirmImportToken />} />
              <Route path="/import-token-success" element={<ImportTokenSuccess />} />
              <Route path="/remove-wallet-success" element={<RemoveWalletSuccess />} />
              <Route path="/add-address" element={<AddAddress />} />
              <Route path="/edit-address" element={<EditAddress />} />
              <Route path="/show-notification" element={<ShowNotification />} />
              <Route path="/loading-screen" element={<LoadingScreen />} />
            </Routes>
          </Card>
        </div>
      )}
    </div>
  );
};

export default withErrorBoundary(withSuspense(Popup, <div> Loading ... </div>), <div> Error Occur </div>);
