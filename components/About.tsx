import React from 'react';
import { frontendTechnologies, otherTechnologies } from '../data/Data';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.section
      initial={{ x: -100, y: 100, opacity: 0 }}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      id='about'
      className='font-Montserrat min-h-screen py-7 md:py-14 text-offWhite mb-40 lg:mb-60'
    >
      <h1 className='font-semibold text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
        About me
      </h1>
      <div className='flex flex-col-reverse lg:flex-row justify-between py-10'>
        <div className='w-full lg:w-3/5'>
          <p className='mb-6'>
            I am a passionate Software Engineer with a curious personality who
            enjoys working more on frontend development, specifically on
            products that positively impact people's lives and businesses.{' '}
          </p>
          <p className='mb-6'>
            {' '}
            I have <span className='text-purple font-MarkPro'>three</span> years
            of experience building scalable web applications using modern
            technologies.
          </p>
          <p className='mb-6'>
            I'm open to Job opportunities where I can contribute, learn and
            grow. If you have a good opportunity that matches my skills and
            experience then don't hesitate to{' '}
            <a
              href='mailto:joyajiboye2016@gmail.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-purple font-MarkPro'
            >
              contact me.
            </a>
          </p>
          <hr className='border-2 border-secondary duration-500 w-4/5 mb-4' />

          <p className='text-purple'> My frontend stack includes:</p>
          <ul className='grid grid-cols-1 md:grid-cols-2 list-disc marker:text-secondary p-8'>
            {frontendTechnologies.map((tech) => (
              <li key={tech} className='font-MarkPro mb-2 '>
                {tech}
              </li>
            ))}
          </ul>
          <hr className='border-2 border-secondary duration-500 w-4/5 mb-4' />

          <p className='text-purple'>
            {' '}
            Here are some other technologies and tools I use:
          </p>
          <ul className='grid grid-cols-1 md:grid-cols-2 list-disc marker:text-secondary p-8'>
            {otherTechnologies.map((tech) => (
              <li key={tech} className='font-MarkPro mb-2 '>
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <div className='w-full lg:w-2/5'>
          <div className='opacity-50 hover:opacity-100 cursor-pointer grid place-content-center pb-8 lg:pb-0'>
            <img
              src='assets/images/profile.jpg'
              alt='Joy Ajiboye'
              className='w-[250px] rounded-lg'
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
