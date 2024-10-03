import React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { DeleteOutlineOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { resetAppState } from '@src/Action/passwordAction';

const Settings = () => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const dispatch = useDispatch();

  const handleBackClick = () => {
    navigate('/ProfileSidebar'); // Navigate back to the previous page
  };

  const removeWallet = () => {
    dispatch(resetAppState());
    localStorage.clear();
    chrome.runtime.sendMessage({ type: 'CLEAR_STORAGE' }, response => {
      if (response.success) {
        console.log('Background storage cleared.');
        chrome.runtime.reload();
      } else {
        console.error('Failed to clear background storage.');
      }
    });
  };

  const gotoViewSeedPhrase = () => {
    navigate('/view-seedphrase');
  };

  const gotoConnectedDapps = () => {
    navigate('/connected-dapps');
  };

  const openNetworksTab = () => {
    chrome.runtime.sendMessage({
      type: 'NETWORKS_TAB',
      data: true,
    });
  };
  return (
    <div className="flex flex-col items-start p-4" style={{ padding: '16px', width: '22.5rem', height: '37rem' }}>
      {/* Back Arrow and Title */}
      <div className="flex items-center w-full mb-4">
        <IconButton onClick={handleBackClick}>
          <ArrowBackIosIcon style={{ fontSize: '1rem', color: 'black' }} />
        </IconButton>
        <p className="clearsans text-base font-bold flex justify-center w-3/4">Settings</p>
      </div>
      {/* Security & Privacy Section */}
      <div className="w-full mt-2">
        <p className="text-gray-600 text-sm font-semibold mb-2">Security & Privacy</p>

        <List component="nav">
          {/* <ListItem style={{ margin: '1em', cursor: 'pointer' }}>
            <ListItemText primary="Change Password" primaryTypographyProps={{ style: { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', fontSize: '0.875rem' } }} />
            <ListItemIcon style={{ justifyContent: 'center' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider /> */}

          <ListItem
            onClick={gotoViewSeedPhrase}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="View Seed Phrase"
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: '0.875rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'center' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider />

          <ListItem
            onClick={gotoConnectedDapps}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="Connected DApps"
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: '0.875rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'center' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          <Divider />
          <ListItem
            onClick={openNetworksTab}
            style={{
              margin: '1rem',
              cursor: 'pointer',
              transition: '#d2d1d1 0.3s ease',
              borderRadius: '8px', // Add rounded corners
              width: '90%',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d2d1d1')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
            <ListItemText
              primary="Networks"
              primaryTypographyProps={{
                style: {
                  fontFamily:
                    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: '0.875rem',
                },
              }}
            />
            <ListItemIcon style={{ justifyContent: 'center' }}>
              <ArrowForwardIosIcon style={{ fontSize: '1rem', color: 'black' }} />
            </ListItemIcon>
          </ListItem>

          {/* Auto Lock Section */}
          {/* <ListItem>
            <ListItemText
              primary="Auto Lock"
              secondary="Choose wallet lock time : 5min"
              primaryTypographyProps={{ style: { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', fontSize: '0.875rem' } }}
              secondaryTypographyProps={{ style: { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', fontSize: '0.7rem', wordSpacing: '-3px', color: 'grey' } }}
            />
            <FormControl variant="outlined" className="min-w-[100px]">
              <InputLabel className="clearsans">5 Min</InputLabel>
              <Select
                label="5 Min"
                defaultValue="5 Min"
              >
                <MenuItem value="1 Min">1 Min</MenuItem>
                <MenuItem value="5 Min">5 Min</MenuItem>
                <MenuItem value="10 Min">10 Min</MenuItem>
                <MenuItem value="15 Min">15 Min</MenuItem>
              </Select>
            </FormControl>
          </ListItem> */}
        </List>
      </div>

      <Divider className="w-full mt-4" />

      {/* Remove Wallet Section */}
      <div className="w-full mt-4">
        <ListItem onClick={removeWallet} style={{ cursor: 'pointer' }}>
          <ListItemText
            primary="Remove Wallet"
            secondary="This will permanently remove the wallet"
            primaryTypographyProps={{
              style: {
                fontFamily:
                  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontSize: '0.875rem',
                color: 'red',
              },
            }}
            secondaryTypographyProps={{
              style: {
                fontFamily:
                  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontSize: '0.7rem',
                wordSpacing: '-3px',
                color: 'grey',
              },
            }}
          />
          <ListItemIcon style={{ justifyContent: 'center' }}>
            <DeleteOutlineOutlined style={{ fontSize: '1.5rem', color: 'red' }} />
          </ListItemIcon>
        </ListItem>
      </div>
    </div>
  );
};

export default Settings;
