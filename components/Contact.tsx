import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { contact } from '../data/Data';

const Contact = () => {
  const [isInView, setIsInView] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.2,
    onChange: (inView) => {
      setIsInView(inView);
    },
  });
  return (
    <section ref={ref}>
      <motion.div
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 1 }}
        id='contact'
        className='font-Montserrat grid text-offWhite place-content-center place-items-center text-xl py-12 lg:mx-60'
      >
        <h1 className='font-semibold font-MarkPro text-2xl mb-6 md:text-3xl'>
          Contact Me
        </h1>
        <p className='my-4 '>
          Thank you for taking the time to visit my profile. I am available for
          both freelance and full-time oppurtunities. So, if you have any
          questions, projects, ideas or simply want to say hello, please do not
          hesitate to{' '}
          <a
            href='mailto:joyajiboye2016@gmail.com'
            target='_blank'
            rel='noopener noreferrer'
            className='text-purple font-MarkPro'
          >
            contact me.
          </a>{' '}
          I will respond as soon as possible!
        </p>

        <a
          href='mailto:joyajiboye2016@gmail.com'
          target='_blank'
          rel='noopener noreferrer'
          className='py-2 px-4 border mt-4 border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
        >
          Say Hi
        </a>
        <div>
          <p className='my-6'>You can also reach me on:</p>
          <div className='flex gap-4 text-center justify-center items-center'>
            {' '}
            {contact
              .map((contact: any) => (
                <a
                  key={contact.id}
                  href={contact.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className=' text-purple'
                >
                  {<contact.icon />}
                </a>
              ))
              .slice(0, contact.length - 1)}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
