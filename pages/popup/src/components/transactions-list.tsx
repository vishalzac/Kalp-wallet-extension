import React from 'react';
import { Box, Avatar, Button } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { confirmedContract, pendingContract, failedContract, NoTransactionAvailable } from './assets/transactions-list';
import transaction from './transaction';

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
      };
      navigate('/send-tokens', { state: transactionRes });
    }
  };

  return (
    <Box
      onClick={() => gotoTransactionResult(status, title, '', transactionId)}
      className="flex py-4 border-b border-gray-200 cursor-pointer">
      <Avatar sx={{ width: 56, height: 56, background }} className="mr-4">
        <Icon />
      </Avatar>
      <Box className="flex-1">
        <p className="font-semibold text-sm">{title.toUpperCase()}</p>
        <p className="text-xs text-gray-500 mt-2">
          {date}, {time}
        </p>
        {amount && <p className="text-xs font-semibold text-gray-700 mt-1">Amount: {amount}</p>}
      </Box>
      <p className={`text-xs font-medium ${statusColor}`}>{status}</p>
    </Box>
  );
};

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

const Transactions: React.FC<TransactionsProps> = ({ transactionList }) => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  console.log('transactiollist', transactionList);

  const renderTransactions = (transactions: any[]) => {
    const sortedTransactions = transactions.sort((a, b) => {
      const dateA = new Date(a.createdTime);
      const dateB = new Date(b.createdTime);
      return dateB.getTime() - dateA.getTime(); // Sort in reverse chronological order
    });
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
          />
        )
      );
    });
  };

  return (
    <Box
      className="font-mono"
      sx={{
        padding: '1.5rem',
        width: '22.5rem',
        height: '37rem',
        margin: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }}>
      <Box className="flex items-center mb-4">
        <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
          <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
        </Button>
        <p className="text-base font-bold" style={{ color: '#1A202C' }}>
          Transactions
        </p>
      </Box>
      <Box className="w-full bg-white" sx={{ flexGrow: 1 }}>
        {transactionList.length === 0 ? (
          <Box className="flex flex-col items-center justify-center" sx={{ height: '100%' }}>
            <NoTransactionAvailable />
            <p className="text-center mt-4">No Transactions Available</p>
          </Box>
        ) : (
          renderTransactions(transactionList.reverse())
        )}
      </Box>
    </Box>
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

export default connect(mapStateToProps, null)(Transactions);
