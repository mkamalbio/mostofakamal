"use client";
import Image from "next/image";
import React from "react";
import { assets, infoList, toolsData } from "../assets/assets";
import { useTheme } from "../context/ThemeContext";
import { motion } from "motion/react";

const About = () => {
  const { theme } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="about"
      className="w-full scroll-mt-40 px-[12%] p-10"
    >
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="font-ovo mb-2 text-center text-lg"
      >
        Introduction
      </motion.h4>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="font-ovo text-center text-5xl"
      >
        About me
      </motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-20 py-20 sm:flex-row"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-60 max-w-none rounded-3xl lg:w-80"
        >
          <Image
            src={theme === "dark" ? assets.hero_img_dark : assets.hero_img}
            alt="heroimg"
            className="rounded-3xl"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex-1"
        >
          <p className="font-ovo mx-auto mb-10 max-w-2xl">
            I am a passionate full-stack developer with expertise in modern web
            technologies. I create digital solutions that blend beautiful design
            with robust functionality to deliver exceptional user experiences.
          </p>
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-(--grid-template-columns) gap-6"
          >
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.li
                whileHover={{ scale: 1.05 }}
                key={index}
                className="hover:bg-lightHover dark:hover:bg-darkHover rounded-lg border border-gray-600 p-6 duration-500 hover:-translate-y-1 hover:shadow-black dark:border-white dark:hover:shadow-white"
              >
                <Image
                  src={theme === "dark" ? iconDark : icon}
                  alt="icon"
                  className="size-7"
                />
                <h4 className="font-ovo my-4 font-semibold text-gray-700 dark:text-white">
                  {title}
                </h4>
                <p className="font-ovo text-sm text-gray-600 dark:text-white/80">
                  {description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
          <motion.h4
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="font-ovo my-6 text-gray-700 dark:text-white"
          >
            Tools I use
          </motion.h4>
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="flex items-center gap-6"
          >
            {toolsData.map((tool, index) => (
              <motion.li
              whileHover={{scale:1.1}}
                key={index}
                className="flex aspect-square w-12 items-center justify-center rounded-lg border-[0.5px] border-gray-500 duration-500 hover:-translate-y-1 sm:w-14"
              >
                <Image src={tool} alt="tools" className="size-6 sm:size-8" />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
