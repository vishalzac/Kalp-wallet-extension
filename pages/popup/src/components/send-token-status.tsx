import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardContent, Divider } from '@mui/material';
import moment from 'moment';
import { useLocation, useNavigate } from 'react-router-dom';
import { ContentCopy } from '@mui/icons-material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const SendTokenStatus: React.FC = () => {
  const [status, setStatus] = useState('');
  const [totalTokens, setTotalTokens] = useState('');
  const [networkFee, setNetworkFee] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const trimValue = (value: string, startLength = 10, endLength = 10) => {
    if (value.length > startLength + endLength) {
      return value.substring(0, startLength) + '......' + value.substring(value.length - endLength);
    }
    return value;
  };
  const location = useLocation();
  const navigate = useNavigate();
  const gotoDashBoard = () => {
    navigate('/home'); // Navigate to the /about route
  };
  useEffect(() => {
    const data = location.state;
    console.log(data);
    setStatus(data.status);
    setTotalTokens(data.totalTokens);
    setNetworkFee(data.networkFee);
    setTransactionId(data.transactionId);
    setFrom(data.from);
    setTo(data.to);
    setDate(data.date);
  });

  const renderStatusIcon = () => {
    switch (status) {
      case 'confirmed':
        return (
          <svg width="92" height="92" viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M39.2739 50.8854L39.9819 51.5933L40.689 50.8846L57.131 34.4042C57.1315 34.4037 57.132 34.4032 57.1324 34.4028C57.6632 33.8759 58.3807 33.5803 59.1285 33.5803C59.8771 33.5803 60.5952 33.8765 61.126 34.4042L61.1268 34.405C61.3924 34.6684 61.6032 34.9817 61.747 35.327C61.8909 35.6723 61.9649 36.0426 61.9649 36.4166C61.9649 36.7907 61.8909 37.161 61.747 37.5063C61.6032 37.8515 61.3924 38.1649 61.1268 38.4283L61.1239 38.4312L41.9602 57.595C41.9597 57.5954 41.9593 57.5958 41.9589 57.5963C41.4312 58.1189 40.7195 58.4135 39.9768 58.4166L39.9753 58.4166C39.6024 58.4188 39.2327 58.3473 38.8875 58.2063C38.5432 58.0657 38.2299 57.8586 37.9656 57.5969C37.9649 57.5963 37.9642 57.5956 37.9636 57.595L28.9596 48.5527L28.9316 48.5246L28.9015 48.4987C28.6049 48.2448 28.364 47.9322 28.1939 47.5807C28.0239 47.2291 27.9283 46.8463 27.9132 46.4561C27.8982 46.0659 27.9639 45.6768 28.1063 45.3132C28.2488 44.9496 28.4649 44.6194 28.741 44.3432C29.0171 44.0671 29.3473 43.8511 29.7109 43.7086C30.0745 43.5662 30.4636 43.5004 30.8538 43.5155C31.244 43.5306 31.6269 43.6261 31.9784 43.7962C32.3299 43.9663 32.6425 44.2071 32.8965 44.5037L32.9216 44.5331L32.9489 44.5604L39.2739 50.8854ZM25.2581 14.9584C31.3975 10.8562 38.6155 8.66663 45.9994 8.66663C50.9021 8.66663 55.7567 9.63228 60.2862 11.5085C64.8157 13.3846 68.9313 16.1346 72.398 19.6013C75.8647 23.068 78.6147 27.1836 80.4909 31.7131C82.367 36.2426 83.3327 41.0973 83.3327 46C83.3327 53.3838 81.1431 60.6018 77.0409 66.7412C72.9387 72.8807 67.108 77.6658 60.2862 80.4915C53.4644 83.3171 45.958 84.0565 38.716 82.6159C31.474 81.1754 24.8219 77.6198 19.6007 72.3986C14.3796 67.1775 10.8239 60.5253 9.38338 53.2833C7.94287 46.0414 8.68219 38.5349 11.5079 31.7131C14.3335 24.8913 19.1186 19.0607 25.2581 14.9584ZM28.4063 72.3298C33.6139 75.8094 39.7363 77.6666 45.9994 77.6666C54.3979 77.6666 62.4524 74.3303 68.3911 68.3917C74.3297 62.453 77.666 54.3985 77.666 46C77.666 39.7369 75.8088 33.6145 72.3292 28.4069C68.8497 23.1993 63.904 19.1405 58.1177 16.7438C52.3313 14.347 45.9642 13.7199 39.8215 14.9418C33.6788 16.1636 28.0363 19.1796 23.6077 23.6082C19.179 28.0369 16.163 33.6794 14.9412 39.8221C13.7193 45.9648 14.3464 52.3319 16.7432 58.1183C19.14 63.9046 23.1988 68.8503 28.4063 72.3298Z"
              fill="#17945A"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        );
      case 'pending':
        return (
          <svg width="92" height="92" viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M48.5812 60.2016L48.6207 60.3165L48.6866 60.4187C48.7519 60.52 48.8043 60.629 48.8427 60.7431C48.8512 60.9153 48.8491 61.0879 48.8364 61.2599L48.8341 61.2906L48.8337 61.3213C48.8293 61.6916 48.7523 62.0574 48.6071 62.398L48.5962 62.4236L48.5867 62.4498C48.4644 62.7876 48.2694 63.0944 48.0153 63.3484C47.7613 63.6024 47.4545 63.7975 47.1167 63.9198L47.0843 63.9315L47.0527 63.9454C46.7212 64.092 46.3628 64.1676 46.0003 64.1676C45.6379 64.1676 45.2794 64.092 44.9479 63.9454L44.9164 63.9315L44.884 63.9198C44.5462 63.7975 44.2394 63.6025 43.9853 63.3484C43.7313 63.0944 43.5363 62.7876 43.414 62.4498L43.4045 62.4236L43.3936 62.398C43.2488 62.0584 43.1719 61.6937 43.167 61.3246C43.1652 60.9527 43.2367 60.5842 43.3773 60.2399C43.5151 59.9026 43.7166 59.5951 43.9707 59.3343C44.2541 59.0806 44.5781 58.8761 44.9292 58.7294L44.9313 58.7286C45.4473 58.5116 46.016 58.4523 46.5656 58.5582C47.0975 58.6607 47.5884 58.9133 47.9806 59.2858L48.3741 59.7776C48.4604 59.9098 48.5299 60.0522 48.5812 60.2016ZM43.9969 28.6633C44.5282 28.1319 45.2489 27.8334 46.0003 27.8334C46.7518 27.8334 47.4725 28.1319 48.0038 28.6633C48.5352 29.1946 48.8337 29.9153 48.8337 30.6667V46.0001C48.8337 46.7515 48.5352 47.4722 48.0038 48.0035C47.4725 48.5349 46.7518 48.8334 46.0003 48.8334C45.2489 48.8334 44.5282 48.5349 43.9969 48.0036C43.4655 47.4722 43.167 46.7515 43.167 46.0001V30.6667C43.167 29.9153 43.4655 29.1946 43.9969 28.6633ZM25.2591 14.9585C31.3985 10.8563 38.6165 8.66675 46.0003 8.66675C50.903 8.66675 55.7577 9.6324 60.2872 11.5086C64.8167 13.3848 68.9323 16.1347 72.399 19.6014C75.8657 23.0681 78.6157 27.1837 80.4918 31.7132C82.368 36.2427 83.3337 41.0974 83.3337 46.0001C83.3337 53.3839 81.1441 60.6019 77.0419 66.7414C72.9396 72.8808 67.109 77.6659 60.2872 80.4916C53.4654 83.3173 45.9589 84.0566 38.717 82.6161C31.475 81.1756 24.8229 77.6199 19.6017 72.3987C14.3805 67.1776 10.8249 60.5254 9.38436 53.2835C7.94384 46.0415 8.68317 38.535 11.5088 31.7132C14.3345 24.8915 19.1196 19.0608 25.2591 14.9585ZM28.4073 72.3299C33.6148 75.8095 39.7373 77.6667 46.0003 77.6667C54.3989 77.6667 62.4534 74.3305 68.3921 68.3918C74.3307 62.4531 77.667 54.3986 77.667 46.0001C77.667 39.737 75.8098 33.6146 72.3302 28.407C68.8506 23.1995 63.905 19.1407 58.1186 16.7439C52.3323 14.3471 45.9652 13.72 39.8225 14.9419C33.6798 16.1637 28.0373 19.1797 23.6086 23.6084C19.18 28.037 16.164 33.6795 14.9421 39.8222C13.7203 45.965 14.3474 52.3321 16.7442 58.1184C19.1409 63.9047 23.1997 68.8504 28.4073 72.3299Z"
              fill="#E0A303"
              stroke="#E7E7E7"
              strokeWidth="2"
            />
          </svg>
        );
      case 'failed':
        return (
          <svg width="94" height="93" viewBox="0 0 94 93" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_2061_41908)">
              <path
                d="M87.0346 67.8267L87.0345 67.8267L87.0413 67.8382C87.9912 69.4401 88.4979 71.2657 88.5096 73.1279C88.5213 74.9902 88.0374 76.822 87.1077 78.4356C86.1781 80.0492 84.8359 81.3865 83.219 82.3104C81.6021 83.2343 79.7685 83.7116 77.9063 83.6932H77.8965H16.1067C14.2605 83.68 12.4503 83.1802 10.8588 82.2443C9.26642 81.3078 7.94926 79.9677 7.04036 78.3594C6.13145 76.751 5.66297 74.9314 5.68221 73.0841C5.70145 71.2368 6.20774 69.4273 7.14995 67.8382L7.15405 67.8313L7.15804 67.8243L37.8247 14.1577L37.8248 14.1577L37.8298 14.1486C38.7405 12.5159 40.0705 11.156 41.6826 10.2093C43.2947 9.26257 45.1303 8.76343 46.9998 8.76343C48.8693 8.76343 50.7049 9.26257 52.317 10.2093C53.929 11.156 55.2591 12.5159 56.1698 14.1486L56.1697 14.1487L56.1762 14.16L87.0346 67.8267ZM80.3517 77.2985C81.0848 76.8736 81.693 76.2636 82.1158 75.53L82.1536 75.5394C82.56 74.7718 82.752 73.9088 82.7095 73.0413C82.679 72.4196 82.5289 71.812 82.2698 71.251V71.1746L82.2503 71.2093C82.157 71.0123 82.0501 70.8211 81.9302 70.6373L51.0981 17.0161C50.6924 16.2345 50.0807 15.5783 49.329 15.1188C48.57 14.6549 47.6977 14.4094 46.8081 14.4094C45.9186 14.4094 45.0463 14.6549 44.2873 15.1188C43.5352 15.5786 42.9233 16.2351 42.5176 17.0174L11.8638 70.6615C11.8634 70.6622 11.863 70.6629 11.8626 70.6636C11.4391 71.3979 11.2162 72.2306 11.2162 73.0782C11.2162 73.9246 11.4385 74.7562 11.8608 75.4897C12.2844 76.2413 12.9014 76.8658 13.6479 77.2985C14.3949 77.7314 15.2442 77.9563 16.1075 77.9498H77.8921C78.7554 77.9563 79.6047 77.7314 80.3517 77.2985ZM45.4257 63.1707C45.8916 62.8594 46.4394 62.6932 46.9998 62.6932C47.7512 62.6932 48.4719 62.9917 49.0033 63.523C49.5346 64.0544 49.8331 64.7751 49.8331 65.5265C49.8331 66.0869 49.667 66.6347 49.3556 67.1006C49.0443 67.5666 48.6018 67.9297 48.0841 68.1442C47.5663 68.3586 46.9967 68.4147 46.447 68.3054C45.8974 68.1961 45.3926 67.9262 44.9963 67.53C44.6001 67.1337 44.3302 66.6289 44.2209 66.0793C44.1116 65.5297 44.1677 64.96 44.3821 64.4423C44.5966 63.9245 44.9597 63.482 45.4257 63.1707ZM44.9963 32.8564C45.5277 32.325 46.2483 32.0265 46.9998 32.0265C47.7512 32.0265 48.4719 32.325 49.0033 32.8564C49.5346 33.3877 49.8331 34.1084 49.8331 34.8598V50.1932C49.8331 50.9446 49.5346 51.6653 49.0033 52.1967C48.4719 52.728 47.7512 53.0265 46.9998 53.0265C46.2483 53.0265 45.5277 52.728 44.9963 52.1967C44.465 51.6653 44.1665 50.9446 44.1665 50.1932V34.8598C44.1665 34.1084 44.465 33.3877 44.9963 32.8564Z"
                fill="#F44336"
                stroke="white"
                strokeWidth="2"
              />
            </g>
            <defs>
              <filter
                id="filter0_d_2061_41908"
                x="-3"
                y="0.359863"
                width="100"
                height="100"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2061_41908" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2061_41908" result="shape" />
              </filter>
            </defs>
          </svg>
        );
      default:
        return null;
    }
  };

  const handleBackClick = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <>
      <div className="font-mono flex flex-col" style={{ padding: '16px', width: '22.5rem', height: '37rem' }}>
        <Box className="flex items-center mb-4">
          <Button onClick={gotoDashBoard} sx={{ minWidth: 'auto', padding: 0, marginRight: '1rem' }}>
            <ArrowBackIosIcon sx={{ fontSize: '1rem', color: '#1A202C' }} />
          </Button>
          <p className="text-base font-bold" style={{ color: '#1A202C' }}>
            Back
          </p>
        </Box>

        <div className="font-mono flex flex-col items-center">
          {renderStatusIcon()}
          <p
            className={`font-semibold text-sm mt-3 ${status === 'confirmed' ? 'text-[#109c5b]' : status === 'pending' ? 'text-[#ffa500]' : 'text-[#ff0000]'}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </p>
          <Card
            variant="outlined"
            className="text-sm mt-6 w-full rounded-2xl"
            style={{ maxWidth: 400, padding: '10px' }}>
            <CardContent>
              <div className="flex w-full justify-between">
                <p className="font-semibold" color="textSecondary">
                  Total Tokens
                </p>
                <p className="font-semibold" color="textSecondary">
                  {totalTokens} Gini
                </p>
              </div>
              <div className="flex w-full justify-between">
                <p className="text-slate-500">Network Fee</p>
                <p className="text-slate-500">{networkFee} Gini</p>
              </div>

              <Divider style={{ margin: '16px 0' }} />
              <div className="flex w-full justify-between mb-5">
                <p className="text-slate-500 text-xs">From</p>
                <p className="text-xs">{trimValue(from)}</p>
              </div>
              <div className="flex w-full justify-between mb-5">
                <p className="text-slate-500 text-xs">To</p>
                <p className="text-xs">{trimValue(to)}</p>
              </div>
              <div className="flex w-full justify-between mb-5">
                <p className="text-slate-500 text-xs">Date & Time</p>
                <p className="text-xs">{date}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p className="text-slate-500 text-xs">Transaction ID</p>
                <ContentCopy
                  onClick={() => navigator.clipboard.writeText(transactionId)}
                  style={{ cursor: 'pointer', color: '#fe763f', fontSize: '20px' }}
                />
              </div>
              <p
                style={{
                  wordBreak: 'break-all',
                  display: '-webkit-box',
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  marginTop: '0.2rem',
                }}>
                {transactionId}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="bg-white w-full px-4 mt-6 flex flex-col items-center absolute bottom-4">
        <div className="flex mt-4 w-full">
          <button
            onClick={gotoDashBoard}
            type="submit"
            style={{
              background: 'linear-gradient(to right, #EF5F14, #E88947)',
            }}
            className="flex w-full items-center h-14 justify-center rounded-full px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            View on dashboard
          </button>
        </div>
      </div>
    </>
  );
};

export default SendTokenStatus;
