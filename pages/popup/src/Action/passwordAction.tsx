export const setPassword = (password: any, page: any, isLoggedIn: any, isSignedUp: any) => {
  return {
    type: 'PASSWORD_DETAILS',
    payload: {
      password: password,
      page: page,
      isLoggedIn: isLoggedIn,
      isSignedUp: isSignedUp,
    },
  };
};

export const resetAppState = () => ({
  type: 'RESET_APP_STATE',
});

export const importToken = (
  enrollmentId: string,
  networkName: string,
  tokenName: string,
  numOfTokens: number,
  currencyName: string,
  balance: number,
  logo: string,
  decimals: number,
  tokenAddress: string,
) => {
  return {
    type: 'IMPORT_TOKEN',
    payload: {
      enrollmentId,
      networkName,
      tokenName,
      numOfTokens,
      currencyName,
      balance,
      logo,
      decimals,
      tokenAddress,
    },
  };
};

export const addTransaction = (
  createdTime: any,
  token: any,
  from: any,
  to: any,
  type: any,
  status: any,
  amount: any,
  transactionId: any,
  networkFee: any,
  currencyName: any,
  network: string,
) => {
  return {
    type: 'TRANSACTION_DETAILS',
    payload: {
      createdTime: createdTime,
      token: token,
      from: from,
      to: to,
      type: type,
      status: status,
      amount: amount,
      transactionId: transactionId,
      networkFee: networkFee,
      currencyName,
      network,
    },
  };
};

export const addSmartContractTransaction = (
  createdTime: any,
  contractName: any,
  status: any,
  payload: any,
  transactionId: any,
  network: any,
) => {
  return {
    type: 'SMART_CONTRACT_TRANSACTION_DETAILS',
    payload: {
      createdTime: createdTime,
      contractName: contractName,
      status: status,
      transactionId: transactionId,
      payload: payload,
      network,
    },
  };
};

export const setCertsAndAddress = (
  enrollmentId: string,
  pemPrivateKey: string,
  pemPublicKey: string,
  createCSRKey: string,
  certificates: Array<{ networkName: string; certificate: string }>,
) => {
  console.log('acitioio', enrollmentId, pemPrivateKey, pemPublicKey, createCSRKey, certificates);
  return {
    type: 'CERT_AND_ADDRESS_DETAILS',
    payload: {
      enrollmentId,
      pemPrivateKey,
      pemPublicKey,
      createCSRKey,
      certificates,
    },
  };
};

export const setNetwork = (network: any) => {
  console.log('net ', network);
  return {
    type: 'NETWORK_DETAILS',
    payload: {
      network: network,
    },
  };
};

export const setSeedPhrase = (seedPhrase: any, page: any) => {
  return {
    type: 'SEEDPHRASE_DETAILS',
    payload: {
      seedPhrase: seedPhrase,
      page: page,
    },
  };
};

export const setIsLoggedIn = (isLoggedIn: any) => {
  return {
    type: 'LOGGEDIN_DETAILS',
    payload: {
      isLoggedIn: isLoggedIn,
    },
  };
};

export const getIsLoggedIn = () => {
  return {
    type: 'GET_LOGGEDIN_DETAILS',
    payload: {},
  };
};

export const setConfirmSeedPhrase = (page: any) => {
  return {
    type: 'CONFIRM_SEEDPHRASE_DETAILS',
    payload: {
      page: page,
    },
  };
};

export const setKYCed = (isKYCed: any, page: any) => {
  return {
    type: 'KYC_DETAILS',
    payload: {
      isKYCed: isKYCed,
      page: page,
    },
  };
};

export const addDapp = (dappName: any, dappIcon: any, dappURL: any, connectedTime: any) => {
  return {
    type: 'DAPP_DETAILS',
    payload: {
      dappName: dappName,
      dappIcon: dappIcon,
      dappURL: dappURL,
      connectedTime: connectedTime,
    },
  };
};

export const removeDapp = (dappName: any) => {
  console.log('remove dapp ac', dappName);
  return {
    type: 'REMOVE_DAPP',
    payload: {
      dappName: dappName,
    },
  };
};

export const resetState = () => ({
  type: 'RESET_STATE',
});

export const addNetwork = (
  networkName: string,
  network: string,
  rpcURL: string,
  nglURL: string,
  channelName: string,
  nglChannelName: string,
  isTestNet: boolean,
) => ({
  type: 'ADD_NETWORK',
  payload: {
    networkName,
    network,
    rpcURL,
    nglURL,
    channelName,
    nglChannelName,
    isTestNet,
  },
});

export const removeNetwork = (networkName: string, network: string) => ({
  type: 'REMOVE_NETWORK',
  payload: {
    networkName,
    network,
  },
});

export const updateNetworkField = (networkName: string, fieldName: string, newValue: string) => {
  return {
    type: 'UPDATE_NETWORK_FIELD',
    payload: {
      networkName,
      fieldName,
      newValue,
    },
  };
};

export const addNotification = (id: string, createdTime: string, title: string, description: string) => {
  console.log('notifications', id, createdTime, title, description);

  return {
    type: 'ADD_NOTIFICATION',
    payload: {
      id,
      createdTime,
      title,
      description,
    },
  };
};

export const setNotificationLastId = (id: string) => {
  return {
    type: 'NOTIFICATION_LASTID',
    payload: {
      id,
    },
  };
};

export const addAddress = (enrollmentId: string, nickName: string, icon: string) => {
  return {
    type: 'ADD_ADDRESS',
    payload: {
      enrollmentId,
      nickName,
      icon,
    },
  };
};

export const addRecent = (address: string, nickName: string, icon: string) => {
  return {
    type: 'ADD_RECENT',
    payload: {
      address,
      nickName,
      icon,
    },
  };
};

export const editAddress = (enrollmentId: string, nickName: string, index: number) => {
  return {
    type: 'EDIT_ADDRESS',
    payload: {
      enrollmentId,
      nickName,
      index,
    },
  };
};

export const deleteAddress = (index: number) => {
  return {
    type: 'DELETE_ADDRESS',
    payload: {
      index,
    },
  };
};

export const updateTokenBalance = (tokenAddress: string, balance: number, networkName: string) => {
  return {
    type: 'UPDATE_TOKEN_BALANCE',
    payload: {
      tokenAddress,
      balance,
      networkName,
    },
  };
};

export const updateTokenDecimals = (tokenAddress: string, decimals: number, networkName: string) => {
  return {
    type: 'UPDATE_TOKEN_DECIMALS',
    payload: {
      tokenAddress,
      decimals,
      networkName,
    },
  };
};
