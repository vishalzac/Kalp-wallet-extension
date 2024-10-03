import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ContentCopy, VisibilityOff } from '@mui/icons-material';
interface ViewSeedPhraseProps {
  seedPhrase: string;
}

const ViewSeedPhrase: React.FC<ViewSeedPhraseProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  const handleBackClick = () => {
    navigate('/Settings'); // Navigate back to the previous page
  };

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
      .then(() => {})
      .catch(err => {
        console.error('Failed to copy seed phrase: ', err);
      });
  };

  const [visibleWords, setVisibleWords] = useState<boolean[]>(Array(12).fill(false));
  const [isHidden, setIsHidden] = useState(true);
  const gotoConfirmSeedPhrase = () => {
    navigate('/confirm-seed-phrase'); // Navigate to the /about route
  };
  const toggleVisibility = () => {
    console.log('isHidden', isHidden);
    setIsHidden(!isHidden);
  };
  useEffect(() => {
    const seed = props.seedPhrase;
    const seedArray = seed.split(' ');
    console.log(`Seed is: ${seed}`);
    setSeedPhrase(seedArray);
  });
  const handleClick = (index: number) => {
    setVisibleWords(prev => {
      const newVisibleWords = [...prev];
      newVisibleWords[index] = !newVisibleWords[index];
      return newVisibleWords;
    });
  };

  return (
    <Box
      className="clearsans"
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
        <p className="text-base font-bold flex justify-center" style={{ color: '#1A202C', width: '80%' }}>
          Settings
        </p>
      </Box>
      <p className="text-sm font-semibold">View SeedPhrase</p>
      <p className="text-base mt-6 font-bold">Write Down Your Seed Phrase</p>
      <Box>
        <p className="text-slate-400">
          Your Seed Phrase is your wallet's guardian. Never, ever share your Seed Phrase with anyone, not even with Kalp
          Wallet. It's for your eyes only! Protect it diligently to secure your assets.
        </p>
      </Box>
      <div className="w-full mt-5 relative flex items-center justify-center h-1/2">
        {isHidden ? (
          <div
            onClick={toggleVisibility}
            className="flex flex-col justify-center items-center absolute h-full p-4 rounded z-10">
            <button className="flex items-center justify-center">
              <VisibilityOff sx={{ fontSize: '4rem' }} />
            </button>

            <p className="mt-7 font-bold text-base">Tap to reveal your seed phrase</p>

            <p className="mt-3 text-sm text-justify text-slate-400">Make sure no one is watching your screen.</p>
          </div>
        ) : null}

        <div className="absolute w-full">
          <div className={`grid grid-cols-3 gap-2 ${isHidden ? 'blur-md' : ''}`}>
            {seedPhrase.map((word, index) => (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className="w-full h-10 flex items-center justify-center border border-gray-300 rounded cursor-pointer select-none mt-1">
                <span className="text-base">{word}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!isHidden && (
        <div className="flex justify-end">
          <IconButton onClick={copyToClipboard} style={{ color: 'black' }}>
            <ContentCopy />
          </IconButton>
        </div>
      )}
    </Box>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
    page: state.passwordReducer.page,
    seedPhrase: state.passwordReducer.seedPhrase,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    isKYCed: state.passwordReducer.isKYCed,
    enrollmentId: state.passwordReducer.enrollmentId,
    network: state.passwordReducer.network,
    connectedDapps: state.passwordReducer.connectedDapps,
  };
};

export default connect(mapStateToProps, null)(ViewSeedPhrase);
