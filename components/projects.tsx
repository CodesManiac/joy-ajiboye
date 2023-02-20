import React from 'react';

const Projects = () => {
  return (
    <section className='font-Montserrat text-offWhite'>
      <h1 className='font-semibold font-MarkPro text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
        Some of my works
      </h1>

      <div className='flex'>
        <div className='bg-secondary rounded-md w-2/5'>
          <h2>Mavies</h2>
          <div>
            Mavies is Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Saepe quisquam harum non iusto, sed autem animi consectetur pariatur
            enim. Doloribus.
          </div>
        </div>
        <div className='w-3/5'>
          <a
            href='http://
          '
            target='_blank'
            rel='noopener noreferrer'
          >
            <div className='bg-secondary rounded-md opacity-50 hover:opacity-100'>
              <img
                src='/assets/mavies.jpg'
                alt='mavies'
                className='h-1/5 rounded-lg'
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
