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
        <h1 className='font-semibold font-MarkPro text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
          My professional experience
        </h1>

        <div className='flex flex-col lg:flex-row gap-8'>
          <div className='lg:border-r-4 border-r-secondary experience-scroll  overflow-x-auto flex flex-row lg:flex-col w-full lg:w-1/5 space-x-6 lg:space-x-0  lg:space-y-6'>
            <h4
              className={`${
                selected === 1 && 'bg-secondary'
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[0].id)}
            >
              {experienceData[0].company}
            </h4>{' '}
            <h4
              className={`${
                selected === 2 && 'bg-secondary '
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[1].id)}
            >
              {experienceData[1].company}
            </h4>{' '}
            <h4
              className={`${
                selected === 3 && 'bg-secondary'
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[2].id)}
            >
              {experienceData[2].company}
            </h4>
            <h4
              className={`${
                selected === 4 && 'bg-secondary'
              } p-2 font-MarkPro flex-none hover:bg-purple cursor-pointer rounded-r-3xl`}
              onClick={() => setSelected(experienceData[3].id)}
            >
              {experienceData[3].company}
            </h4>
          </div>
          <div className='w-full lg:w-4/5'>
            {selected === 1 && (
              <div className='min-h-[450px]'>
                <h2 className='font-MarkPro'>
                  {`${experienceData[0].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[0].company}
                  </span>
                </h2>
                <ul className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'>
                  {experienceData[0].accomplishments.map((accomplishments) => (
                    <li key={accomplishments} className='mb-2 '>
                      {accomplishments}
                    </li>
                  ))}
                </ul>
                <div className='flex flex-wrap gap-4 p-0 lg:p-8'>
                  {experienceData[0].stack.map((stack) => (
                    <p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                    >
                      {stack}
                    </p>
                  ))}
                </div>
              </div>
            )}
            {selected === 2 && (
              <div className='min-h-[450px]'>
                <h2 className='font-MarkPro'>
                  {`${experienceData[1].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[1].company}
                  </span>
                </h2>
                <ul className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'>
                  {experienceData[1].accomplishments.map((accomplishments) => (
                    <li key={accomplishments} className='mb-2 '>
                      {accomplishments}
                    </li>
                  ))}
                </ul>
                <div className='flex flex-wrap gap-4 p-0 lg:p-8'>
                  {experienceData[1].stack.map((stack) => (
                    <p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                    >
                      {stack}
                    </p>
                  ))}
                </div>
              </div>
            )}
            {selected === 3 && (
              <div className='min-h-[450px]'>
                <h2 className='font-MarkPro'>
                  {`${experienceData[2].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[2].company}
                  </span>
                </h2>
                <ul className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'>
                  {experienceData[2].accomplishments.map((accomplishments) => (
                    <li key={accomplishments} className='mb-2 '>
                      {accomplishments}
                    </li>
                  ))}
                </ul>
                <div className='flex flex-wrap gap-4 p-0 lg:p-8'>
                  {experienceData[2].stack.map((stack) => (
                    <p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                    >
                      {stack}
                    </p>
                  ))}
                </div>
              </div>
            )}
            {selected === 4 && (
              <div className='min-h-[450px]'>
                <h2 className='font-MarkPro'>
                  {`${experienceData[3].title} @ `}
                  <span className='text-purple font-bold'>
                    {experienceData[3].company}
                  </span>
                </h2>
                <ul className='grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 list-disc marker:text-secondary p-8'>
                  {experienceData[3].accomplishments.map((accomplishments) => (
                    <li key={accomplishments} className='mb-2 '>
                      {accomplishments}
                    </li>
                  ))}
                </ul>
                <div className='flex flex-wrap gap-4 p-0 lg:p-8'>
                  {experienceData[3].stack.map((stack) => (
                    <p
                      key={stack}
                      className='bg-secondary rounded-xl text-center text-sm text-offWhite px-2 py-1'
                    >
                      {stack}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
