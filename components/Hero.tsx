import React from 'react';

const Hero = () => {
  return (
    <section
      id='hero'
      className='font-Montserrat w-full md:w-2/3 pt-14 mb-40 lg:mb-60'
    >
      <h1 className='text-purple font-Montserrat text-lg md:text-xl mb-6'>
        Hi, my name is
      </h1>
      <h1 className='font-MarkPro text-5xl md:text-6xl mb-14'>Joy Ajiboye.</h1>
      <h1 className='text-3xl md:text-5xl font-semibold text-offWhite mb-10 lg:leading-normal'>
        A<span className='text-purple font-MarkPro'> Software Engineer </span>
        with a curious personality and I enjoy working more on{' '}
        <span className='text-purple font-MarkPro '>frontend development.</span>
      </h1>
      <a
        href='assets/Joy_Ajiboye_Resume.pdf'
        download
        className='py-2 px-4 border border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
      >
        Download my resume
      </a>
    </section>
  );
};

export default Hero;
