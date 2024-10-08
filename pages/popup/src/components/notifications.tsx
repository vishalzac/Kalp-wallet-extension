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
  date?: string; // Optional date field if you want to add it later
}

const NotificationItem: React.FC<NotificationItemProps> = ({ icon, title, description, date, time, latest }) => {
  const navigate = useNavigate(); // Initialize useNavigate for navigation

  console.log(title, description, date, time);

  return (
    <Box className="flex py-4 border-b border-gray-200 cursor-pointer Clearsans items-center">
      <Avatar sx={{ width: 40, height: 40, background: '#ededed' }} className="mr-4">
        <img src={icon || logoImage} style={{ width: '50%' }} />
      </Avatar>
      <Box className="flex-1">
        <p className="font-normal text-[0.85rem] text-gray-500">{title}</p>
        <p className="font-normal text-sm mt-2">{description}</p>
        <p className="text-xs text-gray-500 mt-2">
          {moment(`${date}, ${time}`, 'DD/MM/YYYY, HH:mm:ss').format('MMMM D, h:mm A')}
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

  const handleBackClick = () => {
    navigate('/home'); // Navigate back to the previous page
  };

  console.log('notificationList', props.notificationList);
  useEffect(() => {
    const latestNotification =
      props.notificationList.length > 0
        ? props.notificationList.reduce((prev, current) =>
            new Date(prev.createdTime).getTime() > new Date(current.createdTime).getTime() ? prev : current,
          )
        : { id: '0' };

    console.log(
      'new',
      props.notificationList[props.notificationList.length - 1],
      props.notificationList.length,
      latestNotification,
      props.notificationLastId,
    );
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
      const response = await fetch(`http://localhost:8080/latest-notifications?lastid=${lastID}`);
      const data = await response.json();

      if (response.ok) {
        if (data.message === 'No new notifications') {
          console.log('No new notifications');
        } else {
          // Loop through the notifications and dispatch each one to the Redux store
          console.log('data', data);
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
          console.log('props notifications', props.notificationList);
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
          latest={Number(notification.id) > Number(props.notificationLastId) ? true : false}
        />
      );
    });
  };

  return (
    <Box
      className="Clearsans"
      sx={{
        padding: '1.5rem 1.5rem 0rem 1.5rem',
        width: '22.5rem',
        height: '37rem',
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
      <Box className="w-full bg-white" sx={{ flexGrow: 1 }}>
        {renderNotifications(props.notificationList)}
      </Box>
    </Box>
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
