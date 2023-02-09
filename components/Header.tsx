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
      } container mx-auto px-6 md:px-12 flex justify-between items-center py-6 font-Montserrat sticky`}
    >
      <h1 className='bg-clip-text font-bold text-xl text-transparent bg-gradient-to-r from-[#ea4996] to-[#8d56f4]'>
        JA
      </h1>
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
      </ul>
    </header>
  );
};

export default Header;
