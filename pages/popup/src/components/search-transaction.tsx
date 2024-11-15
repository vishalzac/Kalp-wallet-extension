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
  SwipeableDrawer,
} from '@mui/material';

import moment from 'moment';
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
import { setIsLoggedIn } from '@src/Action/passwordAction';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import {
  DefaultTokenIcon,
  LogoutIcon,
  ProfileIcon,
  ReceiveIcon,
  SearchIcon,
  SendIcon,
  confirmedContract,
  pendingContract,
  failedContract,
  NoTransactionAvailable,
} from './assets/transactions-list';

import giniLogo from './../assets/gini.png';
const drawerBleeding = 56;
import ReceiveToken from './receive_token';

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
  setIsLoggedIn: (status: boolean) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

//transaction
interface TransactionsProps {
  transactionList: Array<{
    createdTime: string;
    token?: string;
    from?: string;
    to?: string;
    type: string;
    status: string;
    amount?: string;
    contractName?: string;
    transactionId?: string;
    payload?: string;
  }>;
}

interface TransactionItemProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  background: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  status: string;
  statusColor: string;
  amount?: string; // optional for smart contracts
  transactionId: string;
  type: string;
  from?: string;
  to?: string;
  currencyName?: string;
  networkFee?: string;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  icon: Icon,
  background,
  title,
  subtitle,
  date,
  time,
  status,
  statusColor,
  amount,
  transactionId,
  type,
  from,
  to,
  networkFee,
  currencyName,
}) => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const gotoTransactionResult = (status: string, contractName: string, payloadHash: string, transactionId: string) => {
    if (type === 'contract') {
      const transactionRes = {
        status,
        contractName,
        payloadHash,
        transactionId,
        fromExtension: true,
      };
      navigate('/transaction-result', { state: transactionRes });
    } else {
      const transactionRes = {
        status,
        totalTokens: amount,
        networkFee,
        from,
        to,
        date,
        transactionId,
        currencyName,
      };
      navigate('/send-tokens', { state: transactionRes });
    }
  };

  return (
    <Box
      onClick={() => gotoTransactionResult(status, title, '', transactionId)}
      className="flex py-4 border-b border-gray-200 cursor-pointer Clearsans">
      <Avatar sx={{ width: 56, height: 56, background }} className="mr-4">
        <Icon />
      </Avatar>
      <Box className="flex-1">
        <p className="font-normal text-base">{title}</p>
        <p className="text-xs text-gray-500 mt-2">
          {moment(`${date}, ${time}`, 'DD/MM/YYYY, HH:mm:ss').format('MMMM D, h:mm A')}
        </p>
        {amount && (
          <p className="text-xs font-semibold text-gray-700 mt-1">
            Amount: {amount} {currencyName}
          </p>
        )}
      </Box>
      <p className={`text-sm font-medium ${statusColor}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</p>
    </Box>
  );
};

// const SearchTransaction: React.FC<Props> = props => {
const SearchTransaction: React.FC<TransactionsProps> = ({ transactionList }) => {
  // console.log('transactiollist', transactionList);

  const navigate = useNavigate(); // Initialize useNavigate for navigation
  //   const [tokens, setTokens] = useState(props.tokens);
  const [currentBalance, setCurrentBalance] = useState('');
  const location = useLocation();

  useEffect(() => {
    const data = location.state;
    setCurrentBalance(data.currentBalance);
  }, [location.state]);
  const handleBackClick = () => {
    navigate('/transactions'); // Navigate back to the previous page
  };

  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;

  const [searchQuery, setSearchQuery] = useState('');
  const [isSecondDrawerOpen, setIsSecondDrawerOpen] = useState(false);

  const openSecondDrawer = () => {
    toggleDrawer(false); // Close the first drawer
    setIsSecondDrawerOpen(true); // Open the second drawer
  };
  const handleSearchChange = (e: any) => {
    const query = e.target.value;
    setSearchQuery(query);
    // console.log(' hebh', e.target.value);
  };

  //search transaction

  type FilterStatus = 'Success' | 'Failed' | 'Pending' | '';
  const [currentFilter, setCurrentFilter] = useState<FilterStatus>('');

  const renderTransactions = (transactions: any[], filterStatus: string = '') => {
    // console.log('filterStatus:', filterStatus);

    let filteredTransactions = transactions;

    // Status filtering
    if (filterStatus.toLowerCase() === 'success') {
      filteredTransactions = transactions.filter(transaction => transaction.status.toLowerCase() === 'confirmed');
    } else if (filterStatus) {
      filteredTransactions = transactions.filter(
        transaction => transaction.status.toLowerCase() === filterStatus.toLowerCase(),
      );
    }

    // Search filtering by contractName or token
    if (searchQuery) {
      filteredTransactions = filteredTransactions.filter(transaction => {
        return (
          (transaction.contractName && transaction.contractName.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (transaction.token && transaction.token.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (transaction.transactionId && transaction.transactionId.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      });
    }

    // Sort the filtered transactions by 'createdTime'
    const sortedTransactions = filteredTransactions.sort(
      (a, b) => new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime(),
    );

    return sortedTransactions.map((transaction, index) => {
      let statusColor = '';
      let background = '';
      let icon: React.FC<React.SVGProps<SVGSVGElement>> | null = null;
      let title = '';
      let subtitle = '';

      switch (transaction.status.toLowerCase()) {
        case 'confirmed':
          statusColor = 'text-[#109c5b]';
          background = '#edffec';
          icon = confirmedContract;
          break;
        case 'pending':
          statusColor = 'text-[#ffa500]';
          background = '#fdfded';
          icon = pendingContract;
          break;
        case 'failed':
          statusColor = 'text-[#ff0000]';
          background = '#fff6f0';
          icon = failedContract;
          break;
        default:
          icon = null;
          break;
      }

      if (transaction.token) {
        title = transaction.token;
        subtitle = `${transaction.from} → ${transaction.to}`;
      } else if (transaction.contractName) {
        title = transaction.contractName;
        subtitle = `Transaction ID: ${transaction.transactionId}`;
      }

      return (
        icon && (
          <TransactionItem
            key={index}
            icon={icon}
            background={background}
            title={title}
            subtitle={subtitle}
            date={new Date(transaction.createdTime).toLocaleDateString()}
            time={new Date(transaction.createdTime).toLocaleTimeString()}
            status={transaction.status}
            statusColor={statusColor}
            amount={transaction.token ? transaction.amount : undefined}
            transactionId={transaction.transactionId}
            type={transaction.type}
            from={transaction.from ? transaction.from : undefined}
            to={transaction.to ? transaction.to : undefined}
            networkFee={transaction.networkFee ? transaction.networkFee : undefined}
            currencyName={transaction.currencyName ? transaction.currencyName : undefined}
          />
        )
      );
    });
  };

  return (
    <div
      className="flex flex-col items-center p-6 w-full bg-white"
      style={{ padding: '1.5rem 1.5rem 0rem', width: '22.5rem', height: '37rem' }}>
      {/* User Info */}
      <div className="flex items-center w-full cursor-pointer">
        <div className="flex items-center w-full mb-4">
          <IconButton onClick={handleBackClick}>
            <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
          </IconButton>
          <div className="flex justify-center items-center w-full">
            <TextField
              value={searchQuery}
              onChange={handleSearchChange} // This will trigger the search on typing
              placeholder="Search Transaction"
              variant="outlined"
              className="w-full bg-white py-4"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <IconButton>
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px', // Rounded corners using MUI styles
                  '& fieldset': {
                    borderColor: '#e7e7e7', // Default border color
                    borderWidth: '1px', // Ensure border width stays consistent
                  },
                  '&:hover fieldset': {
                    borderColor: '#e7e7e7', // Border color on hover
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#e7e7e7', // Custom focus border color (no blue)
                    borderWidth: '1px', // Prevent width change on focus
                  },
                },
                '& .MuiInputBase-input': {
                  fontFamily: 'Clearsans', // Custom font family using Tailwind
                  padding: '10px 14px 10px 0',
                },
              }}
            />
          </div>
          {/* <p className="clearsans text-base font-bold flex justify-center w-3/4">Import Token</p> */}
        </div>
      </div>

      <Box className="w-full bg-white" sx={{ flexGrow: 1 }}>
        {transactionList.length === 0 ? (
          <Box className="flex flex-col items-center justify-center" sx={{ height: '100%' }}>
            <NoTransactionAvailable />
            <p className="text-center mt-4">No Transactions Available</p>
          </Box>
        ) : (
          renderTransactions(transactionList, currentFilter)
        )}
      </Box>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    transactionList: [
      ...state.passwordReducer.transactionList,
      ...state.passwordReducer.smartContractTransactions.map((tx: any) => ({
        ...tx,
        type: 'contract',
      })),
    ],
  };
};

export default connect(mapStateToProps, null)(SearchTransaction);
