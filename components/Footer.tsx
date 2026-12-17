import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'iconsax-react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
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
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);
  
  return (
    <motion.footer 
      className='font-Montserrat text-sm p-6'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className='grid place-items-center place-content-center mb-4'
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.p
          whileHover={{ scale: 1.05, color: "#C49AF0" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Joy Ajiboye © {currentYear}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          All Rights Reserved
        </motion.p>
      </motion.div>
      
      <AnimatePresence>
        {isVisible && (
          <div className='grid relative'>
            <motion.button
              type='button'
              aria-label='Back to top'
              className='text-purple-light text-lg justify-self-end fixed z-50 bottom-5 right-5 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
              onClick={scrollToTop}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <motion.span 
                className='hidden lg:flex'
                animate={shouldReduceMotion ? undefined : { x: [0, -5, 0] }}
                transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 1.5 }}
              > 
                Back to top
              </motion.span>{' '}
              <motion.span 
                className='bg-white rounded-lg lg:rounded-none lg:bg-transparent'
                animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={shouldReduceMotion ? undefined : { repeat: Infinity, duration: 1 }}
              >
                <ArrowUp size={24} />
              </motion.span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </motion.footer>
  );
};

export default Footer;
