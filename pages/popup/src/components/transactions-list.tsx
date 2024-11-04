import React, { useEffect, useState } from 'react';
import { Box, Avatar, Button, IconButton, SwipeableDrawer, Select, MenuItem, Divider } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  confirmedContract,
  pendingContract,
  failedContract,
  NoTransactionAvailable,
  SearchIcon,
  FilterIcon,
} from './assets/transactions-list';
import transaction from './transaction';
import moment from 'moment';
const drawerBleeding = 56;
import { Global } from '@emotion/react';

const months = moment.months();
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
  networkFee?: string;
  currencyName?: string;
  network: string;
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
  network,
}) => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const gotoTransactionResult = (status: string, contractName: string, payloadHash: string, transactionId: string) => {
    const createdTime = moment(`${date}, ${time}`, 'DD/MM/YYYY, HH:mm:ss A').format('MMMM D, h:mm A');
    const page = 'transaction-list';
    if (type === 'contract') {
      const transactionRes = {
        status,
        contractName,
        payloadHash,
        transactionId,
        createdTime,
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
        createdTime,
        transactionId,
        currencyName,
        page,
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
          {moment(`${date}, ${time}`, 'DD/MM/YYYY, HH:mm:ss A').format('MMMM D, h:mm A')}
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

interface TransactionsProps {
  network: string;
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
    currencyName?: string;
    network: string;
  }>;
}

const Transactions: React.FC<TransactionsProps> = ({ network, transactionList }) => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  console.log('transactiollist :', transactionList);
  const [currentBalance, setCurrentBalance] = useState(0);
  const gotoSearchToken = () => {
    navigate('/search-transaction', { state: { currentBalance } });
  };

  //filter button change
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState('Filter');

  const handleClick = (event: { currentTarget: React.SetStateAction<null> }) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (filter: React.SetStateAction<string>) => {
    setAnchorEl(null);
    if (filter) {
      setSelectedFilter(filter); // Update the button text based on the selected filter
    }
  };

  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };

  console.log('transactiollist', transactionList);
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const container = typeof window !== undefined ? () => window.document.body : undefined;

  useEffect(() => {
    transactionList = transactionList.sort((a, b) => {
      const parseDate = (dateString: string) => {
        // Check if date string is already in ISO format (contains 'T')
        if (dateString.includes('T')) {
          return moment(dateString); // Moment can handle ISO format
        }

        // Otherwise, parse the custom date string like 'September 19 2024, 22:13'
        return moment(dateString, 'MMMM DD YYYY, HH:mm');
      };

      const dateA = parseDate(a.createdTime);
      const dateB = parseDate(b.createdTime);

      // Sort by time in descending order (latest first)
      return dateB.valueOf() - dateA.valueOf();
    });
  });
  type FilterStatus = 'Success' | 'Failed' | 'Pending' | '';
  const [currentFilter, setCurrentFilter] = useState<FilterStatus>('');
  const handleFilterChange = (filter: FilterStatus) => {
    setCurrentFilter(filter);
    console.log('FIlter : ', filter);
    if (filter === 'Pending') {
      handleClose('Pending');
    } else if (filter === 'Failed') {
      handleClose('Failed');
    } else if (filter === 'Success') {
      handleClose('Success');
    }

    setIsOpen(false); // Close the dropdown box
    toggleDrawer(false)();
    console.log('Current Filter:', filter);
  };

  const renderTransactions = (transactions: any[], filterStatus: string = '') => {
    console.log('filterStatus:', filterStatus, transactions);

    let filteredTransactions;

    if (filterStatus.toLowerCase() === 'success') {
      // If the filter status is 'success', show only confirmed transactions
      console.log('Its sucess');
      filteredTransactions = transactions.filter(transaction => transaction.status.toLowerCase() === 'confirmed');
    } else if (filterStatus) {
      // If there is a filter status but it's not 'success', filter by that status
      filteredTransactions = transactions.filter(
        transaction => transaction.status.toLowerCase() === filterStatus.toLowerCase(),
      );
    } else {
      console.log('NO filter');
      filteredTransactions = transactions;
    }

    // Sort the filtered transactions by 'createdTime'
    const sortedTransactions = filteredTransactions.sort(
      (a, b) => new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime(),
    );

    return sortedTransactions.length === 0 ? (
      <Box className="flex flex-col items-center justify-center">
        <NoTransactionAvailable />
        <p className="text-center mt-4">No Transactions Available</p>
      </Box>
    ) : (
      sortedTransactions.map((transaction, index) => {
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

        // Render the TransactionItem only if the network matches and icon exists
        return (
          transaction.network === network &&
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
              network={transaction.network}
            />
          )
        );
      })
    );
  };

  const [status, setStatus] = useState('Pending');

  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  // const [fromDate, setFromDate] = useState<Moment | null>(null);
  // const [toDate, setToDate] = useState<Moment | null>(null);
  const [isFromCalendarOpen, setIsFromCalendarOpen] = useState(false);
  const [isToCalendarOpen, setIsToCalendarOpen] = useState(false);

  const [currentMonth, setCurrentMonth] = useState(moment().month());
  const [currentYear, setCurrentYear] = useState(moment().year());

  const daysInMonth = moment(`${currentYear}-${currentMonth + 1}`, 'YYYY-MM').daysInMonth();
  const startDay = moment(`${currentYear}-${currentMonth + 1}-01`, 'YYYY-MM-DD').day();

  // Handle date click
  // const handleDateClick = (date: number, isFrom: boolean) => {
  //   const selectedDate = moment(`${currentYear}-${currentMonth + 1}-${date}`, 'YYYY-MM-DD');
  //   if (isFrom) {
  //     setFromDate(selectedDate); // no more error
  //     setIsFromCalendarOpen(false);
  //   } else {
  //     setToDate(selectedDate); // no more error
  //     setIsToCalendarOpen(false);
  //   }
  // };

  return (
    <Box
      className="Clearsans"
      sx={{
        padding: '1.5rem 1rem 0rem 1rem',
        width: '22.5rem',
        height: '37rem',
        margin: 'auto',
        display: 'flex',
        flexDirection: 'column',

        overflowY: 'auto', // Enables vertical scroll
        maxHeight: '100%', // Takes up available height within parent Box
      }}>
      <Box className="flex items-center mb-4 justify-between">
        <div className="flex items-center">
          <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '0.5rem' }}>
            <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
          </Button>
          <p className="text-base font-bold" style={{ color: '#1A202C' }}>
            Transactions
          </p>
        </div>

        <div>
          <IconButton
            onClick={gotoSearchToken}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              marginRight: '0.75rem',
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <SearchIcon />
          </IconButton>

          <IconButton
            onClick={toggleDrawer(true)}
            style={{
              color: 'black',
              background: '#E7E7E7',
              fontSize: '1.5rem', // Increase the font size for the icons
              width: '2.5rem', // Adjust the button size
              height: '2.5rem', // Adjust the button size
            }}>
            <FilterIcon />
          </IconButton>
        </div>
      </Box>
      <Box
        className="w-full bg-white"
        sx={{ flexGrow: 1, height: '100%', maxHeight: '31rem', padding: '10px', overflowY: 'auto' }}>
        {transactionList.length === 0 ? (
          <Box className="flex flex-col items-center justify-center" sx={{ height: '100%' }}>
            <NoTransactionAvailable />
            <p className="text-center mt-4">No Transactions Available</p>
          </Box>
        ) : (
          renderTransactions(transactionList, currentFilter)
        )}
      </Box>

      <Global
        styles={{
          '.MuiDrawer-root > .MuiPaper-root': {
            padding: '1.5em',
            overflow: 'visible',
            borderTopLeftRadius: 15,
            borderTopRightRadius: 15,
            fontFamily: 'Clearsans, sans-serif', // Add Clearsans font here
          },
          h3: {
            fontFamily: 'Clearsans, sans-serif', // Ensure headers use Clearsans
          },
          label: {
            fontFamily: 'Clearsans, sans-serif', // Ensure labels use Clearsans
          },
          '.MuiSelect-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to select inputs
          },
          '.MuiMenuItem-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to menu items
          },
          '.MuiPaper-root': {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the drawer paper
          },
          body: {
            fontFamily: 'Clearsans, sans-serif', // Apply Clearsans to the whole body
          },
        }}
      />

      <SwipeableDrawer
        container={container}
        anchor="bottom"
        open={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        swipeAreaWidth={drawerBleeding}
        disableSwipeToOpen={false}
        ModalProps={{
          keepMounted: true,
        }}>
        <div className="p-4">
          {/* Filters Title */}
          <h3 className="text-lg font-semibold text-gray-900">Filters: </h3>

          {/* Status Section */}
          <div className="flex items-center justify-between mt-4">
            <label className="text-lg text-gray-900">Status</label>
            <div className="relative inline-block text-left">
              <div>
                <button
                  type="button"
                  onClick={toggleDropdown}
                  className="inline-flex mb-4 w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                  id="menu-button"
                  aria-expanded={isOpen}
                  aria-haspopup="true">
                  {selectedFilter}
                  <svg
                    className="-mr-1 h-5 w-5 text-gray-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              {isOpen && (
                <div
                  className="absolute right-0 z-10 -mt-[11rem] w-56 origin-bottom-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="menu-button">
                  <div className="py-1" role="none">
                    {/* Pending Filter */}
                    <button
                      className="block px-4 py-2 text-sm text-black rounded cursor-pointer"
                      role="menuitem"
                      onClick={() => handleFilterChange('Pending')}>
                      Pending
                    </button>

                    {/* Failed Filter */}
                    <button
                      className="block px-4 py-2 text-sm text-black rounded cursor-pointer"
                      role="menuitem"
                      onClick={() => handleFilterChange('Failed')}>
                      Failed
                    </button>

                    {/* Success Filter */}
                    <button
                      className="block px-4 py-2 text-sm text-black rounded cursor-pointer"
                      role="menuitem"
                      onClick={() => handleFilterChange('Success')}>
                      Success
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* <Divider /> */}
          {/* Date Section */}
          {/* <div className="flex items-center justify-between mt-4">
            <label className="text-lg text-gray-900">Date</label>
            <div className="bg-orange-100 text-orange-500 px-4 py-1 rounded-full">09 Mar - 18 Mar</div>
          </div> */}
        </div>
      </SwipeableDrawer>
    </Box>
  );
};

const mapStateToProps = (state: any) => {
  return {
    network: state.passwordReducer.network,
    transactionList: [
      ...state.passwordReducer.transactionList,
      ...state.passwordReducer.smartContractTransactions.map((tx: any) => ({
        ...tx,
        type: 'contract',
      })),
    ],
  };
};

export default connect(mapStateToProps, null)(Transactions);
