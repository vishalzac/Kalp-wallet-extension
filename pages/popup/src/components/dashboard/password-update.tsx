import React, { useState } from 'react';
import {
  TextField,
  IconButton,
  Button,
  List,
  ListItem,
  Box,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Popper,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
// import logoImage from './../../assets/Check.png';
import CheckIcon from '@mui/icons-material/Check';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import WalletSetupButtons from './wallet-setup';
import CreatePassword from './create-wallet';
import ImportWallet from './import-wallet';
import { setConfirmSeedPhrase, setCertsAndAddress, setPassword, setSeedPhrase } from '@src/Action/passwordAction';
import { createCsr, getEnrollmentId, getKeyPairFromSeedPhrase, getSecret, enrollCsr } from 'kalp-wallet-ts';
import { VisibilityOffPassword, VisibilityPassword } from '../assets/transactions-list';
import NavBar from './nav';

interface ImportWalletProps {
  setPassword: (password: string, enrollmentID: string, a: number, b: boolean, c: boolean) => void;
  setSeedPhrase: (seedPhrase: string, page: number) => void;
  setCertsAndAddress: (
    enrollmentID: string,
    privateKey: string,
    publicKey: string,
    csrKey: string,
    certificates: any[],
  ) => void;
  networks: Array<{
    networkName: string;
    nglURL: string;
    channelName: string;
    nglChannelName: string;
  }>;
  network: string;
}

const PasswordUpdate: React.FC<ImportWalletProps> = props => {
  const navigate = useNavigate();

  const gotoLogin = () => {
    chrome.runtime.sendMessage({
      type: 'ACCOUNT_UP',
      data: true,
    });
    // navigate('/dash/download-wallet')
    navigate('/login');
  };

  return (
    <div className="h-screen flex flex-col">
      <NavBar />
      <div className="flex flex-col h-full justify-center items-center mt-20">
        {/* circle */}
        <svg width="121" height="120" viewBox="0 0 121 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle opacity="0.4" cx="60.5" cy="60" r="60" fill="#E0FFEA" />
          <circle opacity="0.6" cx="60.5005" cy="59.6587" r="47.0455" fill="#C7F0C9" />
          <circle cx="60.8427" cy="60.0009" r="37.1591" fill="url(#paint0_linear_6408_27333)" />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M75.1211 48.0633C75.9029 48.6295 76.0735 49.7167 75.5022 50.4915L59.4754 70.5235C58.4982 71.8488 56.543 71.9597 55.4196 70.7536L45.6232 60.2351C44.9664 59.5299 45.0108 58.4306 45.7223 57.7796C46.4338 57.1287 47.543 57.1727 48.1997 57.8779L57.2732 67.62L72.6711 48.441C73.2424 47.6662 74.3393 47.4971 75.1211 48.0633Z"
            fill="white"
          />
          <defs>
            <linearGradient
              id="paint0_linear_6408_27333"
              x1="23.6836"
              y1="97.16"
              x2="79.0215"
              y2="10.6944"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#1BA14A" />
              <stop offset="0.64" stop-color="#53B650" />
              <stop offset="1" stop-color="#A6D55A" />
            </linearGradient>
          </defs>
        </svg>

        <div className="text-center text-[#0cab7c] text-lg font-medium font-['Clear Sans Medium'] leading-normal mt-4">
          Password Update
        </div>

        <div className="text-center text-slate-800 text-sm font-normal font-['Clear Sans'] leading-normal mt-2">
          You have successfully updated your password. Please proceed to login.
        </div>

        <button
          onClick={gotoLogin}
          className="w-80 h-14 py-4 bg-gradient-to-r from-[#ef5f14] to-[#e88947] rounded-full justify-center items-center gap-2.5 inline-flex mt-6">
          <div className="text-white text-base font-bold font-['Clear Sans'] leading-normal">Login</div>
        </button>
      </div>
    </div>
  );
};
const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    seedPhrase: state.passwordReducer.seedPhrase,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
  };
};

const mapDispatchToProps = {
  setPassword,
  setConfirmSeedPhrase,
  setCertsAndAddress,
  setSeedPhrase,
};

export default connect(mapStateToProps, mapDispatchToProps)(PasswordUpdate);
