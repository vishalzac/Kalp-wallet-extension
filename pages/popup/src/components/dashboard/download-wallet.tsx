import React from 'react';
import NavBar from './nav';
import logoImage from './../../assets/Logo-MaiLabs2.png';
import chrome from './../../assets/chrome.png';

import { Box } from '@mui/material';

const DownloadWallet: React.FC = () => {
  return (
    <div className="h-screen flex flex-col">
      <NavBar />

      <div className="flex items-center h-full justify-center bg-gray-100">
        <div className="flex w-full h-full bg-white">
          <div className="flex-1 basis-7/12 flex flex-col justify-center p-8" style={{ backgroundColor: '#FBF5F1' }}>
            <div className="w-3/4 mx-auto">
              <Box className="flex items-start mb-7">
                <img src={logoImage} alt="Logo" style={{ width: '50px' }} />
                <p className="basis-3/4 text-5xl text-gray-800 ml-2">KALP WALLET</p>
              </Box>

              <p className="text-6xl font-normal text-gray-800">Download</p>
              <p className="text-6xl mt-4 mb-2 font-bold text-gray-800">Kalp Wallet</p>
              <p className="mb-1 w-4/5 text-[14.91px] text-neutral-700 leading-5">
                The Kalp Wallet is available as a mobile app, desktop app, and desktop browser extension
              </p>
            </div>
          </div>

          <div className="flex-1 basis-5/12 flex flex-col px-8 py-6 h-full justify-center items-center">
            <div className="w-full flex flex-col items-center gap-8">
              {/* First card */}
              <div className="w-[460px] px-[38px] py-[30px] bg-white rounded-[20px] border border-[#e6e9ef] flex-col justify-start items-start gap-2.5 inline-flex mt-[30px]">
                <div className="h-[155px] flex-col justify-start items-start gap-[21px] flex">
                  <img
                    className="w-16 h-16"
                    src="https://s3-alpha-sig.figma.com/img/03e2/30b8/6addbfa3ca08ff0dcf0a76c98d4dbab8?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=ps5j~cS7jqhqtzkSD7Uzv8gjv7e25ysaVeXafHPtnA0rQ7snWiMguT2SAHpAOO9RKgybMEBPINeNE8e0UUEFmM7EUP6D381ZNKczWOG8ds8kgWeB0MdfAXyEUMRbxwWBJMuRDB1UkrNMbDTYiCHz69ZeJAYpNbF0baJaljKXPXWCBOXnpoOLDSMjgpYvBjhDiDZsMTk-md5gpDtv4TPCek-Fs~BaybyL0YGfMELhWn-afdLQjPNWW4AjqwqfhMw6wLWYfpA1tTWhiUIViqi5mvKvWLoGFG0YUoUJOFqa~2Rf5Xiu85EY2PnQd6hdTomcArAzRtlFqcLUpzHD6Jf8jA__"
                  />
                  <div className="self-stretch h-[70px] flex-col justify-start items-start gap-2.5 flex">
                    <div className="self-stretch text-black text-3xl font-bold font-['Clear Sans'] leading-9">
                      Download for iOS
                    </div>
                    <div className="self-stretch text-[#767e93] text-xl font-normal font-['Clear Sans'] leading-normal">
                      Get the wallet app from the App Store
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-[460px] px-[38px] py-[30px] bg-white rounded-[20px] border border-[#e6e9ef] flex-col justify-start items-start gap-2.5 inline-flex mt-[30px]">
                <div className="h-[179px] flex-col justify-start items-start gap-[21px] flex">
                  <img
                    className="w-auto h-16"
                    src="https://s3-alpha-sig.figma.com/img/abdc/ce8a/9f54d245f02de09ddfff818a6e608009?Expires=1729468800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=RqFXrsJ9Z-o~~c6o2VrlvzBsyaV97ZfXqIY5Crg4m0~PUcZPOnf~miRbLnvYNuww2RJ83UfEQHaFN~V-8oGT38ilEoHKEmI2Z1-AM7HUzw9pq1wWZbTtsqZoozGWbe5sN9jXxNWecvT-hu6oGt0rXBi742~F2LgbC3t2dMXFNSmYqW-flIuhY13Lpamt9D~3XWPv-PIAzfOD5ZMCblcyfbppSUWhLFVE8RrovgC1WwW-NT8qCt5o5pmF-iDbr4PboVDRUROIi3Qx6t-WlLrsn2MtN1RtbFTUwM4awHKTw4VLW9Wo5-QQxqhyMRO2Ui-Nl4fWpicO1Dva~lMrKvh76Q__"
                  />

                  <div className="self-stretch h-[94px] flex-col justify-start items-start gap-2.5 flex">
                    <div className="self-stretch text-black text-3xl font-bold font-['Clear Sans'] leading-9">
                      Download for Android
                    </div>
                    <div className="self-stretch text-[#767e93] text-xl font-normal font-['Clear Sans'] leading-normal">
                      Get the wallet app from the Google Play
                    </div>
                  </div>
                </div>
              </div>

              {/* Third card */}
              <div className="w-[460px] px-[38px] py-[30px] bg-white rounded-[20px] border border-[#e6e9ef] flex-col justify-start items-start gap-2.5 inline-flex mt-[30px]">
                <div className="h-[179px] flex-col justify-start items-start gap-[21px] flex">
                  <img className="w-auto h-16" src={chrome} />

                  <div className="self-stretch h-[94px] flex-col justify-start items-start gap-2.5 flex">
                    <div className="self-stretch text-black text-3xl font-bold font-['Clear Sans'] leading-9">
                      Download for Chrome
                    </div>
                    <div className="self-stretch text-[#767e93] text-xl font-normal font-['Clear Sans'] leading-normal">
                      Get the desktop Browser Extension from the Chrome Web Store.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadWallet;
