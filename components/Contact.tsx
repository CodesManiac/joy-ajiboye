import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GrCopy } from 'react-icons/gr';
import { contact } from '../data/Data';

const emailAddress = 'joyajiboye2022@gmail.com';

const isMailtoLink = (url: string) => url.startsWith('mailto:');

const Contact = () => {
  const [isInView, setIsInView] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { ref } = useInView({
    threshold: 0.2,
    onChange: (inView) => {
      setIsInView(inView);
    },
  });

  useEffect(
    () => () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setIsCopied(true);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <section ref={ref}>
      <motion.div
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 1 }}
        id='contact'
        className='font-Montserrat grid text-offWhite place-content-center place-items-center text-xl py-12 lg:mx-60'
      >
        <h2 className='font-MarkPro text-2xl mb-6 md:text-3xl'>
          Let&apos;s Connect
        </h2>
        <p className='my-4 text-center'>
          I&apos;m always interested in meaningful conversations about technology,
          innovative products, community building and potential collaborations.
        </p>
        <p className='mb-4 text-center'>
          Have something in mind? I&apos;d love to hear from you.
        </p>

        <motion.a
          href={`mailto:${emailAddress}`}
          className='py-2 px-4 border mt-4 border-secondary rounded-lg font-semibold duration-300 hover:bg-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          Get in Touch
        </motion.a>
        <div className='mt-3 flex flex-col items-center gap-1'>
          <div className='flex flex-wrap items-center justify-center gap-2'>
            <a
              href={`mailto:${emailAddress}`}
              className='select-all rounded-lg font-MarkPro text-purple-light focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
            >
              {emailAddress}
            </a>
            <button
              type='button'
              onClick={copyEmail}
              aria-label={`Copy email address ${emailAddress}`}
              title='Copy email address'
              className='inline-flex items-center rounded-lg p-1 text-purple-light focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
            >
              <GrCopy aria-hidden='true' className='h-4 w-4' />
            </button>
          </div>
          <p role='status' aria-live='polite' className='min-h-[1.25rem] text-sm text-offWhite/80'>
            {isCopied ? 'Email copied' : ''}
          </p>
        </div>
        <div>
          <p className='my-6'>You can also reach me on:</p>
          <motion.div
            className='flex gap-4 text-center justify-center items-center'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.2, delayChildren: 0.3 }}
          >
            {' '}
            {contact
              .map((social) => (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target={isMailtoLink(social.url) ? undefined : '_blank'}
                  rel={isMailtoLink(social.url) ? undefined : 'noopener noreferrer'}
                  aria-label={social.title}
                  className='rounded-lg text-purple-light focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
                  whileHover={{ scale: 1.2, color: "#C49AF0" }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <social.icon />
                </motion.a>
              ))
              .slice(0, contact.length - 1)}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
