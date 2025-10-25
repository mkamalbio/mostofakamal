"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { assets } from "../assets/assets";
import { useTheme } from "../context/ThemeContext";
import { BiSun, BiMoon } from "react-icons/bi";

const Navbar = () => {
  const sideMenuRef = useRef();
  const { theme, toggleTheme } = useTheme();
  const [isScroll, setIsScroll] = useState(false);

  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)";
  };
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)";
  };

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (scrollY > 50) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    });
  }, []);

  return (
    <>
      <div className="fixed top-0 right-0 -z-10 w-full translate-y-[-70%] lg:translate-y-[-80%] dark:hidden">
        <Image src={assets.headerbgcolor} alt="headerbgcolor" className="w-full" />
      </div>
      <nav
        className={`fixed top-0 right-0 flex w-full items-center justify-between px-5 py-4 lg:px-8 xl:px-[8%]${isScroll ? "bg-white shadow-sm backdrop-blur-lg dark:border-b dark:border-white/20" : ""}`}
      >
        <a href="#top" className="mr-14 cursor-pointer">
          <Image src={theme === "dark" ? assets.logo_dark : assets.logo} alt="logo" className="size-28" />
        </a>
        <ul
          className={`z-50 hidden items-center gap-6 rounded-full px-10 py-3 md:flex lg:gap-8 ${isScroll ? "" : "bg-white opacity-70 shadow-sm dark:bg-transparent dark:border dark:border-white/20"}`}
        >
          <li>
            <a href="#top" className="font-ovo">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="font-ovo">
              About me
            </a>
          </li>
          <li>
            <a href="#services" className="font-ovo">
              Services
            </a>
          </li>
          <li>
            <a href="#work" className="font-ovo">
              My Work
            </a>
          </li>
          <li>
            <a href="#contact" className="font-ovo">
              Contact me
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-6">
          <button onClick={toggleTheme}>
            {theme === "dark" ? <BiSun className="size-6" /> : <BiMoon className="size-6" />}
          </button>
          <a
            href="#contact"
            className="ml-4 hidden items-center gap-2 rounded-full border border-gray-500 px-12 py-3 md:flex"
          >
            Contact{" "}
            <Image
              src={theme === "dark" ? assets.arrow_icon_dakr : assets.arrow_icon}
              alt="arrowicon"
              className="size-3"
            />
          </a>
          <button onClick={openMenu} className="md:hidden">
            <Image
              src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
              alt="mobileicon"
              className="size-6"
            />
          </button>
        </div>
        {/* Mobile menu */}
        <ul
          ref={sideMenuRef}
          className="dark:bg-darkHover fixed top-0 -right-64 bottom-0 z-50 flex h-screen w-64 flex-col gap-6 bg-rose-50 px-10 py-20 duration-500 md:hidden"
        >
          <button onClick={closeMenu} className="absolute top-6 right-6">
            <Image
              src={theme === "dark" ? assets.close_icon_dark : assets.close_icon}
              alt="closeicon"
              className="size-4"
            />
          </button>
          <li>
            <a onClick={closeMenu} href="#top" className="font-ovo">
              Home
            </a>
          </li>
          <li>
            <a onClick={closeMenu} href="#about" className="font-ovo">
              About me
            </a>
          </li>
          <li>
            <a onClick={closeMenu} href="#services" className="font-ovo">
              Services
            </a>
          </li>
          <li>
            <a onClick={closeMenu} href="#work" className="font-ovo">
              My Work
            </a>
          </li>
          <li>
            <a onClick={closeMenu} href="#contact" className="font-ovo">
              Contact me
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
