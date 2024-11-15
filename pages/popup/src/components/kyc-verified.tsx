import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import hourglassImage from './../assets/hourglass.jpeg';
import { Box } from '@mui/material';
import { setKYCed } from '@src/Action/passwordAction';

interface Props {
  enrollmentId: string;
  setKYCed: (status: boolean, step: number) => void;
}

const KYCVerified: React.FC<Props> = props => {
  const navigate = useNavigate();
  // const [current, setCurrent] = useState(0);

  useEffect(() => {
    const callApi = async () => {
      const response = await fetch('https://stg-kafka-interface.p2eppl.com/kafkainterface/kyc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          docType: 'kyc',
          userId: props.enrollmentId,
          kycId: props.enrollmentId,
          kycHash: '',
          isAbove18: true,
          isAbove21: true,
          isAbove60: false,
          gender: 'Male',
          kycProvider: 'OneTrust',
          region: 'APAC',
          country: 'India',
        }),
      });

      const data = await response.json();
      // console.log('KYC data', data, data.status);
      if (data.status === 200) {
        props.setKYCed(true, 5);
      }
    };

    callApi();
  }, []);
  const gotoKYCVerification = () => {
    navigate('/home'); // Navigate to the /about route
  };

  return (
    <>
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Box className="flex justify-center">
            <img src={hourglassImage} alt="Logo" style={{ width: '90%', height: 'auto' }} />
          </Box>
          <p className="mt-4 text-center font-bold text-base">KYC Verification In Progress</p>
          <p className="mt-3 text-center text-slate-400">Your KYC is under process to verify</p>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <div>
            <button
              onClick={gotoKYCVerification}
              type="submit"
              style={{
                background: 'linear-gradient(to right, #EF5F14, #E88947)',
              }}
              className="flex w-full justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              Next
            </button>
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
    seedPhrase: state.passwordReducer.seedPhrase,
    isLoggedIn: state.passwordReducer.isLoggedIn,
    isSignedUp: state.passwordReducer.isSignedUp,
    enrollmentId: state.passwordReducer.enrollmentId,
  };
};

const mapDispatchToProps = {
  setKYCed,
};

export default connect(mapStateToProps, mapDispatchToProps)(KYCVerified);
