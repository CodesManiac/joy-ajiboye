import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experienceData } from '../data/Data';

const Experience = () => {
  const [selected, setSelected] = useState(1);
  const [isInView, setIsInView] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { ref } = useInView({
    threshold: 0.2,
    onChange: (inView) => {
      setIsInView(inView);
    },
  });

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = experienceData.findIndex((item) => item.id === selected);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % experienceData.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + experienceData.length) % experienceData.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = experienceData.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setSelected(experienceData[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section ref={ref} id='experience'>
      <motion.div
        initial={{ scale: 0.5 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 2 }}
        className='font-Montserrat text-offWhite mb-16 lg:mb-24'
      >
        <h2 className='font-MarkPro text-2xl mb-6 md:text-3xl md:mb-8 text-center'>
          My professional experience
        </h2>

        <div className='flex flex-col lg:flex-row gap-8'>
          <motion.div
            role='tablist'
            aria-label='Professional experience by company'
            onKeyDown={handleTabKeyDown}
            className='lg:border-r-4 border-r-secondary experience-scroll overflow-x-auto flex flex-row lg:flex-col w-full lg:w-1/5 space-x-6 lg:space-x-0 lg:space-y-6'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
          >
            {experienceData.map((experience, index) => (
              <motion.button
                key={experience.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type='button'
                role='tab'
                id={`experience-tab-${experience.id}`}
                aria-selected={selected === experience.id}
                aria-controls={`experience-panel-${experience.id}`}
                tabIndex={selected === experience.id ? 0 : -1}
                onClick={() => setSelected(experience.id)}
                className={`${
                  selected === experience.id ? 'bg-secondary' : ''
                } p-2 font-MarkPro flex-none text-left cursor-pointer rounded-r-3xl hover:bg-purple focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 }
                }}
              >
                {experience.company}
              </motion.button>
            ))}
          </motion.div>

          <div className='w-full lg:w-4/5'>
            {experienceData.map((experience) => (
                <motion.div
                  key={`${experience.id}-${selected === experience.id}`}
                  id={`experience-panel-${experience.id}`}
                  role='tabpanel'
                  aria-labelledby={`experience-tab-${experience.id}`}
                  tabIndex={0}
                  hidden={selected !== experience.id}
                  className='min-h-[450px]'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.h3
                    className='font-MarkPro'
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {`${experience.title} @ `}
                    <span className='text-purple-light font-bold'>
                      {experience.company}
                    </span>
                  </motion.h3>
                  <motion.p
                    className='mb-4 text-sm text-purple-light'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {experience.period}
                  </motion.p>
                  <motion.ul
                    className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {experience.accomplishments.map((accomplishment, index) => (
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
                  {experience.note && (
                    <motion.p
                      className='px-8 pb-4 text-sm italic text-offWhite/80'
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.25 }}
                    >
                      {experience.note}
                    </motion.p>
                  )}
                  <motion.div
                    className='flex flex-wrap gap-4 p-0 lg:p-8'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {experience.stack.map((stack, index) => (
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
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
