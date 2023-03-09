import { ArrowUp } from 'iconsax-react';
import React from 'react';

const Footer = () => {
  return (
    <footer className='font-Montserrat text-sm  p-6'>
      <div className='grid place-items-center place-content-center mb-4'>
        <p>Joy Ajiboye © 2023</p>
        <p>All Rights Reserved</p>
      </div>
      {/* <div className='grid relative'>
        <a
          href='#hero'
          className='flex gap-1 text-purple text-lg semi-bold justify-self-end fixed z-50 bottom-5 right-5'
        >
          Back to top <ArrowUp />
        </a>
      </div> */}
    </footer>
  );
};

export default Footer;
