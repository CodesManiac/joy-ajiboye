import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { contact, headerData } from '../data/Data';
import { CloseCircle, Menu } from 'iconsax-react';

const isMailtoLink = (url: string) => url.startsWith('mailto:');

const Header = () => {
  const [nav, setNav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  const openNav = () => setNav(true);
  const closeNav = () => {
    setNav(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!nav) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [nav]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (!event.matches || !nav) return;

      setNav(false);
      desktopNavRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    };

    desktopQuery.addEventListener('change', handleBreakpointChange);
    return () => desktopQuery.removeEventListener('change', handleBreakpointChange);
  }, [nav]);

  useEffect(() => {
    if (!nav) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeNav();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [nav]);

  return (
    <header
      className={`border-b border-secondary/70 bg-primary ${
        isScrolled ? 'shadow-lg' : ''
      }`}
    >
      <div className='container mx-auto flex items-center justify-between px-6 py-4 font-Montserrat md:px-12 lg:py-6'>
        <Image
          src='/assets/icons/logo.png'
          alt='Joy Ajiboye Logo'
          width={48}
          height={48}
          className='h-12 w-12 shrink-0'
          priority
        />

        <nav
          ref={desktopNavRef}
          aria-label='Main navigation'
          className='hidden shrink-0 lg:flex lg:gap-5'
        >
          {headerData.map((data) => (
            <a
              key={data.id}
              href={data.url}
              target={isMailtoLink(data.url) ? undefined : data.target}
              rel={
                !isMailtoLink(data.url) && data.target === '_blank'
                  ? 'noopener noreferrer'
                  : undefined
              }
              className='whitespace-nowrap py-2 px-4 font-semibold duration-300 hover:-translate-y-1 hover:scale-110 hover:rounded-lg hover:bg-purple hover:text-white last:rounded-lg last:border last:border-secondary focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
            >
              {data.title}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type='button'
          onClick={openNav}
          aria-label='Open navigation menu'
          aria-expanded={nav}
          aria-controls='mobile-menu'
          className='block cursor-pointer rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary lg:hidden'
        >
          <Menu size='24' color='#C49AF0' />
        </button>

        <div
          ref={menuRef}
          id='mobile-menu'
          aria-hidden={!nav}
          className={
            nav
              ? 'fixed right-0 top-0 z-50 flex h-full w-3/5 flex-col space-y-5 rounded-l-2xl bg-primary p-8 duration-500 ease-in-out'
              : 'fixed hidden duration-500 ease-in-out'
          }
        >
          <div className='flex justify-end'>
            <button
              ref={closeButtonRef}
              type='button'
              onClick={closeNav}
              aria-label='Close navigation menu'
              className='rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
            >
              <CloseCircle size='24' color='#ffffff' />
            </button>
          </div>

          <ul className='flex flex-col space-y-5'>
            {headerData.map((data, index) => (
              <li key={data.id}>
                <a
                  href={data.url}
                  target={isMailtoLink(data.url) ? undefined : data.target}
                  rel={
                    !isMailtoLink(data.url) && data.target === '_blank'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  onClick={closeNav}
                  className={`block py-2 px-4 text-center font-semibold duration-300 hover:-translate-y-1 hover:scale-110 hover:rounded-lg hover:bg-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary ${
                    index === headerData.length - 1 ? 'rounded-lg border border-secondary' : ''
                  }`}
                >
                  {data.title}
                </a>
              </li>
            ))}
          </ul>

          <div>
            <p className='my-6'>Don&apos;t be shy, say Hi on:</p>
            <div className='flex items-center justify-center gap-4 text-center'>
              {contact.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target={isMailtoLink(social.url) ? undefined : '_blank'}
                  rel={isMailtoLink(social.url) ? undefined : 'noopener noreferrer'}
                  aria-label={social.title}
                  className='rounded-lg text-purple-light focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
