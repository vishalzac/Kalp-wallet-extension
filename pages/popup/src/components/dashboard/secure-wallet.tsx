import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignupStepper from './../stepper';
import { connect } from 'react-redux';
import { IconButton, Snackbar } from '@mui/material';
import { setSeedPhrase } from '@src/Action/passwordAction';
import { ContentCopy, VisibilityOff, Visibility } from '@mui/icons-material';
import NavBar from './nav';
import { CopyIcon, VisibilityOffPassword, VisibilityPassword } from '../assets/transactions-list';

interface Props {
  window?: () => Window;
  seedPhrase: string;
  setSeedPhrase: (seed: string, step: number) => void;
}

const SecureWallet: React.FC<Props> = (props: Props) => {
  const { window } = props;
  const [open, setOpen] = useState(false);
  const [firstClick, setFirstClick] = useState(false); // Tracks if hide button was clicked for the first time
  const [visibleWords, setVisibleWords] = useState<boolean[]>(Array(12).fill(false));
  const [isHidden, setIsHidden] = useState(true);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const navigate = useNavigate();

  const [seedPhrase, setSeedPhrase] = useState<string[]>([
    'word1',
    'word2',
    'word3',
    'word4',
    'word5',
    'word6',
    'word7',
    'word8',
    'word9',
    'word10',
    'word11',
    'word12',
  ]);

  const copyToClipboard = () => {
    const seedPhraseString = seedPhrase.join(' ');
    navigator.clipboard
      .writeText(seedPhraseString)
      .then(() => {
        handleClickCopy();
      })
      .catch(err => {
        console.error('Failed to copy seed phrase: ', err);
      });
  };

  const handleClickCopy = () => {
    setOpen(true);
  };

  const handleClose = (event: any, reason: any) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  const generateKeyPair = async () => {
    try {
      const seed = props.seedPhrase;
      const seedArray = seed.split(' ');
      setSeedPhrase(seedArray);
      props.setSeedPhrase(seed, 2);
    } catch (error) {
      console.error('Error generating key pair:', error);
    }
  };

  const toggleVisibility = () => {
    generateKeyPair();
    if (!firstClick) {
      // Enable continue button on first click
      setFirstClick(true);
    }
    setIsHidden(!isHidden); // Toggle visibility
  };

  const handleClick = (index: number) => {
    setVisibleWords(prev => {
      const newVisibleWords = [...prev];
      newVisibleWords[index] = !newVisibleWords[index];
      return newVisibleWords;
    });
  };

  const gotoConfirmSeedPhrase = () => {
    chrome.runtime.sendMessage({
      type: 'SEEDPHRASE_REVEALED',
      data: true,
    });
    navigate('/confirm-seed-phrase');
  };

  return (
    <div className="flex flex-col">
      <NavBar />
      <div className="p-8 w-full ClearSans">
        <SignupStepper activeStep={1} />
        <div className="flex justify-center items-center">
          <div className="flex w-11/12 justify-center">
            <div style={{ padding: '7rem 1rem 10rem 7rem' }} className="w-1/2">
              <p className="mt-3 font-medium text-lg">🌱 What is a Seed Phrase?</p>
              <p className="mt-3 text-slate-400 text-base">
                Your Secret Recovery Phrase is a 12-word sequence, the 'master key' to your wallet and funds.
              </p>
              <p className="mt-7 font-medium text-lg">📌 How to Keep Your Seed Phrase Safe:</p>
              <p className="mt-3 text-slate-400 text-base">1. Save it in a password manager.</p>
              <p className=" text-slate-400 text-base">2. Store it in a secure deposit box. </p>
              <p className=" text-slate-400 text-base">3. Write it down and hide copies in multiple secret spots.</p>
              <p className="mt-7 font-medium text-lg">❌ Should You Share Your Seed Phrase?</p>
              <p className="mt-3 text-slate-400 text-base">
                Never, ever share your Secret Recovery Phrase, not even with Kalp Wallet. It's for your eyes only!
              </p>

              <div className="mt-7 w-full flex justify-center">
                <button
                  onClick={gotoConfirmSeedPhrase}
                  type="submit"
                  disabled={!firstClick} // Continue button is enabled after the first hide button click
                  style={{
                    background: !firstClick ? '#E6E9EF' : 'linear-gradient(to right,  #EF5F14, #E88947)',
                  }}
                  className={`flex w-1/2 h-16 justify-center items-center rounded-full px-3 py-1.5 text-base font-bold leading-normal ${!firstClick ? '' : 'text-white'} shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}>
                  Continue
                </button>
              </div>
            </div>

            <div style={{ padding: '7rem 7rem 7rem 0' }} className="w-1/2 flex items-center flex-col">
              <div
                className={`w-[25rem] h-full ${isHidden ? 'bg-[#00000099]' : ''} flex justify-center items-center rounded-[20px]`}>
                <div className="w-full mt-5 relative flex items-center justify-center h-1/2">
                  {isHidden ? (
                    <div
                      onClick={toggleVisibility}
                      className="flex flex-col justify-center items-center absolute h-full p-4 rounded z-10">
                      <button className="flex items-center justify-center">
                        <button className="flex items-center justify-center">
                          <VisibilityPassword color="white" width="3rem" height="3rem" />
                        </button>
                      </button>
                      <p className="mt-7 font-bold text-2xl text-white">Tap to reveal your seed phrase</p>
                      <p className="mt-3 text-lg text-justify text-white">Make sure no one is watching your screen.</p>
                    </div>
                  ) : null}

                  <div className="absolute w-full">
                    <div className={`grid grid-cols-3 gap-x-8 gap-y-4 ${isHidden ? 'blur-md' : ''}`}>
                      {seedPhrase.map((word, index) => (
                        <div
                          key={index}
                          onClick={() => handleClick(index)}
                          className="w-full h-10 flex items-center justify-center border border-gray-300 rounded-lg cursor-pointer select-none mt-1">
                          <span className="text-base">
                            {index + 1}. {word}
                          </span>
                        </div>
                      ))}
                    </div>
                    {!isHidden && (
                      <div className="flex w-full justify-end mt-6">
                        <div
                          onClick={copyToClipboard}
                          className="flex items-center bg-gray-200 rounded-lg mb-4 cursor-pointer">
                          <IconButton style={{ color: 'black' }}>
                            <CopyIcon />
                          </IconButton>
                          <Snackbar
                            open={open}
                            autoHideDuration={6000}
                            onClose={handleClose}
                            message="Seedphrase copied"
                          />
                          <p className="text-sm mr-2">Copy</p>
                        </div>
                        {/* <div
                    onClick={toggleVisibility}
                    className="flex ml-2 items-center bg-gray-200 rounded-[5px] mb-4 cursor-pointer">
                    <IconButton style={{ color: 'black' }}>
                      <VisibilityOff />
                    </IconButton>
                    <p className="text-sm mr-2">Hide</p>
                  </div> */}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    seedPhrase: state.passwordReducer.seedPhrase,
    page: state.passwordReducer.page,
  };
};

const mapDispatchToProps = {
  setSeedPhrase,
};

export default connect(mapStateToProps, mapDispatchToProps)(SecureWallet);
