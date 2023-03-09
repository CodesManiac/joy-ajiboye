import { ArrowUp } from 'iconsax-react';
import React from 'react';

const Footer = () => {
  return (
    <footer className='font-Montserrat text-sm  p-6'>
      <div className='grid place-items-center place-content-center mb-4'>
        <p>Joy Ajiboye © 2023</p>
        <p>All Right Reserved</p>
      </div>
      <div className='grid'>
        <a href='#hero' className='flex gap-2 text-purple justify-self-end'>
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
