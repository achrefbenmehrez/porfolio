import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

import cvFileEN from "../assets/Achref_Ben_Mehrez_CV_EN.pdf";
import cvFileFR from "../assets/Achref_Ben_Mehrez_CV_FR.pdf";
import cvIcon from "../assets/cv.png";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [languages, setLanguages] = useState([
    {
      key: "en",
      name: "English",
      flag: "us",
    },
    {
      key: "fr",
      name: "French",
      flag: "fr",
    },
    {
      key: "es",
      name: "Spanish",
      flag: "es",
    },
    {
      key: "de",
      name: "German",
      flag: "de",
    },
  ]);

  const selectedLanguage = languages.find(
    (language) => language.key == i18n.language
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownloadCV = (e) => {
    e.preventDefault();

    let path = cvFileEN;
    if (i18n.language === "fr") {
      path = cvFileFR;
    }

    const link = document.createElement("a");
    link.href = path;
    link.download = `Achref_Ben_Mehrez_CV.${i18n.language}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleLanguageChange = async (language) => {
    await i18n.changeLanguage(language.key);
    setIsOpen(false);
  };

  const LANGUAGE_SELECTOR_ID = "language-selector";
  useEffect(() => {
    const handleWindowClick = (event) => {
      const target = event.target.closest("button");
      if (target && target.id === LANGUAGE_SELECTOR_ID) {
        return;
      }
      setIsOpen(false);
    };
    window.addEventListener("click", handleWindowClick);
    return () => {
      window.removeEventListener("click", handleWindowClick);
    };
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="w-9 h-9 object-contain" />
          <p className="text-white text-[18px] font-bold cursor-pointer flex ">
            Achref Ben Mehrez
          </p>
        </Link>

        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{t(`navbar.${nav.id}`)}</a>
            </li>
          ))}
          <li>
            <button
              className="flex items-center cursor-pointer"
              onClick={handleDownloadCV}
              aria-label="Download CV"
            >
              <img
                src={cvIcon}
                alt="Download CV"
                className="w-8 h-8 mr-2 text-primary"
              />
            </button>
          </li>
          <button
            id={LANGUAGE_SELECTOR_ID}
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 relative" // Added "relative" class
            aria-expanded={isOpen}
          >
            <span className="flex items-center justify-between w-full">
              <span className={`fi fi-${selectedLanguage.flag} fis`} />
              <span className="ml-2">{selectedLanguage.name}</span>
            </span>
            <svg
              className="-me-1 ms-2 h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10.293 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L10 12.586l3.293-3.293a1 1 0 011.414 1.414l-4 4z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </ul>
        {isOpen && (
          <div
            className="origin-top-right absolute mt-2 w-44 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5"
            style={{
              top: "65%",
              right: "5%",
            }}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby={LANGUAGE_SELECTOR_ID}
          >
            <div className="py-1" role="none">
              {languages.map((language, index) => (
                <button
                  key={language.key}
                  onClick={() => handleLanguageChange(language)}
                  className={`${
                    selectedLanguage?.key === language.key
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-700"
                  } block px-4 py-2 text-sm text-start items-center w-full hover:bg-gray-100`}
                  role="menuitem"
                >
                  <span className="flex items-center justify-between w-full">
                    <span className={`fi fi-${language.flag} fis`} />
                    <span className="ml-2">{language.name}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="sm:hidden flex flex-1 justify-end items-center">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{t(nav.id)}</a>
                </li>
              ))}
              <li>
                <button
                  className="flex items-center cursor-pointer"
                  onClick={handleDownloadCV}
                  aria-label="Download CV"
                >
                  <img
                    src={cvIcon}
                    alt="Download CV"
                    className="w-8 h-8 mr-2 text-primary"
                  />
                </button>
              </li>
              <button
                id={LANGUAGE_SELECTOR_ID}
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="inline-flex items-center justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 relative" // Added "relative" class
                aria-expanded={isOpen}
              >
                <span className="flex items-center justify-between w-full">
                  <span className={`fi fi-${selectedLanguage.flag} fis`} />
                  <span className="ml-2">{selectedLanguage.name}</span>
                </span>
                <svg
                  className="-me-1 ms-2 h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L10 12.586l3.293-3.293a1 1 0 011.414 1.414l-4 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
