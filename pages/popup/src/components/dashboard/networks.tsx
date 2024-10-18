import React, { useState } from 'react';
import { Box, Button, Divider, List, ListItem, ListItemButton, ListItemText, Modal } from '@mui/material';
import { connect } from 'react-redux';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import { addNetwork, removeNetwork, setCertsAndAddress, updateNetworkField } from '@src/Action/passwordAction';
import { enrollCsr, getSecret, registerAndEnrollUser } from 'kalp-wallet-ts';

const AddNetworkForm = (props: any) => {
  const defaultNetwork = props.networks?.find((network: any) => network.networkName === 'Kalp Testnet') || {
    networkName: '',
    rpcURL: '',
    nglURL: '',
    channelName: '',
    nglChannelName: '',
  };
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [openModal, setOpenModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const handleCloseModal = () => {
    setOpenModal(false);
    setSuccess(false);
    setError(null);
    setSelectedNetwork(defaultNetwork);
  };

  const [selectedNetwork, setSelectedNetwork] = useState(defaultNetwork);
  const [isAddingNewNetwork, setIsAddingNewNetwork] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFieldChange = (fieldName: string, value: string) => {
    const trimmedValue = value.trim(); // Remove leading and trailing spaces
    setSelectedNetwork({ ...selectedNetwork, [fieldName]: trimmedValue });
    setError(null);
  };

  const handleRemove = () => {
    props.removeNetwork(selectedNetwork.networkName, selectedNetwork.network);
    setSelectedNetwork(defaultNetwork);
  };
  const checkUserRegistration = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`https://stg-userreg-gov.p2eppl.com/pki/isuserregistered`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          enrollmentid: props.enrollmentId,
          channel: selectedNetwork.nglChannelName,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to check user registration');
      }

      const data = await res.json();
      setResponse(data);
      return data.isregistered;
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: any) => {
    event.preventDefault();

    const networkExists = props.networks.some((network: any) => network.networkName === selectedNetwork.networkName);

    if (isAddingNewNetwork && networkExists) {
      setError('A network with this name already exists. Please choose a different name.');
      return;
    }

    try {
      if (isAddingNewNetwork) {
        const isRegistered = await checkUserRegistration();

        let certificate;
        if (isRegistered) {
          const userSecret = await getSecret(props.enrollmentId);

          // If the user is already registered, just enroll them
          certificate = await enrollCsr(
            selectedNetwork.networkName,
            selectedNetwork.nglURL,
            selectedNetwork.nglChannelName,
            props.enrollmentId,
            userSecret,
            props.createCSRKey,
          );
        } else {
          // If not registered, register and enroll them
          certificate = await registerAndEnrollUser(
            selectedNetwork.networkName,
            selectedNetwork.nglURL,
            selectedNetwork.nglChannelName,
            props.enrollmentId,
            props.createCSRKey,
          );
        }
        props.setCertsAndAddress(props.enrollmentId, props.pemPrivateKey, props.pemPublicKey, props.createCSRKey, [
          { networkName: selectedNetwork.networkName, certificate },
        ]);

        props.addNetwork(
          selectedNetwork.networkName,
          selectedNetwork.network,
          selectedNetwork.rpcURL,
          selectedNetwork.nglURL,
          selectedNetwork.channelName,
          selectedNetwork.nglChannelName,
          false,
        );
      } else {
        for (const [key, value] of Object.entries(selectedNetwork)) {
          props.updateNetworkField(selectedNetwork.networkName, key, value);
        }
      }

      setSuccess(true);
    } catch (err) {
      setSuccess(false);
      setError('Failed to add the network. Please try again.');
    } finally {
      setOpenModal(true);
    }

    setIsAddingNewNetwork(false);
  };

  const handleNetworkClick = (network: any) => {
    setSelectedNetwork(network);
    setIsAddingNewNetwork(false);
    setError(null);
  };

  const handleAddNetworkClick = () => {
    setSelectedNetwork({ networkName: '', rpcURL: '', nglURL: '', channelName: '', nglChannelName: '' });
    setIsAddingNewNetwork(true);
    setError(null);
  };

  const handleBackButtonClick = () => {
    setSelectedNetwork(defaultNetwork);
    setIsAddingNewNetwork(false);
  };

  const mainNets = props.networks?.filter((network: any) => !network.isTestNet) || [];
  const testNets = props.networks?.filter((network: any) => network.isTestNet) || [];

  return (
    <div className="clearsans p-6">
      <Box className="flex justify-center">
        <img src={logoImage} alt="Logo" style={{ width: '4rem', height: 'auto' }} />
        <p className="flex items-center ml-2 text-3xl">KALP WALLET</p>
      </Box>

      <div>
        <div className="flex w-full justify-between items-center my-4">
          <h2 className="text-xl font-semibold leading-7 text-black">
            {isAddingNewNetwork ? 'Add a New Network' : 'Networks'}
          </h2>

          <div>
            {!isAddingNewNetwork && (
              <button
                onClick={handleAddNetworkClick}
                style={{
                  background: 'linear-gradient(to right, #EF5F14, #E88947)',
                }}
                className="rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm mr-3">
                Add Network
              </button>
            )}
            {isAddingNewNetwork ||
            selectedNetwork.networkName === 'Kalp Testnet' ||
            selectedNetwork.networkName === 'Kalp Mainnet' ? null : (
              <button
                onClick={handleRemove}
                style={{
                  background: 'linear-gradient(to right, #EF5F14, #E88947)',
                }}
                className="rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm">
                Remove Network
              </button>
            )}
          </div>
        </div>
        <Divider className="my-4" />

        <Box className="flex space-x-4">
          <Box className="w-1/4" style={{ paddingTop: '2.5rem' }}>
            <List component="nav">
              {mainNets.map((network: any) => (
                <ListItem disablePadding key={network.networkName}>
                  <ListItemButton
                    onClick={() => handleNetworkClick(network)}
                    selected={!isAddingNewNetwork && network.networkName === selectedNetwork.networkName}
                    style={{
                      backgroundColor:
                        !isAddingNewNetwork && network.networkName === selectedNetwork.networkName
                          ? '#E0E0E0'
                          : 'transparent',
                      borderRadius: '10px',
                    }}>
                    <ListItemText
                      primary={network.networkName}
                      primaryTypographyProps={{
                        style: {
                          fontFamily:
                            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                          fontSize: '0.875rem',
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>

            <h2 className="mt-6 text-base font-semibold leading-7 text-black">Test Networks</h2>
            <Divider className="my-4" />
            <List component="nav">
              {testNets.map((network: any) => (
                <ListItem disablePadding key={network.networkName}>
                  <ListItemButton
                    onClick={() => handleNetworkClick(network)}
                    selected={!isAddingNewNetwork && network.networkName === selectedNetwork.networkName}
                    style={{
                      backgroundColor:
                        !isAddingNewNetwork && network.networkName === selectedNetwork.networkName
                          ? '#E0E0E0'
                          : 'transparent',
                      borderRadius: '10px',
                    }}>
                    <ListItemText
                      primary={network.networkName}
                      primaryTypographyProps={{
                        style: {
                          fontFamily:
                            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                          fontSize: '0.875rem',
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>

          <Divider orientation="vertical" flexItem />

          <Box className="w-3/4">
            <form onSubmit={handleSubmit}>
              <div className="space-y-12">
                <div className="border-b border-gray-900/10 pb-12">
                  <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3">
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium leading-6 text-black">Network name</label>
                      <div className="mt-2">
                        <input
                          type="text"
                          name="network-name"
                          id="network-name"
                          value={selectedNetwork.networkName}
                          onChange={e => handleFieldChange('networkName', e.target.value)}
                          className="block w-full p-4 rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium leading-6 text-black">New RPC URL</label>
                      <div className="mt-2">
                        <input
                          type="text"
                          name="rpc-url"
                          id="rpc-url"
                          value={selectedNetwork.rpcURL}
                          onChange={e => handleFieldChange('rpcURL', e.target.value)}
                          className="block w-full p-4 rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium leading-6 text-black">Network Governance URL</label>
                      <div className="mt-2">
                        <input
                          type="text"
                          name="ngl-url"
                          id="ngl-url"
                          value={selectedNetwork.nglURL}
                          onChange={e => handleFieldChange('nglURL', e.target.value)}
                          className="block w-full p-4 rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium leading-6 text-black">Channel Name</label>
                      <div className="mt-2">
                        <input
                          type="text"
                          name="channel-name"
                          id="channel-name"
                          value={selectedNetwork.channelName}
                          onChange={e => handleFieldChange('channelName', e.target.value)}
                          className="block w-full p-4 rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium leading-6 text-black">NGL Channel Name</label>
                      <div className="mt-2">
                        <input
                          type="text"
                          name="channel-name"
                          id="channel-name"
                          value={selectedNetwork.nglChannelName}
                          onChange={e => handleFieldChange('nglChannelName', e.target.value)}
                          className="block w-full p-4 rounded-md border-0 py-1.5 text-black shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Divider className="mt-6" />

              <div className="mt-6 flex items-center justify-end gap-x-6">
                {error && <div className="text-red-600">{error}</div>}
                {isAddingNewNetwork && (
                  <button
                    type="button"
                    className="text-sm font-semibold leading-6 text-black"
                    onClick={handleBackButtonClick}>
                    Back
                  </button>
                )}
                <Button
                  type="submit"
                  style={{
                    background: 'linear-gradient(to right, #EF5F14, #E88947)',
                  }}
                  variant="contained">
                  {isAddingNewNetwork ? 'Add' : 'Save'}
                </Button>
              </div>
            </form>
          </Box>
        </Box>
      </div>
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-title"
        aria-describedby="modal-description">
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            textAlign: 'center',
          }}>
          {success ? (
            <>
              <p className="clearsans">Network Added Successfully!</p>
              <p className="clearsans">The new network has been added to your wallet.</p>
            </>
          ) : (
            <>
              <p className="clearsans">Failed to Add Network</p>
              <p className="clearsans">There was an error adding the network. Please try again.</p>
            </>
          )}

          <Button
            onClick={handleCloseModal}
            variant="contained"
            sx={{ mt: 2, background: 'linear-gradient(to right, #EF5F14, #E88947)' }}>
            Close
          </Button>
        </Box>
      </Modal>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  enrollmentId: state.passwordReducer.enrollmentId,
  networks: state.passwordReducer.networks,
  pemPrivateKey: state.passwordReducer.pemPrivateKey,
  createCSRKey: state.passwordReducer.createCSRKey,
  pemPublicKey: state.passwordReducer.pemPublicKey,
  certsAndKeys: state.passwordReducer.certsAndKeys,
});
const mapDispatchToProps = (dispatch: any) => ({
  addNetwork: (
    networkName: string,
    network: string,
    rpcURL: string,
    nglURL: string,
    channelName: string,
    nglChannelName: string,
    isTestNet: boolean,
  ) => dispatch(addNetwork(networkName, network, rpcURL, nglURL, channelName, nglChannelName, isTestNet)),
  updateNetworkField: (networkName: string, field: string, value: string) =>
    dispatch(updateNetworkField(networkName, field, value)),
  setCertsAndAddress: (
    enrollmentId: string,
    pemPrivateKey: string,
    pemPublicKey: string,
    createCSRKey: string,
    certificates: Array<{ networkName: string; certificate: string }>,
  ) => dispatch(setCertsAndAddress(enrollmentId, pemPrivateKey, pemPublicKey, createCSRKey, certificates)),
  removeNetwork: (networkName: string, network: string) => dispatch(removeNetwork(networkName, network)),
});

export default connect(mapStateToProps, mapDispatchToProps)(AddNetworkForm);
