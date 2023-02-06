import React, { useState, useEffect } from 'react';
import { headerData } from '../data/Data';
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
      } container mx-auto px-12 flex justify-between items-center py-6 font-Montserrat sticky`}
    >
      <h1 className='bg-clip-text font-bold text-xl text-transparent bg-gradient-to-r from-[#ea4996] to-[#8d56f4]'>
        JA
      </h1>
      <div className='hidden md:flex md:gap-5'>
        {headerData.map((data) => (
          <a
            key={data.id}
            href={data.url}
            className='py-2 px-4 last:border last:border-secondary last:rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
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
            ? 'fixed flex flex-col z-40 right-0 top-0 w-4/5  p-8 space-y-5 bg-white rounded-l-2xl ease-in-out duration-500'
            : 'ease-in-out duration-500 fixed -right-full'
        }
      >
        <div className='flex justify-end cursor-pointer'>
          {' '}
          <CloseCircle size='24' color='#441890' onClick={handleNavSwitch} />
        </div>
        {headerData.map((data) => (
          <a
            key={data.id}
            href={data.url}
            onClick={() => {
              handleNavSwitch();
            }}
            target={'_blank'}
            rel='noreferrer noopener'
            className='py-2 px-4 rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-dark duration-300'
          >
            {data.title}
          </a>
        ))}
      </ul>
    </header>
  );
};

export default Header;
