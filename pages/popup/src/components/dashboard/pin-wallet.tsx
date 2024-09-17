import { Box, Card } from '@mui/material';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { setIsLoggedIn } from '@src/Action/passwordAction';
import Pinwallet1 from './../../assets/websiteicn-02.png';
import Pinwallet2 from './../../assets/websiteicn-01.png';
import NavBar from './nav';

interface Props {
  password: string;
  setIsLoggedIn: (status: boolean) => void;
}

const PinWallet: React.FC<Props> = props => {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0); // Track the current image
  const images = [Pinwallet1, Pinwallet2]; // Array of images
  const [buttonLabel, setButtonLabel] = useState('Next'); // Track button label

  const handleNext = () => {
    if (currentImage < images.length - 1) {
      setCurrentImage(currentImage + 1); // Show next image
      if (currentImage === images.length - 2) setButtonLabel('Done'); // Change button to "Done"
    } else {
      chrome.runtime.sendMessage({
        type: 'ACCOUNT_UP',
        data: true,
      });
      navigate('/dash/home'); // Navigate to dashboard when "Done" is clicked
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <NavBar />
      <div className="flex items-center justify-center bg-white h-screen">
        <Card
          variant="outlined"
          className="flex bg-white"
          sx={{ borderRadius: '1em', width: '45rem', height: '40rem' }}>
          <div className="flex-1 flex flex-col p-8 justify-center items-center">
            <div className="mt-10">
              <div className="flex flex-col justify-center items-center">
                <p className="font-extrabold text-3xl flex justify-center">Wallet installation is complete!🎉</p>
                <p className="text-sm mb-8 text-center mt-3 flex justify-center">
                  Pin Kalp Wallet on your browser so it's accessible and easy to view transaction confirmations.
                </p>

                {/* Carousel */}
                <Box className="relative w-full rounded-lg flex justify-center items-center overflow-hidden mb-7">
                  <Box
                    className={`w-full flex transition-transform duration-500 ease-in-out transform`}
                    style={{ transform: `translateX(-${currentImage * 100}%)` }} // Move to the current image
                  >
                    {images.map((image, index) => (
                      <Box key={index} className="w-full flex-shrink-0">
                        <img src={image} alt={`Step ${index + 1}`} className="w-full h-full object-contain" />
                      </Box>
                    ))}
                  </Box>
                </Box>

                {/* Carousel Indicators */}
                <div className="flex justify-center space-x-2 mb-4">
                  {images.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 w-2 rounded-full ${index === currentImage ? 'bg-black' : 'bg-gray-400'}`}
                    />
                  ))}
                </div>

                {/* Next/Done Button */}
                <div className="mt-2 w-1/2">
                  <button
                    onClick={handleNext}
                    type="button"
                    style={{
                      background: 'linear-gradient(to right, #EF5F14, #E88947)',
                    }}
                    className="flex w-full justify-center items-center rounded-full h-12 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    {buttonLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    password: state.passwordReducer.password,
  };
};

const mapDispatchToProps = {
  setIsLoggedIn,
};

export default connect(mapStateToProps, mapDispatchToProps)(PinWallet);
