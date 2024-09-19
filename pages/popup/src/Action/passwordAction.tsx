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
    },
  };
};

export const addSmartContractTransaction = (
  createdTime: any,
  contractName: any,
  status: any,
  payload: any,
  transactionId: any,
) => {
  return {
    type: 'SMART_CONTRACT_TRANSACTION_DETAILS',
    payload: {
      createdTime: createdTime,
      contractName: contractName,
      status: status,
      transactionId: transactionId,
      payload: payload,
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
  rpcURL: string,
  nglURL: string,
  channelName: string,
  isTestNet: boolean,
) => ({
  type: 'ADD_NETWORK',
  payload: {
    networkName,
    rpcURL,
    nglURL,
    channelName,
    isTestNet,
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
