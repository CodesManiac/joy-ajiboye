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
    <section className="font-Montserrat pt-8 mb-12 lg:pt-10 lg:mb-16">
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 py-10">
        <motion.div
          className="w-full lg:w-3/5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p
            className="text-purple-light font-Montserrat text-lg md:text-xl mb-4"
            variants={itemVariants}
          >
            Hi, I&apos;m Joy Ajiboye
          </motion.p>

          <motion.h1
            className="font-MarkPro text-5xl md:text-6xl mb-6 text-offWhite"
            variants={itemVariants}
          >
            Software Engineer
          </motion.h1>

          <motion.h2
            className="text-xl md:text-2xl text-purple-light font-MarkPro mb-4"
            variants={itemVariants}
          >
            Building scalable, accessible and intelligent digital experiences.
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-offWhite mb-8 leading-relaxed"
            variants={itemVariants}
          >
            With over 6 years of professional experience, I specialize in frontend engineering, building user-focused applications across enterprise SaaS, e-commerce and AI-powered products.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            variants={itemVariants}
          >
            <a
              href="#work"
              className="py-3 px-6 bg-purple text-white rounded-lg font-semibold hover:-translate-y-1 hover:scale-105 duration-300 text-center focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary"
            >
              View My Work
            </a>
            <a
              href="/assets/Joy-Ajiboye-Resume.pdf"
              download
              className="py-3 px-6 border border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-105 hover:bg-purple hover:text-white duration-300 text-center focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary"
            >
              Download Resume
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
              <div className="relative h-64 w-64 overflow-hidden rounded-full lg:h-[400px] lg:w-[400px]">
                <Image
                  src="/assets/images/joy-ajiboye.jpg"
                  alt="Portrait of Joy Ajiboye"
                  fill
                  sizes="(max-width: 1024px) 16rem, 400px"
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
