import React, { useState } from 'react';

import { experienceData } from '../data/Data';

const Experience = () => {
  console.log('experience', experienceData[0]);
  return (
    <section className='text-offWhite'>
      <h1 className='font-semibold font-MarkPro text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
        My professional experience
      </h1>
    </section>
  );
};

export default Experience;
