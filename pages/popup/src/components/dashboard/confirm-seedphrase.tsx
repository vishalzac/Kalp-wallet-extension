import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CircularProgress } from '@mui/material';
import SignupStepper from './../stepper';
import { connect } from 'react-redux';
import { setConfirmSeedPhrase, setCertsAndAddress } from '@src/Action/passwordAction';
import {
  createCsr,
  getEnrollmentId,
  getKeyPairFromSeedPhrase,
  getSeedPhrase,
  registerAndEnrollUser,
} from 'kalp-wallet-ts';
import { ArrowBackIos, CloseSharp } from '@mui/icons-material';
import NavBar from './nav';

const initialSeedPhrase = Array(6).fill('');

// Define the interface for props
interface Network {
  networkName: string;
  nglURL: string;
  channelName: string;
  nglChannelName: string;
  isTestNet: boolean;
}

interface ConfirmSeedphraseProps {
  seedPhrase: string;
  networks: Network[];
  setConfirmSeedPhrase: (step: number) => void;
  setCertsAndAddress: (
    enrollmentID: string,
    pemPrivateKey: string,
    pemPublicKey: string,
    createCSRKey: string,
    certificates: Array<{ networkName: string; certificate: string }>,
  ) => void;
}

const ConfirmSeedphrase: React.FC<ConfirmSeedphraseProps> = props => {
  const navigate = useNavigate();
  // console.log('props', props);
  const [loading, setLoading] = useState<boolean>(false);
  const [seedPhrase, setSeedPhrase] = useState<string[]>(initialSeedPhrase);
  const [initialIndices, setInitialIndices] = useState<number[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>(Array(6).fill(-1));
  const [isHidden, setIsHidden] = useState(true);
  const [confirmSeedPhrase, setConfirmSeedPhrase] = useState<string[]>([]);
  const [selectionOrder, setSelectionOrder] = useState<string[]>(Array(6).fill(''));
  const [allSelected, setAllSelected] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  // console.log('selection order', selectedIndices, selectionOrder);

  const handleConfirmSeedPhrase = async () => {
    setLoading(true);
    if (allSelected) {
      if (checkSeedPhrase()) {
        const { pemPublicKey, pemPrivateKey } = await getKeyPairFromSeedPhrase(props.seedPhrase);
        const enrollmentID = await getEnrollmentId(pemPublicKey);
        const createCSRKey = createCsr(enrollmentID, pemPrivateKey, pemPublicKey);

        chrome.runtime.sendMessage({
          type: `ENROLLMENT_ID`,
          message: enrollmentID,
        });
        localStorage.setItem('enrollmentId', enrollmentID);
        localStorage.setItem('csr', createCSRKey);
        localStorage.setItem('privateKey', pemPrivateKey);
        localStorage.setItem('publicKey', pemPublicKey);

        const certificates = await Promise.all(
          props.networks.map(async network => {
            const certificate = await registerAndEnrollUser(
              network.networkName,
              network.nglURL,
              network.nglChannelName,
              enrollmentID,
              createCSRKey,
            );
            return { networkName: network.networkName, certificate };
          }),
        );

        props.setCertsAndAddress(enrollmentID, pemPrivateKey, pemPublicKey, createCSRKey, certificates);
        props.setConfirmSeedPhrase(3);
        chrome.runtime.sendMessage({ type: 'SEEDPHRASE_CONFIRMED', data: true });
        setLoading(false);

        navigate('/dash/congratulations');
      } else {
        setLoading(false);
        setErrorMessage('The seed phrase is incorrect. Please try again.');
        resetSelection();
      }
    }
  };

  const resetSelection = () => {
    setSelectionOrder(Array(6).fill(''));
    setSelectedIndices(Array(6).fill(-1));
    setSeedPhrase(Array(6).fill(''));
    setIsHidden(true);
  };

  const checkSeedPhrase = () => {
    const correctSeedPhrase = props.seedPhrase.split(' ');
    for (let i = 0; i < 6; i++) {
      if (correctSeedPhrase[initialIndices[i]] !== selectionOrder[i]) {
        return false;
      }
    }
    return true;
  };

  useEffect(() => {
    createConfirmSeedPhrase();
  }, []);

  useEffect(() => {
    const allSelected = seedPhrase.every(word => word !== '');
    setIsHidden(!allSelected);
    setAllSelected(allSelected);
  }, [seedPhrase]);

  const createConfirmSeedPhrase = async () => {
    const seed = await getSeedPhrase();
    const seedArray = seed.split(' ');
    const selectedWordsArray1 = getRandomWordsAndIndices(props.seedPhrase.split(' '));
    const indicesArray1 = selectedWordsArray1.map(item => item.index);
    setInitialIndices(indicesArray1);

    const wordsArray1 = selectedWordsArray1.map(item => item.word);
    const selectedWordsArray2 = getRandomWordsAndIndices(seedArray);
    const wordsArray2 = selectedWordsArray2.map(item => item.word);

    const combinedArray = [...wordsArray1, ...wordsArray2];
    const shuffledArray = shuffleArray(combinedArray);

    setConfirmSeedPhrase(shuffledArray);
  };

  const handleOptionClick = (word: string, index: number) => {
    if (selectedIndices.includes(index)) return;

    const emptyIndex = seedPhrase.findIndex(w => w === '');
    if (emptyIndex !== -1) {
      const newSeedPhrase = [...seedPhrase];
      newSeedPhrase[emptyIndex] = word;
      setSeedPhrase(newSeedPhrase);

      const newSelectedIndices = [...selectedIndices];
      newSelectedIndices[emptyIndex] = index;
      setSelectedIndices(newSelectedIndices);

      const newSelectionOrder = [...selectionOrder];
      newSelectionOrder[emptyIndex] = word;
      setSelectionOrder(newSelectionOrder);
      setErrorMessage('');
    }
  };

  const handleRemoveWord = (index: number) => {
    const newSeedPhrase = [...seedPhrase];
    const newSelectedIndices = [...selectedIndices];
    const newSelectionOrder = [...selectionOrder];

    newSeedPhrase[index] = '';
    newSelectedIndices[index] = -1;
    newSelectionOrder[index] = '';

    setSeedPhrase(newSeedPhrase);
    setSelectedIndices(newSelectedIndices);
    setSelectionOrder(newSelectionOrder);
    setErrorMessage('');
  };

  const goBack = () => {
    navigate('/dash/secure-wallet');
  };

  return (
    <div className="flex flex-col">
      <NavBar />
      <div className="basis-1/6 flex mb-6 mt-8 ml-8 clearsans">
        <div onClick={goBack} className="flex justify-start items-center cursor-pointer">
          <ArrowBackIos className="mr-2 text-black" />
          <div className="text-black font-semibold text-base hover:text-gray-800">Go back</div>
        </div>
      </div>
      <div className="pt-12 p-8 w-full clearsans">
        <SignupStepper activeStep={2} />
        <div className="flex justify-center flex-col items-center">
          <p className="mt-12 font-bold text-xl">Confirm Seed Phrase</p>
          <div className="flex justify-center">
            <div className="w-1/2 p-12">
              <Card
                variant="outlined"
                className="w-full p-3 mt-4"
                style={{ borderRadius: '0.35rem' }}
                sx={{ borderRadius: 3, height: '70%' }}>
                <p className="text-base">Select each word in the order it was presented to you</p>
                <div className="grid grid-cols-3 gap-x-8 gap-y-4 mt-3">
                  {seedPhrase.map((word, index) => (
                    <div
                      key={index}
                      className={`relative w-full h-10 flex items-center justify-center border border-dashed border-gray-300 rounded-lg select-none mt-1 ${
                        word ? 'bg-[#CDF9D0]' : ''
                      }`}>
                      {word && (
                        <button
                          onClick={() => handleRemoveWord(index)}
                          className="absolute p-1"
                          style={{
                            backgroundColor: 'white',
                            borderRadius: '50%',
                            border: '1px solid #E7E7E7',
                            width: '20px',
                            height: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            top: '-10px',
                            right: '-10px',
                          }}>
                          <CloseSharp style={{ fontSize: '16px' }} />
                        </button>
                      )}
                      <span className="text-base">{word || `${initialIndices[index] + 1}`}</span>
                    </div>
                  ))}
                </div>
              </Card>
              {errorMessage && <div className="flex justify-center text-red-500 text-sm mt-1">{errorMessage}</div>}
              <div className="mt-5 flex space-x-4">
                <button
                  onClick={handleConfirmSeedPhrase}
                  type="submit"
                  disabled={!allSelected}
                  style={{
                    background: allSelected ? 'linear-gradient(to right, #EF5F14, #E88947)' : '#e5e7eb',
                  }}
                  className={`flex h-16 items-center w-full justify-center rounded-full px-3 py-1.5 text-base font-bold leading-6 shadow-sm ${
                    allSelected ? 'text-white' : 'text-black'
                  } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}>
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Continue'}
                </button>
              </div>
            </div>
            <div style={{ padding: '3rem' }} className="w-1/2 flex items-center flex-col">
              <div className="grid grid-cols-3 gap-x-8 gap-y-4 mt-3">
                {confirmSeedPhrase.map((word, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(word, index)}
                    className={`w-full mt-2 p-6 h-10 flex items-center justify-center border rounded-lg ${selectedIndices.includes(index) ? '' : 'cursor-pointer'} select-none ${
                      selectedIndices.includes(index)
                        ? 'border-green-500 opacity-50 cursor-not-allowed'
                        : 'border-gray-300'
                    }`}>
                    <span className="text-base">{word}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getRandomWordsAndIndices = (array: string[]): { word: string; index: number }[] => {
  const selectedWordsAndIndices: { word: string; index: number }[] = [];
  const indices = new Set<number>();

  while (selectedWordsAndIndices.length < 6) {
    const randomIndex = Math.floor(Math.random() * array.length);

    if (!indices.has(randomIndex)) {
      indices.add(randomIndex);
      selectedWordsAndIndices.push({ word: array[randomIndex], index: randomIndex });
    }
  }

  return selectedWordsAndIndices;
};

const shuffleArray = (array: any) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    seedPhrase: state.passwordReducer.seedPhrase,
    network: state.passwordReducer.network,
    networks: state.passwordReducer.networks,
  };
};

const mapDispatchToProps = {
  setConfirmSeedPhrase,
  setCertsAndAddress,
};

export default connect(mapStateToProps, mapDispatchToProps)(ConfirmSeedphrase);
