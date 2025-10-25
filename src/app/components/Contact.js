"use client"
import React from "react";
import { RxArrowRight } from "react-icons/rx";
import {motion} from "motion/react"

const Contact = () => {
  return (
    <motion.div
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1}}
     id="contact" className=" w-11/12 mx-auto scroll-mt-40 bg-[url('/footer-bg-color.png')] bg-center bg-no-repeat bg-size-[90%_auto] dark:bg-none">
      <motion.h4 
      initial={{y:-20, opacity:0}}
      whileInView={{y:0, opacity: 1}}
      transition={{duration:0.5, delay:0.3}}
      className=" text-center text-lg mb-2 font-ovo">Connect with me</motion.h4>
      <motion.h2
      initial={{y:-20, opacity:0}}
      whileInView={{y:0, opacity:1}}
      transition={{duration:0.5, delay:0.5}}
       className=" text-center text-5xl font-ovo">Get in touch</motion.h2>
      <motion.p
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:0.5, delay:0.7}}
      className=" max-w-2xl mx-auto text-center mt-5 mb-12">
        I'd love to here from you! If you have any questions, comments, or
        feedback, please use the form below
      </motion.p>
      <motion.form
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:0.5, delay:0.9}}
      className=" max-w-2xl mx-auto">
        <div className=" grid grid-cols-(--grid-template-columns) gap-6">
            <motion.input 
            initial={{x:-50, opacity:0}}
            whileInView={{x:0, opacity:1}}
            transition={{duration:0.6, delay:1.1}}
            type="text" className=" border border-gray-400 outline-none rounded-lg p-3" placeholder="Enter your name" name="name" required />
            <motion.input 
            initial={{x:50, opacity:0}}
            whileInView={{x:0, opacity:1}}
            transition={{duration:0.6, delay:1.2}}
            type="email" className=" border border-gray-400 outline-none rounded-lg p-3" placeholder="Enter your email" name="email" required />
        </div>
        <motion.textarea
        initial={{y:100, opacity:0}}
        whileInView={{y:0, opacity:1}}
        transition={{duration:0.6, delay:1.3}}
        rows={6} className=" border border-gray-400 w-full outline-none rounded-lg p-3 mt-5" placeholder="Enter your message" name="message" required></motion.textarea>
        <motion.button 
        whileHover={{scale:1.05}}
        transition={{duration:0.3}}
        type="submit" className=" w-max mx-auto flex items-center gap-2 bg-black/80 text-white py-3 px-12 rounded-full hover:bg-black justify-center mt-6 dark:bg-darkHover/50 dark:hover:bg-darkHover">Submit now <RxArrowRight /></motion.button>
      </motion.form>
    </motion.div>
  );
};

export default Contact;
