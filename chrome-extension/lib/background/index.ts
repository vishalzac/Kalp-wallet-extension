import 'webextension-polyfill';
// import { exampleThemeStorage } from '@chrome-extension-boilerplate/storage';
let connectedDapps: any[] = [];
// console.log('connectDapp', connectedDapps);
chrome.storage.local.get(['SCREEN_STATE'], function (result) {
  // console.log('Value currently is ', result);
});
// exampleThemeStorage.get().then(theme => {
//   console.log('theme', theme);
//   // chrome.runtime.onInstalled.addListener(details => {
//   //   chrome.tabs.create({ url: 'popup/index.html#/dash/wallet-setup' });
//   // });
// });
chrome.action.onClicked.addListener(tab => {
  chrome.storage.local.get(['SCREEN_STATE'], function (result) {
    // console.log('Value currently is ', result);
    if (Object.keys(result).length === 0) {
      chrome.storage.local.clear(function () {
        // console.log('Storage cleared.');
      });
      chrome.tabs.create({ url: 'popup/index.html#/dash/wallet-setup' });
    } else if (result.SCREEN_STATE === 'PASSWORD_DONE') {
      chrome.tabs.create({ url: 'popup/index.html#/dash/secure-wallet' });
    } else if (result.SCREEN_STATE === 'SEEDPHRASE_REVEALED') {
      chrome.tabs.create({ url: 'popup/index.html#/dash/secure-wallet' });
    } else if (result.SCREEN_STATE === 'SEEDPHRASE_CONFIRMED') {
      chrome.action.setPopup({ popup: 'popup/index.html#/loading-screen' });
    } else if (result.SCREEN_STATE === 'ACCOUNT_UP') {
      chrome.action.setPopup({ popup: 'popup/index.html#/loading-screen' });
    }
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'PASSWORD_DONE') {
    chrome.storage.local.set({ SCREEN_STATE: 'PASSWORD_DONE' }, function () {
      // console.log('Value is set to ' + 'PASSWORD_DONE');
    });
  } else if (request.type === 'SEEDPHRASE_REVEALED') {
    chrome.storage.local.set({ SCREEN_STATE: 'SEEDPHRASE_REVEALED' }, function () {
      // console.log('Value is set to ' + 'SEEDPHRASE_REVEALED');
    });
  } else if (request.type === 'SEEDPHRASE_CONFIRMED') {
    chrome.storage.local.set({ SCREEN_STATE: 'SEEDPHRASE_CONFIRMED' }, function () {
      // console.log('Value is set to ' + 'SEEDPHRASE_CONFIRMED');
    });
  } else if (request.type === 'ACCOUNT_UP') {
    chrome.action.setPopup({ popup: 'popup/index.html#/loading-screen' });
  } else if (request.type === 'NETWORKS_TAB') {
    // console.log('bdjbejbej hello');
    chrome.tabs.create({ url: 'popup/index.html#/dash/Settings' });
  } else if (request.type === 'FORGOT_PASSWORD') {
    // console.log('bdjbejbej hello');
    chrome.tabs.create({ url: 'popup/index.html#/dash/forgot-password' });
  } else if (request.type === 'DAPP_CONNECTED') {
    // connectedDapps.push(request.data);
    // console.log('connectedDapps', connectedDapps);
    chrome.storage.local.get(['connectedDapps'], function (result) {
      let currentDapps = result.connectedDapps || [];
      currentDapps.push(request.data);
      chrome.storage.local.set({ connectedDapps: currentDapps }, function () {
        // console.log('connectedDapps updated', currentDapps);
      });
    });
  } else if (request.type === '') {
  } else if (request.type === 'ENROLLMENT_ID') {
    chrome.storage.local.set({ ENROLLMENT_ID: request.message }, function () {
      // console.log('Value is set to ' + request.message);
    });
  } else if (request.type === 'CLEAR_STORAGE') {
    const extensionUrl = `chrome-extension://${chrome.runtime.id}/popup/index.html#/dash/wallet-setup`;

    chrome.storage.local.clear(() => {
      if (chrome.runtime.lastError) {
        // Handle error if needed
        console.error('Error clearing storage:', chrome.runtime.lastError);
      } else {
        // chrome.runtime.reload();
        // Open a new tab with a unique timestamp in the URL
        const uniqueUrl = `${extensionUrl}?ts=${Date.now()}`;
        chrome.storage.local.get(['SCREEN_STATE'], function (result) {
          // console.log('Value currently is thisn otonaindaj ', result);
        });
        // chrome.tabs.create({ url: '' }, () => {
        //   chrome.storage.local.get(['SCREEN_STATE'], function (result) {
        //     console.log('Value currently is fkanjandjnaj ', result);
        //   });
        //   // Reload after opening the tab
        chrome.runtime.reload();
        // });
      }
    });

    return true; // Keep the messaging channel open for async response
  }
});

interface KalpWalletOptions {
  Popup: (message: any) => void;
  ConnectToWallet: (message: any) => void;
  GetEnrollmentId: () => any;
  WriteTransaction: (transaction: any) => void;
  ReadTransaction: (query: any) => any;
  DisconnectWallet: (dappName: any) => void;
}

class KalpWallet implements KalpWalletOptions {
  Popup: (message: any) => void;
  ConnectToWallet: (message: any) => void;
  GetEnrollmentId: () => any;
  WriteTransaction: (transaction: any) => void;
  ReadTransaction: (query: any) => any;
  DisconnectWallet: (dappName: any) => void;

  constructor(options: KalpWalletOptions) {
    this.Popup = options.Popup;
    this.ConnectToWallet = options.ConnectToWallet;
    this.GetEnrollmentId = options.GetEnrollmentId;
    this.WriteTransaction = options.WriteTransaction;
    this.ReadTransaction = options.ReadTransaction;
    this.DisconnectWallet = options.DisconnectWallet;
  }
}

function createKalpWallet(options: KalpWalletOptions): KalpWallet {
  return new KalpWallet(options);
}

function connectToWalletBackgroundListener(kalpWallet: KalpWallet): void {
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    chrome.storage.local.get(['connectedDapps'], function (result) {
      connectedDapps = result.connectedDapps || [];
      // console.log('Initial connectedDapps', connectedDapps, request);

      if (request.type === EVENT_LISTNER_TOPIC.SEND_TO_BACKGROUND_JS) {
        kalpWallet.ConnectToWallet(request.message);
        kalpWallet.DisconnectWallet(request.message.dappName);
      } else if (request.type === EVENT_LISTNER_TOPIC.SEND_TO_BACKGROUND_JS_GET_ENROLLMENT_ID) {
        const result =
          connectedDapps.length > 0 && connectedDapps.some(item => item.dappURL === request.message.dappURL);
        // console.log('result for enrolllment', result);
        if (!result) {
          chrome.tabs.query({}, tabs => {
            tabs.forEach(tab => {
              chrome.tabs.sendMessage(tab.id ?? -1, {
                type: `ENROLLMENT_ID_FROM_BACKGROUND_JS:${request.message.dappToken}`,
                message: 'Dapp should be connected to wallet.',
              });
            });
          });
        } else {
          // const enrollmentid = kalpWallet.GetEnrollmentId();
          kalpWallet
            .GetEnrollmentId()
            .then((enrollmentId: any) => {
              // console.log('enrollmentId', enrollmentId);
              chrome.tabs.query({}, tabs => {
                tabs.forEach(tab => {
                  chrome.tabs.sendMessage(tab.id ?? -1, {
                    type: `ENROLLMENT_ID_FROM_BACKGROUND_JS:${request.message.dappToken}`,
                    message: enrollmentId,
                  });
                });
              });
              sendResponse(enrollmentId);
            })
            .catch((error: any) => {
              console.error('Error retrieving enrollment ID:', error);
              sendResponse(`Error retrieving enrollment ID: ${error}`);
            });
        }
      } else if (request.type === EVENT_LISTNER_TOPIC.SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION) {
        const result =
          connectedDapps.length > 0 && connectedDapps.some(item => item.dappURL === request.message.dappURL);
        // console.log('helllo', result);
        if (!result) {
          chrome.tabs.query({}, tabs => {
            tabs.forEach(tab => {
              chrome.tabs.sendMessage(tab.id ?? -1, {
                type: `TRANSACTION_ID_FROM_BACKGROUND_JS:${request.message.dappToken}`,
                message: 'Dapp should be connected to wallet.',
              });
            });
          });
        } else {
          //  if (walletExtensionWindow && !walletExtensionWindow?.closed) {
          //     chrome.windows.remove(walletExtensionWindow?.id, () => {
          //       // sendResponse({ success: true });
          //     });
          //   }
          setTimeout(() => {
            const transactionId = kalpWallet.WriteTransaction(request.message);
            sendResponse(transactionId);
          }, 1000);
        }
      } else if (request.type === EVENT_LISTNER_TOPIC.SEND_TO_BACKGROUND_JS_READ_TRANSACTION) {
        const result =
          connectedDapps.length > 0 && connectedDapps.some(item => item.dappURL === request.message.dappURL);
        // console.log('result for read transaction', result);

        if (!result) {
          chrome.tabs.query({}, tabs => {
            tabs.forEach(tab => {
              chrome.tabs.sendMessage(tab.id ?? -1, {
                type: `READ_FROM_BACKGROUND_JS:${request.message.dappToken}`,
                message: 'Dapp should be connected to wallet.',
              });
            });
          });
        } else {
          const transaction = kalpWallet.ReadTransaction(request.message);
          sendResponse(transaction);
        }
      }
    });
  });
}

// Assuming EVENT_LISTNER_TOPIC is defined somewhere in your code
const EVENT_LISTNER_TOPIC = {
  SEND_TO_BACKGROUND_JS: 'SEND_TO_BACKGROUND_JS',
  SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION: 'SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION',
  SEND_TO_BACKGROUND_JS_GET_ENROLLMENT_ID: 'SEND_TO_BACKGROUND_JS_GET_ENROLLMENT_ID',
  SEND_TO_BACKGROUND_JS_READ_TRANSACTION: 'SEND_TO_BACKGROUND_JS_READ_TRANSACTION',
};

let walletExtensionWindow: any = null;
var storedValue;

function ConnectToWallet(message: any) {
  // console.log('connectedDapps', connectedDapps, message);

  // Fetch connectedDapps from storage and use them in the callback
  chrome.storage.local.get(['connectedDapps'], function (result) {
    connectedDapps = result.connectedDapps || [];
    // console.log('Initial connectedDapps', connectedDapps);

    const dappExists = connectedDapps.length > 0 && connectedDapps.some(item => item.dappURL === message.dappURL);

    // console.log('DApp exists:', dappExists);

    if (dappExists) {
      // If DApp is already connected, grant permission
      chrome.tabs.query({}, tabs => {
        tabs.forEach(tab => {
          chrome.tabs.sendMessage(tab.id ?? -1, {
            msg: `permission_granted`,
            data: true,
          });
        });
      });
    } else {
      // If DApp is not connected, handle wallet connection flow
      if (walletExtensionWindow && !walletExtensionWindow.closed) {
        chrome.windows.update(walletExtensionWindow.id, { focused: true });
      } else {
        const isPopup = Popup(message); // Assuming this creates a popup

        setTimeout(() => {
          chrome.runtime.sendMessage({
            msg: 'connect_wallet',
            data: message,
          });
        }, 500);

        const handleMessage = (request: any, sender: any, sendResponse: any) => {
          if (request.msg === 'permission_granted' && request.data) {
            chrome.tabs.query({}, tabs => {
              tabs.forEach(tab => {
                chrome.tabs.sendMessage(tab.id ?? -1, {
                  msg: `permission_granted`,
                  data: request.data,
                });
              });
            });
          }
        };

        chrome.runtime.onMessage.addListener(handleMessage);
      }
    }
  });

  // Any logic dependent on connectedDapps should be inside the callback above
}

function Popup(message: any) {
  chrome.windows.getCurrent({ populate: true }, currentWindow => {
    const popupWidth = 360;
    const popupHeight = 600;
    const left = (currentWindow.left ?? 0) + (currentWindow.width ?? 0) - popupWidth;
    const top = currentWindow.top;

    let homePageURL,
      focused = true;
    if (message.methodName === 'connectToWallet') {
      homePageURL = chrome.runtime.getURL('popup/index.html#/connect-dapp');
    } else if (message.methodName === 'readTransaction') {
      homePageURL = chrome.runtime.getURL('popup/index.html#/create-transaction');
      focused = false;
    } else if (message.methodName === 'writeTransaction') {
      homePageURL = chrome.runtime.getURL('popup/index.html#/create-transaction');
    }

    if (walletExtensionWindow) {
      chrome.windows.update(walletExtensionWindow.id, { focused: true });
    } else {
      chrome.windows.create(
        {
          url: homePageURL,
          type: 'popup',
          width: popupWidth,
          height: popupHeight,
          left: left,
          top: top,
          focused: focused,
        },
        newWindow => {
          walletExtensionWindow = newWindow;

          chrome.windows.onRemoved.addListener(closedWindowId => {
            if (walletExtensionWindow && closedWindowId === walletExtensionWindow.id) {
              walletExtensionWindow = null;
            }
          });
        },
      );
    }
  });

  return true;
}

function GetEnrollmentId() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(['ENROLLMENT_ID'], function (result) {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        // console.log('Value currently is', result.ENROLLMENT_ID);
        resolve(result.ENROLLMENT_ID);
      }
    });
  });
}
//demo end

function WriteTransaction(message: any) {
  let ispopup = false;

  ispopup = Popup(message);
  const dappToken = message.dappToken;
  let transactionType = message;
  const channelName = transactionType.methodArgs[0];
  const chainCodeName = transactionType.methodArgs[1];
  const transactionNameBalance = transactionType.methodArgs[2];
  const transactionParams = transactionType.methodArgs[3];
  const methodArgs = [channelName, chainCodeName, transactionNameBalance, transactionParams];

  if (ispopup) {
    setTimeout(() => {
      chrome.runtime.sendMessage({
        msg: 'write_transaction',
        data: message,
      });
    }, 1000);
    setTimeout(() => {
      chrome.runtime.sendMessage(
        {
          type: `WRITE_TRANSACTION_BACKGROUND:${dappToken}`,
          content: {
            methodArgs,
            dappToken,
          },
        },
        response => {
          if (chrome.runtime.lastError) {
            console.error('Error sending message:', chrome.runtime.lastError.message);
            // Handle error here (e.g., call callback with error object)
          } else {
            // console.log('Received response from homepage to background script:', response);
          }
        },
      );
    }, 1000);

    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.type === `TRANSACTION_ID:${dappToken}`) {
        // console.log('Received message in html script:', request);
        var response = request;
        chrome.tabs.query({}, tabs => {
          tabs.forEach(tab => {
            chrome.tabs.sendMessage(tab.id ?? -1, {
              type: `TRANSACTION_ID_FROM_BACKGROUND_JS:${dappToken}`,
              message: response.message,
            });
          });
        });
      }
    });
  }
}

function ReadTransaction(message: any) {
  let ispopup = false;
  if (walletExtensionWindow && !walletExtensionWindow.closed) {
    chrome.windows.update(walletExtensionWindow.id, { focused: true });
  } else {
    ispopup = Popup(message);
  }
  const dappToken = message.dappToken;
  let transactionType = message;
  const channelName = transactionType.methodArgs[0];
  const chainCodeName = transactionType.methodArgs[1];
  const transactionNameBalance = transactionType.methodArgs[2];
  const transactionParams = transactionType.methodArgs[3];
  const methodArgs = [channelName, chainCodeName, transactionNameBalance, transactionParams];

  // console.log('read tansaction', methodArgs, message);
  setTimeout(() => {
    chrome.runtime.sendMessage(
      {
        msg: 'read_transaction',
        data: message,
      },
      response => {
        if (chrome.runtime.lastError) {
          console.error('Error sending message:', chrome.runtime.lastError.message);
        } else {
          // console.log('Received response from homepage to background script:', response);
          chrome.tabs.query({}, tabs => {
            tabs.forEach(tab => {
              chrome.tabs.sendMessage(tab.id ?? -1, {
                type: `READ_FROM_BACKGROUND_JS:${dappToken}`,
                message: response,
              });
            });
          });
        }
      },
    );
  }, 1000);
}

function DisconnectWallet(dappName: any) {
  // console.log('Disconnect inot');
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // console.log('Disconnect init 123');

    if (request.type === `DISCONNECT_DAPP:${dappName}`) {
      // console.log('Disconnect init 12asas3', dappName);
      const currentDapps = connectedDapps.filter(dapp => dapp.dappName !== dappName);
      chrome.storage.local.set({ connectedDapps: currentDapps }, function () {
        // console.log('connectedDapps updated', currentDapps);
      });
      chrome.runtime.sendMessage({
        msg: `DAPP_DISCONNECTED:${dappName}`,
        data: true,
      });
      chrome.tabs.query({}, tabs => {
        tabs.forEach(tab => {
          chrome.tabs.sendMessage(tab.id ?? -1, {
            type: `DISCONNECT_DAPP_FROM_BACKGROUND_JS:${dappName}`,
          });
        });
      });
    }
  });
  return true;
}

const kalpWallet = createKalpWallet({
  Popup: Popup,
  ConnectToWallet: ConnectToWallet,
  GetEnrollmentId: GetEnrollmentId,
  WriteTransaction: WriteTransaction,
  ReadTransaction: ReadTransaction,
  DisconnectWallet: DisconnectWallet,
});

connectToWalletBackgroundListener(kalpWallet);

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'closePopup') {
    chrome.windows.remove(sender.tab ? sender.tab.windowId : -1, () => {
      sendResponse({ success: true });
    });
    return true; // Keep the message channel open for sendResponse
  }

  // Ensure a default return value for other cases
  return false; // Do not keep the message channel open
});
