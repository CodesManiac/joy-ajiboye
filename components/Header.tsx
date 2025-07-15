import React, { useState, useEffect } from 'react';
import { contact, headerData } from '../data/Data';
import { CloseCircle, Menu } from 'iconsax-react';

const Header = () => {
  const [nav, setNav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleNavSwitch = () => {
    setNav(!nav);
  };
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`${
        isScrolled && 'bg-primary shadow-lg'
      } container mx-auto px-6 md:px-12 flex justify-between items-center py-6 font-Montserrat sticky`}
    >
      <img src='/assets/icons/logo.png' alt='Joy Ajiboye Logo' className='w-12' />
      <div className='hidden md:flex md:gap-5'>
        {headerData.map((data) => (
          <a
            key={data.id}
            href={data.url}
            target={data.target}
            className='py-2 px-4  last:border last:border-secondary last:rounded-lg font-semibold hover:rounded-lg hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
          >
            {data.title}
          </a>
        ))}
      </div>
      <div onClick={handleNavSwitch} className='block md:hidden cursor-pointer'>
        <Menu size='24' color='#441890' />
      </div>
      <ul
        className={
          nav
            ? 'fixed flex flex-col right-0 top-0 w-3/5 h-full p-8 space-y-5 bg-primary rounded-l-2xl ease-in-out duration-500'
            : 'ease-in-out duration-500 fixed hidden'
        }
      >
        <div className='flex justify-end'>
          {' '}
          <CloseCircle size='24' color='#ffffff' onClick={handleNavSwitch} />
        </div>
        {headerData.map((data) => (
          <a
            key={data.id}
            href={data.url}
            target={data.target}
            onClick={() => {
              handleNavSwitch();
            }}
            className='py-2 px-4 last:text-center last:border last:border-secondary last:rounded-lg font-semibold hover:rounded-lg hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
          >
            {data.title}
          </a>
        ))}

        <div>
          <p className='my-6'>Don't be shy, say Hi on:</p>
          <div className='flex gap-4 text-center justify-center items-center'>
            {' '}
            {contact.map((contact: any) => (
              <a
                key={contact.id}
                href={contact.url}
                target='_blank'
                rel='noopener noreferrer'
                className=' text-purple'
              >
                {<contact.icon />}
              </a>
            ))}
          </div>
        </div>
      </ul>
    </header>
  );
};

export default Header;
