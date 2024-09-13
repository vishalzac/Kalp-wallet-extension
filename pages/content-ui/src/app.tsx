/* global chrome */
import { useEffect } from 'react';

export default function App() {
  interface FunctionInfoProps {
    dappToken: string;
    dappName: string;
    dappURL: string;
    dappIcon: string;
    methodArgs: any[];
    methodCallId: string;
    methodName: string;
  }
  const MESSAGE_TOPIC = {
    SEND_TO_BACKGROUND_JS: 'SEND_TO_BACKGROUND_JS',
    ENABLE_BACKGROUND_LISTNERS: 'ENABLE_BACKGROUND_LISTNERS',
    FROM_BACKGROUND_JS: 'FROM_BACKGROUND_JS',
    GET_ENROLLMENT_ID: 'GET_ENROLLMENT_ID',
    READ_TRANSACTION: 'READ_TRANSACTION',
    WRITE_TRANSACTION: 'WRITE_TRANSACTION',
    DISCONNECT_WALLET: 'DISCONNECT_WALLET',
    REENGAGE_EVENTS: 'REENGAGE_EVENTS',
    SEND_TO_BACKGROUND_JS_GET_ENROLLMENT_ID: 'SEND_TO_BACKGROUND_JS_GET_ENROLLMENT_ID',
    SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION: 'SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION',
    SEND_TO_BACKGROUND_JS_READ_TRANSACTION: 'SEND_TO_BACKGROUND_JS_READ_TRANSACTION',
  };

  const METHODNAMES = {
    CONNECT_TO_WALLET: 'connectToWallet',
    GET_ENROLLMENT_ID: 'getEnrollmentId',
    WRITE_TRANSACTION: 'writeTransaction',
    READ_TRANSACTION: 'readTransaction',
    DISCONNECT_WALLET: 'disconnectWallet',
    REENGAGE_EVENTS: 'reengageEvents',
  };
  const EVENT_LISTNER_TOPIC = {
    CONNECT_WALLET: 'kalp:connectToWallet',
    ANNOUNCE_DAPP_TOKEN: 'kalp:announceDAppToken',
    ANNOUNCE_PROVIDER: 'kalp:announceProvider',
    SEND_TO_BACKGROUND_JS: 'SEND_TO_BACKGROUND_JS',
    DISCONNECT_WALLET: 'DISCONNECT_WALLET',
    REENGAGE_EVENTS: 'REENGAGE_EVENTS',
    WRITE_TRANSACTION: 'kalp:writeTransaction',
    READ_TRANSACTION: 'kalp:readTransaction',
    GET_ENROLLMENT_ID: 'kalp:getEnrollmentId',
    SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION: 'SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION',
    SEND_TO_BACKGROUND_JS_READ_TRANSACTION: 'SEND_TO_BACKGROUND_JS_READ_TRANSACTION',
  };
  class FunctionInfo implements FunctionInfoProps {
    dappToken: string;
    dappName: string;
    dappURL: string;
    dappIcon: string;
    methodArgs: any[];
    methodCallId: string;
    methodName: string;

    constructor(
      dappToken: string,
      dappName: string,
      dappIcon: string,
      dappURL: string,
      methodArgs: any[],
      methodCallId: string,
      methodName: string,
    ) {
      this.dappToken = dappToken;
      this.dappName = dappName;
      this.dappURL = dappURL;
      this.dappIcon = dappIcon;
      this.methodArgs = methodArgs;
      this.methodCallId = methodCallId;
      this.methodName = methodName;
    }
  }

  useEffect(() => {
    console.log('content ui loaded');
    const announceDAppToken = (dappToken: string, result: any) => {
      const eventListenerMessage = EVENT_LISTNER_TOPIC.ANNOUNCE_DAPP_TOKEN + '_' + dappToken;

      console.log('hebhde eventListenerMessage', eventListenerMessage);
      window.dispatchEvent(new CustomEvent(eventListenerMessage, { detail: result }));
    };

    const announceExtension = (functionInfo: any, result: any) => {
      const eventListenerMessage =
        `kalp:${functionInfo.methodName}` + '_' + functionInfo.dappToken + '_' + functionInfo.methodCallId;

      window.dispatchEvent(new CustomEvent(eventListenerMessage, { detail: result }));
    };

    const handleReadTransactionProvider = async (event: any) => {
      console.log('event handleWriteTransactionProvider', event);

      const parsedObject = JSON.parse(event.detail);
      console.log('parsedObject handleReadTransactionProvider', parsedObject);

      const functionInfo = new FunctionInfo(
        parsedObject.dappToken,
        parsedObject.dappName,
        parsedObject.dappURL,
        parsedObject.dappIcon,
        parsedObject.methodArgs,
        parsedObject.methodCallId,
        parsedObject.methodName,
      );

      chrome.runtime.onMessage.addListener((response, sender, sendResponse) => {
        console.log('helllow, read', response);
        if (response.type === `READ_FROM_BACKGROUND_JS:${functionInfo.dappToken}`) {
          const result = {
            ...functionInfo,
            output: response.message,
          };
          const stringResult = JSON.stringify(result);
          announceExtension(functionInfo, stringResult);
        }
      });

      if (functionInfo.methodName === METHODNAMES.READ_TRANSACTION) {
        chrome.runtime.sendMessage({
          type: MESSAGE_TOPIC.SEND_TO_BACKGROUND_JS_READ_TRANSACTION,
          message: functionInfo,
        });
      }
    };

    const handleRegisterDAppTokenProvider = async (event: any) => {
      console.log('event', event);

      const parsedObject = JSON.parse(event.detail);
      console.log('parsedObject', parsedObject);

      const functionInfo = new FunctionInfo(
        parsedObject.dappToken,
        parsedObject.dappName,
        parsedObject.dappURL,
        parsedObject.dappIcon,
        parsedObject.methodArgs,
        parsedObject.methodCallId,
        parsedObject.methodName,
      );

      chrome.runtime.onMessage.addListener((response: any, sender: any, sendResponse: any) => {
        console.log('init token');

        if (response.msg === 'permission_granted') {
          const result = response.data;
          const stringResult = JSON.stringify(result);
          console.log(result, stringResult);
          if (response.data) {
            console.log('token', 'token', functionInfo);

            // window.addEventListener(
            //   `kalp:${functionInfo.dappToken}`,
            //   handleKalpWalletProvider
            // );

            // chrome.runtime.sendMessage({
            //   type: `${MESSAGE_TOPIC.ENABLE_BACKGROUND_LISTNERS}:${functionInfo.dappToken}`,
            //   message: functionInfo,
            // });
          }
          localStorage.setItem('dappToken', functionInfo.dappToken);
          window.addEventListener(`kalp:${localStorage.getItem('dappToken')}`, handleGetEnrollmentIDProvider);
          announceDAppToken(functionInfo.dappToken, result);
        }
      });

      if (functionInfo.methodName === METHODNAMES.CONNECT_TO_WALLET) {
        chrome.runtime.sendMessage({
          type: MESSAGE_TOPIC.SEND_TO_BACKGROUND_JS,
          message: functionInfo,
        });
      }
    };

    const handleWriteTransactionProvider = async (event: any) => {
      const parsedObject = JSON.parse(event.detail);

      const functionInfo = new FunctionInfo(
        parsedObject.dappToken,
        parsedObject.dappName,
        parsedObject.dappURL,
        parsedObject.dappIcon,
        parsedObject.methodArgs,
        parsedObject.methodCallId,
        parsedObject.methodName,
      );

      chrome.runtime.onMessage.addListener((response, sender, sendResponse) => {
        if (response.type === `TRANSACTION_ID_FROM_BACKGROUND_JS:${functionInfo.dappToken}`) {
          const result = {
            ...functionInfo,
            output: response.message,
          };
          const stringResult = JSON.stringify(result);
          announceExtension(functionInfo, stringResult);
        }
      });

      if (functionInfo.methodName === METHODNAMES.WRITE_TRANSACTION) {
        chrome.runtime.sendMessage({
          type: MESSAGE_TOPIC.SEND_TO_BACKGROUND_JS_WRITE_TRANSACTION,
          message: functionInfo,
        });
      }
    };

    const handleGetEnrollmentIDProvider = async (event: any) => {
      const parsedObject = JSON.parse(event.detail);
      const functionInfo = new FunctionInfo(
        parsedObject.dappToken,
        parsedObject.dappName,
        parsedObject.dappURL,
        parsedObject.dappIcon,
        parsedObject.methodArgs,
        parsedObject.methodCallId,
        parsedObject.methodName,
      );

      chrome.runtime.onMessage.addListener((response, sender, sendResponse) => {
        console.log('response for ENROLLMENT_ID_FROM_BACKGROUND_JS', response);
        if (response.type === `ENROLLMENT_ID_FROM_BACKGROUND_JS:${functionInfo.dappToken}`) {
          const result = {
            ...functionInfo,
            result: { enrollmentId: response.message },
          };
          console.log('result for ENROLLMENT_ID_FROM_BACKGROUND_JS', result);

          const stringResult = JSON.stringify(result);
          announceExtension(functionInfo, stringResult);
        }
      });

      if (functionInfo.methodName === METHODNAMES.GET_ENROLLMENT_ID) {
        let backEnrollmentId;

        chrome.runtime.sendMessage(
          {
            type: MESSAGE_TOPIC.SEND_TO_BACKGROUND_JS_GET_ENROLLMENT_ID,
            message: functionInfo,
          },
          response => {
            if (chrome.runtime.lastError) {
              throw new Error('Error sending message: ' + chrome.runtime.lastError.message);
            } else {
              backEnrollmentId = response;
            }
            const res = {
              ...functionInfo,
              result: {
                enrollmentId: backEnrollmentId,
              },
              output: 'true',
            };
            const stringResult = JSON.stringify(res);
            announceExtension(functionInfo, stringResult);
          },
        );
      }
    };

    const dToken = localStorage.getItem('dappToken');
    console.log('dapptoke', dToken);
    window.addEventListener(EVENT_LISTNER_TOPIC.CONNECT_WALLET, handleRegisterDAppTokenProvider);
    window.addEventListener(EVENT_LISTNER_TOPIC.WRITE_TRANSACTION, handleWriteTransactionProvider);
    window.addEventListener(EVENT_LISTNER_TOPIC.READ_TRANSACTION, handleReadTransactionProvider);
  }, []);

  return <></>;
}
