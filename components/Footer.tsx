import React, { useState, useEffect } from 'react';

import { ArrowUp } from 'iconsax-react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const currentYear = new Date().getFullYear();
  const toggleVisibility = () => {
    if (window.pageYOffset > 100) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);
  return (
    <footer className='font-Montserrat text-sm  p-6'>
      <div className='grid place-items-center place-content-center mb-4'>
        <p>Joy Ajiboye © {currentYear}</p>
        <p>All Rights Reserved</p>
      </div>
      {isVisible ? (
        <div className='grid relative'>
          <button
            className='flex gap-1 text-purple text-lg semi-bold justify-self-end fixed z-50 bottom-5 right-5'
            onClick={scrollToTop}
          >
            <span className='hidden lg:flex'> Back to top</span>{' '}
            <span className='bg-white rounded-lg lg:rounded-none lg:bg-transparent'>
              <ArrowUp size={24} />
            </span>
          </button>
        </div>
      ) : (
        ''
      )}
    </footer>
  );
};

export default Footer;
