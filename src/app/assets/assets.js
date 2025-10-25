import logo from "./logo.png";
import logo_dark from "./logo_white.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dakr from "./arrow-icon-dark.png";
import menu_icon from "./menu-black.png";
import menu_icon_dark from "./menu-white.png";
import headerbgcolor from "./header-bg-color.png";
import close_icon from "./close-black.png";
import close_icon_dark from "./close-white.png";
import hero_img from "./Hero_img.png";
import hero_img_dark from "./Hero_img-bg_white.png";
import hand_icon from "./hand-icon.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import figma from "./figma.png";
import mongodb from "./mongodb.png";
import firebasee from "./firebase.png";
import git from "./git.png";
import globe_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import graphic_icon from "./graphics-icon.png";
import send_icon from "./send-icon.png"

export const assets = {
  logo,
  logo_dark,
  arrow_icon,
  arrow_icon_dakr,
  menu_icon,
  menu_icon_dark,
  headerbgcolor,
  close_icon,
  close_icon_dark,
  hero_img,
  hero_img_dark,
  hand_icon,
  hero_img,
  hero_img_dark,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  figma,
  mongodb,
  firebasee,
  git,
  globe_icon,
  mobile_icon,
  ui_icon,
  graphic_icon,
  send_icon
};

export const workData = [
  {
    title: "Frontend project",
    description: "Web Design",
    bgImage: "/work-1.png",
  },
  {
    title: "Geo based app",
    description: "Mobile App",
    bgImage: "/work-2.png",
  },
  {
    title: "Photography site",
    description: "Web Design",
    bgImage: "/work-3.png",
  },
  {
    title: "UI/UX designing",
    description: "UI/UX design",
    bgImage: "/work-4.png",
  },
];

export const servicesData = [
  {
    icon: assets.globe_icon,
    title: "Web design",
    description: "Web design is the process of building, programming...",
    link: "",
  },
  {
    icon: assets.mobile_icon,
    title: "Mobile app",
    description:
      "Mobile app development involves creating software for mobile devices...",
    link: "",
  },
  {
    icon: assets.ui_icon,
    title: "UI/UX design",
    description:
      "UI/UX design focuses on creating a seamless use experience...",
    link: "",
  },
  {
    icon: assets.globe_icon,
    title: "Performance Optimization",
    description:
      "Boost your website speed for better engagement and SEO rankings.",
    link: "",
  },
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Languages",
    description: "HTML, JavaScript React Js, Next Js",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description: "B.Tech in Computer Science",
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: "Projects",
    description: "Built more than 5 Projects",
  },
];

export const toolsData = [
  assets.vscode,
  assets.figma,
  assets.mongodb,
  assets.firebasee,
  assets.git,
];
