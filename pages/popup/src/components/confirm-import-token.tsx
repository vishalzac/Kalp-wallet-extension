import React, { useEffect, useState } from 'react';
import {
  Avatar,
  Typography,
  Button,
  List,
  ListItem,
  IconButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  OutlinedInput,
} from '@mui/material';
import {
  AccountCircle,
  Settings,
  HelpOutline,
  Logout,
  AccountCircleOutlined,
  SettingsOutlined,
  HelpOutlineOutlined,
  LogoutOutlined,
} from '@mui/icons-material';
import profileImage from './../assets/profile.png';
import { useLocation, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { importToken, setIsLoggedIn } from '@src/Action/passwordAction';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { DefaultTokenIcon, LogoutIcon, ProfileIcon, SearchIcon } from './assets/transactions-list';

interface Token {
  enrollmentId: string;
  networkName: string;
  tokenName: string;
  numOfTokens: number;
  currencyName: string;
  balance: number;
  logo: string;
}
interface Props {
  tokens: Token[];
  enrollmentId: string;
  network: string;

  importToken: (
    enollmentId: string,
    networkName: string,
    tokenName: string,
    numOfTokens: number,
    currencyName: string,
    balance: number,
    logo: string,
  ) => void;
  setIsLoggedIn: (status: boolean) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const ConfirmImportToken: React.FC<Props> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const [tokenSymbol, setTokenSymbol] = useState('');
  const [tokenName, setTokenName] = useState('');
  const [balanceOf, setBalanceOf] = useState('');
  const location = useLocation();

  useEffect(() => {
    const data = location.state;
    setTokenSymbol(data.tokenSymbol);
    setTokenName(data.tokenName);
    setBalanceOf(data.balanceOf);
  }, [location.state]);

  const submit = () => {
    props.importToken(
      props.enrollmentId,
      props.network,
      tokenName,
      Number(balanceOf),
      tokenSymbol,
      Number(balanceOf),
      '',
    );
    navigate('/import-token-success');
  };
  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };
  return (
    <div
      className="flex flex-col items-center p-6 w-full bg-white"
      style={{ padding: '24px 20px', width: '22.5rem', height: '37rem' }}>
      {/* User Info */}
      <div className="flex items-center w-full cursor-pointer">
        <div className="flex items-center w-full mb-4">
          <IconButton onClick={handleBackClick}>
            <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
          </IconButton>
          <p className="clearsans text-base font-bold flex justify-center w-3/4">Import Token</p>
        </div>
      </div>

      <div className="text-slate-800 text-lg font-normal">Would you like to import this token?</div>
      <div className="flex justify-between w-full mt-6 mb-1 px-2">
        <p className="text-slate-800 text-base font-normal">Token</p>
        <p className="text-slate-800 text-base font-normal">Balance</p>
      </div>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          border: '1px solid #E0E0E0',
          borderRadius: '0.5rem',
          padding: '0.75rem',
          marginBottom: '1rem',
          width: '100%',
        }}>
        <DefaultTokenIcon />
        <Box
          component="p"
          sx={{
            margin: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            flexGrow: 1,
          }}>
          <div className="pl-4 flex flex-col">
            <div className="w-full flex justify-between">
              <p className="text-slate-800 text-base font-normal">{tokenName}</p>
              <p className="text-slate-800 text-base font-normal">
                {balanceOf} {tokenSymbol}
              </p>
            </div>
            <p className="text-[#767e93] text-base font-normal">{tokenSymbol}</p>
          </div>
        </Box>
      </Box>
      <div className="bg-white w-full flex flex-col items-center absolute bottom-2">
        <div className="p-4 w-full">
          <div className="flex mt-4 w-full">
            <button
              // onClick={rejectTransaction}
              type="submit"
              className="flex w-full items-center h-14 mr-2 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-black shadow-sm ring-1 ring-gray-900/10">
              Cancel
            </button>
            <button
              onClick={submit}
              type="submit"
              style={{
                background: 'linear-gradient(to right, #EF5F14, #E88947)',
              }}
              className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {/* {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign'} */}
              Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    password: state.passwordReducer.password,
    tokens: state.passwordReducer.tokens,
  };
};

const mapDispatchToProps = {
  importToken,
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(ConfirmImportToken);
