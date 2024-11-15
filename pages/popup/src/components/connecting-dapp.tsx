import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import logoImage from './../assets/b73f6b385374afcce606a9af455e8eca.png';
import { DefaultTokenIcon } from './assets/transactions-list';

const ConnectingDapp: React.FC = props => {
  const [dappIcon, setDappIcon] = useState('');
  const [dappName, setDappName] = useState('');
  const [dappURL, setDappURL] = useState('');
  const location = useLocation();
  async function performActionsAndClose() {
    try {
      chrome.runtime.sendMessage({ action: 'closePopup' }, response => {
        if (response.success) {
          // console.log('Popup closed successfully.');
        } else {
          console.error('Failed to close the popup.');
        }
      });
    } catch (error) {
      console.error('Error performing actions:', error);
    }
  }

  useEffect(() => {
    const data = location.state;

    setDappIcon(data.dappIcon);
    setDappName(data.dappName);
    setDappURL(data.dappURL);

    // console.log('data', data);

    setTimeout(() => {
      chrome.runtime.sendMessage({
        msg: 'permission_granted',
        data: true,
      });

      chrome.runtime.sendMessage({
        type: 'DAPP_CONNECTED',
        data: data,
      });

      performActionsAndClose();
    }, 2000);
  });

  return (
    <>
      <div className="w-full bg-white flex">
        <div className="w-1/5 text-white p-4 flex items-center">
          {dappIcon.includes('localhost') ? (
            <div className="w-12 h-12">
              <DefaultTokenIcon className="w-12 h-12" />
            </div>
          ) : dappIcon ? (
            <img src={dappIcon} alt="Logo" style={{ width: '90%', height: 'auto' }} />
          ) : (
            <div className="w-12 h-12">
              <DefaultTokenIcon className="w-12 h-12" />
            </div>
          )}
        </div>
        <div className="w-4/5 p-4 flex flex-col">
          <p>{dappName}</p>
          <p>{dappURL}</p>
        </div>
      </div>

      <div style={{ height: '80vh' }} className="bg-white w-full mt-6 flex flex-col items-center">
        <div className="flex-grow flex flex-col items-center w-full">
          <h1 className="text-4xl font-semibold">Connecting...</h1>
          <div className="flex items-center justify-center space-x-4 mt-8">
            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full">
              {dappIcon.includes('localhost') ? (
                <div className="w-8 h-8">
                  <DefaultTokenIcon className="w-8 h-8" />
                </div>
              ) : dappIcon ? (
                <img src={dappIcon} alt="Logo" className="w-8 h-8" />
              ) : (
                <div className="w-8 h-8">
                  <DefaultTokenIcon className="w-8 h-8" />
                </div>
              )}
            </div>

            <div className="flex items-center justify-center space-x-1">
              <div style={{ borderTopWidth: '2px' }} className="w-12 h-0 border-dashed border-gray-300"></div>
              <div className="flex items-center justify-center w-6 h-6 bg-green-500 rounded-full">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div style={{ borderTopWidth: '2px' }} className="w-12 h-0 border-dashed border-gray-300"></div>
            </div>

            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full">
              <img src={logoImage} alt="Second Icon" className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    enrollmentId: state.passwordReducer.enrollmentId,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(ConnectingDapp);
