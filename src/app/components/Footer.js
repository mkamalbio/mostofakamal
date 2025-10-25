"use client";
import Image from "next/image";
import React from "react";
import { assets } from "../assets/assets";
import { RxEnvelopeClosed } from "react-icons/rx";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { theme } = useTheme();
  return (
    <div>
      <div>
        <Image
          src={theme === "dark" ? assets.logo_dark: assets.logo}
          alt="bottomlogo"
          className="mx-auto size-36"
        />
        <div className="flex items-center justify-center gap-2">
          <RxEnvelopeClosed className="size-5" /> makamalfreelance2019@gmail.com
        </div>
      </div>
      <div className="mx-[10%] mt-12 flex flex-col items-center justify-between border-t border-gray-500 py-6 sm:flex-row">
        <p>©️2025 Mostofa Kamal.All rights reserved.</p>
        <ul className="mt-5 flex items-center gap-10 md:mt-0">
          <li>
            <a href="https://github.com/mkamalbio" target="_blank">
              Github
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/mkamalbio" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://x.com/mdkamal89" target="_blank">
              Twitter
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
