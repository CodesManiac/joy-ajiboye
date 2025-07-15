import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experienceData } from '../data/Data';

const Experience = () => {
  const [selected, setSelected] = useState(1);
  const [isInView, setIsInView] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.2,
    onChange: (inView) => {
      setIsInView(inView);
    },
  });
  
  return (
    <section ref={ref} id='experience'>
      <motion.div
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 2 }}
        className='font-Montserrat text-offWhite mb-40 lg:mb-60'
      >
        <h1 className='font-semibold font-MarkPro text-2xl mb-6 md:text-3xl md:mb-8 text-center '>
          My professional experience
        </h1>

        <div className='flex flex-col lg:flex-row gap-8'>
          <motion.div 
            className='lg:border-r-4 border-r-secondary experience-scroll overflow-x-auto flex flex-row lg:flex-col w-full lg:w-1/5 space-x-6 lg:space-x-0 lg:space-y-6'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
          >
            <motion.h4
              className={`${
                selected === 1 && 'bg-secondary'
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[0].id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
            >
              {experienceData[0].company}
            </motion.h4>{' '}
            <motion.h4
              className={`${
                selected === 2 && 'bg-secondary '
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[1].id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
            >
              {experienceData[1].company}
            </motion.h4>{' '}
            <motion.h4
              className={`${
                selected === 3 && 'bg-secondary'
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[2].id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
            >
              {experienceData[2].company}
            </motion.h4>
            <motion.h4
              className={`${
                selected === 4 && 'bg-secondary'
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[3].id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
            >
              {experienceData[3].company}
            </motion.h4>
          </motion.div>
          <div className='w-full lg:w-4/5'>
            {selected === 1 && (
              <motion.div 
                className='min-h-[450px]'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                key="exp1"
              >
                <motion.h2 
                  className='font-MarkPro'
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {`${experienceData[0].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[0].company}
                  </span>
                </motion.h2>
                <motion.ul 
                  className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {experienceData[0].accomplishments.map((accomplishment, index) => (
                    <motion.li 
                      key={accomplishment} 
                      className='mb-2'
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      {accomplishment}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div 
                  className='flex flex-wrap gap-4 p-0 lg:p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {experienceData[0].stack.map((stack, index) => (
                    <motion.p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {stack}
                    </motion.p>
                  ))}
                </motion.div>
              </motion.div>
            )}
            {selected === 2 && (
              <motion.div 
                className='min-h-[450px]'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                key="exp2"
              >
                <motion.h2 
                  className='font-MarkPro'
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {`${experienceData[1].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[1].company}
                  </span>
                </motion.h2>
                <motion.ul 
                  className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {experienceData[1].accomplishments.map((accomplishment, index) => (
                    <motion.li 
                      key={accomplishment} 
                      className='mb-2'
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      {accomplishment}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div 
                  className='flex flex-wrap gap-4 p-0 lg:p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {experienceData[1].stack.map((stack, index) => (
                    <motion.p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {stack}
                    </motion.p>
                  ))}
                </motion.div>
              </motion.div>
            )}
            {selected === 3 && (
              <motion.div 
                className='min-h-[450px]'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                key="exp3"
              >
                <motion.h2 
                  className='font-MarkPro'
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {`${experienceData[2].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[2].company}
                  </span>
                </motion.h2>
                <motion.ul 
                  className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {experienceData[2].accomplishments.map((accomplishment, index) => (
                    <motion.li 
                      key={accomplishment} 
                      className='mb-2'
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      {accomplishment}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div 
                  className='flex flex-wrap gap-4 p-0 lg:p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {experienceData[2].stack.map((stack, index) => (
                    <motion.p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {stack}
                    </motion.p>
                  ))}
                </motion.div>
              </motion.div>
            )}
            {selected === 4 && (
              <motion.div 
                className='min-h-[450px]'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                key="exp4"
              >
                <motion.h2 
                  className='font-MarkPro'
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {`${experienceData[3].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[3].company}
                  </span>
                </motion.h2>
                <motion.ul 
                  className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {experienceData[3].accomplishments.map((accomplishment, index) => (
                    <motion.li 
                      key={accomplishment} 
                      className='mb-2'
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      {accomplishment}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div 
                  className='flex flex-wrap gap-4 p-0 lg:p-8'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {experienceData[3].stack.map((stack, index) => (
                    <motion.p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {stack}
                    </motion.p>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;