import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="font-Montserrat pt-14 mb-20 lg:mb-32">
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 py-10">
        <motion.div 
          className="w-full lg:w-3/5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p 
            className="text-purple font-Montserrat text-lg md:text-xl mb-4"
            variants={itemVariants}
          >
            Hi, I'm
          </motion.p>
          
          <motion.h1 
            className="font-MarkPro text-5xl md:text-6xl mb-6 text-offWhite"
            variants={itemVariants}
          >
            Joy Ajiboye.
          </motion.h1>
          
          <motion.h2 
            className="text-xl md:text-2xl font-semibold text-purple font-MarkPro mb-4"
            variants={itemVariants}
          >
            Frontend Engineer & Community Builder
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-offWhite mb-8 leading-relaxed"
            variants={itemVariants}
          >
            5+ years crafting scalable web applications with React, Next.js, and TypeScript. 
            Building impactful user experiences while empowering developers through community and mentorship.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            variants={itemVariants}
          >
            <a
              href="#work"
              className="py-3 px-6 bg-purple text-white rounded-lg font-semibold hover:-translate-y-1 hover:scale-105 duration-300 text-center focus:outline-none focus:ring-2 focus:ring-purple focus:ring-offset-2 focus:ring-offset-background"
              aria-label="View my portfolio work"
            >
              View My Work
            </a>
            <a
              href="/assets/Joy-Ajiboye-Resume.pdf"
              download
              className="py-3 px-6 border border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-105 hover:bg-purple hover:text-white duration-300 text-center focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-background"
              aria-label="Download my resume in PDF format"
            >
              Download Resume <span className="text-sm">(PDF)</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          className="w-full lg:w-2/5 grid place-content-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div 
            className="bg-profile-background rounded-lg p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image
                src="/assets/images/joy-ajiboye.jpg"
                alt="Joy Ajiboye - Frontend Engineer"
                width={400}
                height={400}
                className="w-full max-w-[400px] rounded-full"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;