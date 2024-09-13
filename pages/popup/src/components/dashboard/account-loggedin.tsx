import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { setNetwork } from '@src/Action/passwordAction';

const AccountLoggedin: React.FC = props => {
  return (
    <h1 className="flex justify-center items-center h-screen font-bold text-5xl">
      Please go to kalp wallet extension to proceed further{' '}
    </h1>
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
    networks: state.passwordReducer.networks,
    certsAndKeys: state.passwordReducer.certsAndKeys,
    createCSRKey: state.passwordReducer.createCSRKey,
  };
};

const mapDispatchToProps = {
  setNetwork,
};

export default connect(mapStateToProps, mapDispatchToProps)(AccountLoggedin);
