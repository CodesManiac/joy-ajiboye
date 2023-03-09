import React from 'react';

const Contact = () => {
  return (
    <section className='font-Montserrat grid text-offWhite place-content-center place-items-center text-xl py-6'>
      <h1 className='font-semibold font-MarkPro text-2xl mb-6 md:text-3xl'>
        Contact Me
      </h1>
      <p className='my-2'>
        Whether you have a question, project or just want to say hi,
      </p>
      <p className='mb-2'>Feel free to contact me,</p>
      <p className='mb-6'>I will get back to you as soon as possible!</p>
      <a
        href='mailto:joyajiboye2016@gmail.com'
        target='_blank'
        rel='noopener noreferrer'
        className='py-2 px-4 border border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
      >
        Say Hi
      </a>
    </section>
  );
};

export default Contact;
