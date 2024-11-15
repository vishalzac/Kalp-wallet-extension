import React, { useEffect, useState } from 'react';
import { Box, Avatar, Button, IconButton, SwipeableDrawer, Select, MenuItem, Divider } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { connect, useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import logoImage from './../assets/Logo-MaiLabs2.png';
import { addNotification, setNotificationLastId } from '@src/Action/passwordAction';
import { notification } from 'antd';

interface NotificationItemProps {
  icon: string;
  title: string;
  description: string;
  date: string;
  time: string;
  latest: boolean;
}

interface Notification {
  id: string; // Add an ID field for each notification
  created: string; // This is the time the notification was created
  title: string;
  description: string;
  icon: string;
  date?: string;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ icon, title, description, date, time, latest }) => {
  // console.log('details for notification', icon, title, description, date, time, latest);
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const [showFullDescription, setShowFullDescription] = useState(false);

  const toggleDescription = () => {
    setShowFullDescription(prevState => !prevState);
  };

  // Check if description exceeds 60 characters
  const isLongDescription = description.length > 60;
  const displayedDescription = isLongDescription && !showFullDescription ? description.slice(0, 48) : description;

  const showNotification = (title: string, description: string) => {
    // console.log('title', title, description);
    navigate('/show-notification', { state: { title, description } });
  };

  // console.log('date', date, time);
  return (
    <Box
      onClick={() => {
        if (isLongDescription) {
          showNotification(title, description);
        }
      }}
      className="flex py-4 border-b border-gray-200 cursor-pointer Clearsans items-center"
      sx={{
        width: '19.5rem', // Limiting the width of the container
        maxHeight: '37rem', // Limiting the height of the container
        overflow: 'hidden', // Prevent overflow beyond container
        cursor: isLongDescription ? 'pointer' : 'default',
      }}>
      <Avatar sx={{ width: 40, height: 40, background: '#ededed' }} className="mr-4">
        <img src={icon || logoImage} style={{ width: '50%' }} alt="icon" />
      </Avatar>
      <Box className="flex-1">
        {/* Title - wraps to 2 lines and breaks long words */}
        <p
          className="font-bold text-[0.85rem] text-black"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2, // Limit to 2 lines
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            wordBreak: 'break-word', // Break long words
          }}>
          {title}
        </p>

        {/* Description with "Read more" if it's too long */}
        <p
          className="font-normal text-sm mt-2 text-justify"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: showFullDescription ? 'none' : 2, // Toggle for full/short view
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            wordBreak: 'break-word', // Ensure long words break
          }}>
          {displayedDescription} {isLongDescription && <span className="text-blue">...Read more</span>}
        </p>

        {/* Date and time */}
        <p className="text-[0.8rem] text-gray-500 mt-2">
          {moment(`${date} ${time}`, 'DD/MM/YYYY hh:mm:ss A').format('MMMM D, h:mm A')}
        </p>
      </Box>
      {latest && <div className="w-2.5 h-2.5 bg-[#ef5f14] rounded-full"></div>}
    </Box>
  );
};

interface NotificationsProps {
  notificationList: Array<{
    id: string;
    createdTime: string;
    title?: string;
    description?: string;
    icon?: string;
  }>;
  notificationLastId: string;
  addNotification: (id: string, createdTime: string, title: string, description: string) => void;
  setNotificationLastId: (id: string) => void;
}

const Notifications: React.FC<NotificationsProps> = props => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation
  const [nID, setNID] = useState(props.notificationLastId);
  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };

  // console.log('notificationList', props.notificationList, props.notificationLastId);
  useEffect(() => {
    const latestNotification =
      props.notificationList.length > 0
        ? props.notificationList.reduce((prev, current) =>
            new Date(prev.createdTime).getTime() > new Date(current.createdTime).getTime() ? prev : current,
          )
        : { id: '0' };

    if (Number(latestNotification.id || '0') >= Number(props.notificationLastId)) {
      getLatestNotifications(latestNotification.id);
    }
  }, [props.notificationList]);

  useEffect(() => {
    props.notificationList.sort((a, b) => {
      const parseDate = (dateString: string) => {
        // Check if date string is already in ISO format (contains 'T')
        if (dateString.includes('T')) {
          return moment(dateString); // Moment can handle ISO format
        }

        // Otherwise, parse the custom date string like 'September 19 2024, 22:13'
        return moment(dateString, 'MMMM DD YYYY, HH:mm');
      };

      const dateA = parseDate(a.createdTime);
      const dateB = parseDate(b.createdTime);

      // Sort by time in descending order (latest first)
      return dateB.valueOf() - dateA.valueOf();
    });
  });

  // Function to fetch latest notifications
  const getLatestNotifications = async (lastID: string): Promise<void> => {
    try {
      const response = await fetch('https://stg-wallet-notification.p2eppl.com/notification/v1/latest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lastNotificationID: lastID,
          version: '0.0.1',
        }),
      });
      const data = await response.json();

      if (response.ok) {
        if (data.message === 'No new notifications') {
          // console.log('No new notifications');
        } else {
          // Loop through the notifications and dispatch each one to the Redux store
          // console.log('data', data);
          data.forEach((notification: Notification) => {
            if (Number(notification.id) > Number(lastID)) {
              props.addNotification(
                notification.id,
                notification.created,
                notification.title,
                notification.description,
              );
              props.setNotificationLastId(notification.id);
            }
          });
          // console.log('props notifications', props.notificationList);
        }
      } else {
        console.error('Error fetching notifications:', data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };
  const renderNotifications = (notifications: any[]) => {
    // Sort the notifications by 'createdTime'
    const sortedNotifications = notifications.sort(
      (a, b) => new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime(),
    );

    return sortedNotifications.map((notification, index) => {
      return (
        <NotificationItem
          key={index}
          icon={notification.icon}
          title={notification.title}
          description={notification.description}
          date={new Date(notification.createdTime).toLocaleDateString()}
          time={new Date(notification.createdTime).toLocaleTimeString()}
          latest={Number(notification.id) > Number(nID) ? true : false}
        />
      );
    });
  };

  return (
    <div className="p-4" style={{ width: '22.5rem', height: '37rem' }}>
      <Box
        className="Clearsans"
        sx={{
          margin: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <Box className="flex items-center mb-4 justify-between">
          <div className="flex items-center">
            <Button onClick={handleBackClick} sx={{ minWidth: 'auto', padding: 0, marginRight: '0.5rem' }}>
              <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
            </Button>
            <p className="clearsans text-lg font-bold flex justify-center w-3/4" style={{ color: '#1A202C' }}>
              Notifications
            </p>
          </div>
        </Box>
        <Box
          className="w-full bg-white"
          sx={{
            flexGrow: 1, // This allows the Box to take up all remaining vertical space
            overflowY: 'auto', // This enables the vertical scrollbar when content overflows
            maxHeight: 'calc(37rem - 4rem)', // This constrains the height and subtracts space for the header
          }}>
          {renderNotifications(props.notificationList)}
        </Box>
      </Box>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    notificationList: state.passwordReducer.notificationList,
    notificationLastId: state.passwordReducer.notificationLastId,
  };
};

const mapDispatchToProps = {
  addNotification,
  setNotificationLastId,
};

export default connect(mapStateToProps, mapDispatchToProps)(Notifications);
