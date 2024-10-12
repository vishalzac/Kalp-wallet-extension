import moment from 'moment';

// Define the Dapp interface
interface Dapp {
  dappName: string;
  dappIcon: string;
  dappURL: string;
  connectedTime: string;
}

// Initial state object
const initialState: {
  password: string;
  page: number;
  enrollmentId: string;
  seedPhrase: string;
  pemPrivateKey: string;
  pemPublicKey: string;
  createCSRKey: string;
  certificate: string;
  notificationLastId: string;
  certsAndKeys: Record<string, unknown>;
  network: string;
  isLoggedIn: boolean;
  isSignedUp: boolean;
  isKYCed: boolean;
  connectedDapps: Dapp[]; // Explicitly type the connectedDapps array as Dapp[]
  transactionList: any[]; // Adjust the type for transactionList as needed
  smartContractTransactions: any[]; // Adjust the type for smartContractTransactions as needed
  networks: {
    networkName: string;
    network: string;
    rpcURL: string;
    nglURL: string;
    channelName: string;
    nglChannelName: string;
    isTestNet: boolean;
  }[];
  recents: {
    address: string;
    nickName?: string;
  }[];
  searchTokens: {
    icon: string;
    name: string;
    symbol: string;
  }[];
  tokens: {
    enrollmentId: string;
    networkName: string;
    tokenName: string;
    numOfTokens: number;
    currencyName: string;
    balance: number;
    logo: string;
  }[];
  notificationList: any[];
  addressBook: {
    nickName: string;
    enrollmentId: string;
  }[];
} = {
  password: '',
  page: 0,
  enrollmentId: '',
  seedPhrase: '',
  pemPrivateKey: '',
  pemPublicKey: '',
  createCSRKey: '',
  certificate: '',
  notificationLastId: '0',
  certsAndKeys: {},
  network: 'Kalp Testnet',
  isLoggedIn: false,
  isSignedUp: false,
  isKYCed: false,
  searchTokens: [
    {
      icon: '',
      name: 'Gini',
      symbol: 'Gini',
    },
  ],
  recents: [
    {
      address: 'acs',
      nickName: 'acs',
    },
    {
      address: 'acs',
      nickName: 'acs',
    },
    {
      address: 'acs',
      nickName: 'acs',
    },
  ],
  addressBook: [],
  connectedDapps: [], // Properly initialized as an empty array of Dapp
  transactionList: [], // Initialized as an empty array
  smartContractTransactions: [], // Initialized as an empty array
  networks: [
    // Uncomment these lines if needed for additional networks
    // {
    //   networkName: 'Kalp Mainnet',
    //   rpcURL: 'https://stg-kalp-gateway.p2eppl.com/transaction/v1',
    //   nglURL: 'https://dev-userreg-gov.p2eppl.com/v1',
    //   channelName: 'kalpstagenet',
    //   isTestNet: false,
    // },
    {
      networkName: 'Kalp Stagenet',
      network: 'STAGENET',
      rpcURL: 'https://stg-kalp-gateway.p2eppl.com/transaction/v1',
      nglURL: 'https://stg-userreg-gov.p2eppl.com/v1',
      nglChannelName: 'kalpstagenet',
      channelName: 'kalp',
      isTestNet: true,
    },
    {
      networkName: 'Kalp Testnet',
      network: 'TESTNET',
      rpcURL: 'https://rpc-mumbai-test.kalp.network/transaction/v1',
      nglURL: 'https://ngl-userreg-test.kalp.network/v1',
      channelName: 'kalptantra',
      nglChannelName: 'prod-test-mainnet',
      isTestNet: true,
    },
  ],
  tokens: [
    {
      enrollmentId: '',
      networkName: 'Kalp Testnet',
      tokenName: 'Gini',
      numOfTokens: 0,
      currencyName: 'gini',
      balance: 0,
      logo: '',
    },
  ],
  notificationList: [],
};

const passwordReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'RESET_APP_STATE':
      return initialState;
    case 'PASSWORD_DETAILS': {
      return {
        ...state,
        password: action.payload.password,
        page: action.payload.page,
        isLoggedIn: action.payload.isLoggedIn,
        isSignedUp: action.payload.isSignedUp,
      };
    }
    case 'UPDATE_TOKEN_BALANCE': {
      const { tokenName, balance } = action.payload;
      console.log('tokenName, balance', tokenName, balance);
      return {
        ...state,
        addressBook: state.tokens.map(token =>
          token.tokenName.toLowerCase() === tokenName.toLowerCase() ? { ...token, balance } : token,
        ),
      };
    }
    case 'EDIT_ADDRESS': {
      const { enrollmentId, nickName, index } = action.payload;
      console.log('enrollmentId, nickName, index', enrollmentId, nickName, index);
      return {
        ...state,
        addressBook: state.addressBook.map((contact, i) =>
          i === index ? { ...contact, enrollmentId, nickName } : contact,
        ),
      };
    }
    case 'DELETE_ADDRESS': {
      const { index } = action.payload;

      return {
        ...state,
        addressBook: state.addressBook.filter((_, i) => i !== index),
      };
    }
    case 'ADD_ADDRESS': {
      return {
        ...state,
        addressBook: [
          ...state.addressBook,
          {
            enrollmentId: action.payload.enrollmentId,
            nickName: action.payload.nickName,
          },
        ],
      };
    }
    case 'IMPORT_TOKEN': {
      return {
        ...state,
        tokens: [
          ...state.tokens,
          {
            enrollmentId: action.payload.enrollmentId,
            networkName: action.payload.networkName,
            tokenName: action.payload.tokenName,
            numOfTokens: action.payload.numOfTokens,
            currencyName: action.payload.currencyName,
            balance: action.payload.balance,
            logo: action.payload.logo,
          },
        ],
      };
    }
    case 'NOTIFICATION_LASTID': {
      return {
        ...state,
        notificationLastId: action.payload.id,
      };
    }
    case 'ADD_NOTIFICATION': {
      return {
        ...state,
        notificationList: [
          ...state.notificationList,
          {
            id: action.payload.id,
            createdTime: action.payload.createdTime,
            title: action.payload.title,
            description: action.payload.description,
          },
        ],
      };
    }
    case 'CERT_AND_ADDRESS_DETAILS': {
      const { enrollmentId, pemPrivateKey, pemPublicKey, createCSRKey, certificates } = action.payload;

      // Update the certsAndKeys object with the new certificates and createCSRKey
      const updatedCertsAndKeys = certificates.reduce((acc: any, certObj: any) => {
        acc[certObj.networkName] = {
          certificate: certObj.certificate,
          createCSRKey: createCSRKey,
        };
        return acc;
      }, {});

      console.log('jnjfnsjf upddyetefe certs and keeys', updatedCertsAndKeys);
      return {
        ...state,
        enrollmentId,
        pemPrivateKey,
        pemPublicKey,
        createCSRKey,
        certsAndKeys: {
          ...state.certsAndKeys,
          ...updatedCertsAndKeys,
        },
      };
    }
    case 'NETWORK_DETAILS': {
      return {
        ...state,
        network: action.payload.network,
      };
    }
    case 'SEEDPHRASE_DETAILS': {
      return {
        ...state,
        seedPhrase: action.payload.seedPhrase,
        page: action.payload.page,
      };
    }
    case 'LOGGEDIN_DETAILS': {
      return {
        ...state,
        isLoggedIn: action.payload.isLoggedIn,
      };
    }
    case 'CONFIRM_SEEDPHRASE_DETAILS': {
      return {
        ...state,
        page: action.payload.page,
      };
    }
    case 'KYC_DETAILS': {
      return {
        ...state,
        isKYCed: action.payload.isKYCed,
        page: action.payload.page,
      };
    }
    case 'REMOVE_DAPP': {
      console.log('removing dapp', action.payload);
      return {
        ...state,
        connectedDapps: state.connectedDapps.filter(dapp => dapp.dappName !== action.payload.dappName),
      };
    }
    case 'DAPP_DETAILS': {
      return {
        ...state,
        connectedDapps: [
          ...state.connectedDapps,
          {
            dappName: action.payload.dappName,
            dappIcon: action.payload.dappIcon,
            dappURL: action.payload.dappURL,
            connectedTime: action.payload.connectedTime,
          },
        ],
      };
    }
    case 'TRANSACTION_DETAILS': {
      return {
        ...state,
        transactionList: [
          ...state.transactionList,
          {
            createdTime: action.payload.createdTime,
            token: action.payload.token,
            from: action.payload.from,
            to: action.payload.to,
            type: action.payload.type,
            status: action.payload.status,
            amount: action.payload.amount,
            networkFee: action.payload.networkFee,
            transactionId: action.payload.transactionId,
          },
        ],
      };
    }
    case 'SMART_CONTRACT_TRANSACTION_DETAILS': {
      return {
        ...state,
        smartContractTransactions: [
          ...state.smartContractTransactions,
          {
            createdTime: action.payload.createdTime,
            contractName: action.payload.contractName,
            status: action.payload.status,
            transactionId: action.payload.transactionId,
            payload: action.payload.payload,
          },
        ],
      };
    }
    case 'ADD_NETWORK': {
      return {
        ...state,
        networks: [
          ...state.networks,
          {
            networkName: action.payload.networkName,
            network: action.payload.network,
            rpcURL: action.payload.rpcURL,
            nglURL: action.payload.nglURL,
            channelName: action.payload.channelName,
            nglChannelName: action.payload.nglChannelName,
          },
        ],
      };
    }
    case 'UPDATE_NETWORK_FIELD': {
      console.log('ehbhe helo UPDATE_NETWORK_FIELD', action.payload, state.networks);
      return {
        ...state,
        networks: state.networks.map(network =>
          network.networkName === action.payload.networkName
            ? { ...network, [action.payload.fieldName]: action.payload.newValue }
            : network,
        ),
      };
    }
    default:
      return state;
  }
};

export default passwordReducer;
