import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    //  w-full md:w-3/4
    <section
      className="font-Montserrat  pt-14 mb-40 lg:mb-60
   
    "
    >
      <div className="flex flex-col-reverse lg:flex-row justify-between gap-3 py-10">
        <div className="w-full lg:w-3/5">
          {/* <Image 
              src="assets/images/joy-ajiboye.jpg"
              alt="Joy Ajiboye"
              width={500}
              height={500}
              className="w-[500px] rounded-full"
   /> */}
          <h1 className="text-purple font-Montserrat text-lg md:text-xl mb-6">
            Hi, I'm
          </h1>
          <h1 className="font-MarkPro text-5xl md:text-6xl mb-14">
            Joy Ajiboye.
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-offWhite mb-10 lg:leading-normal">
            <span className="text-purple font-MarkPro">
              {" "}
              Software Engineer | Frontend Engineer | Community Builder |
              Speaker | Podcast Host
            </span>
            <br />
            I'm a passionate Software Engineer with over 5 years of experience
            specializing in frontend development. I love crafting intuitive and
            impactful user experiences with technologies like React, Next.js,
            and TypeScript.
          </h2>
          <h2 className="text-2xl md:text-3xl font-semibold text-offWhite mb-10 lg:leading-normal">
            As a seasoned speaker, I’ve organized tech events, moderated panels,
            and shared insights at virtual and physical events, including my
            first in-person talk in November 2024. I’m also the Founder of
            CodesCraft Community and Host of the DevInsights Podcast, where I
            empower developers with tools, strategies, and resources to thrive
            in tech.
          </h2>
          <a
            href="assets/Joy-Ajiboye-Resume.pdf"
            download
            className="py-2 px-4 border border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300"
          >
            Download my resume
          </a>
        </div>

        <div className="w-full lg:w-2/5 grid place-content-center bg-profile-background rounded-lg">
          <div className="opacity-50 hover:opacity-100 active:opacity-100 focus:opacity-100 cursor-pointer grid place-content-center pb-8 lg:pb-0">
            <img
              src="assets/images/joy-ajiboye.jpg"
              alt="Joy Ajiboye"
              className="w-[500px] rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
