// src/components/Navbar/Navbar.jsx
import { useRef, useState } from "react";
import companyLogo from "../assets/company-logo.png";
import { Link, NavLink } from "react-router";
import { IoArrowForward } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";
import MegaMenu from "./MegaMenu";
import { megaMenuData } from "../constants/megaMenuData";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [mobileCategory, setMobileCategory] = useState(null);

  const navItems = [
    { title: "What we do", link: "/what-we-do", dropdown: true },
    { title: "Who we are ", link: "/who-we-are", dropdown: true },
    { title: "Our work", link: "/our-work", dropdown: false },
    { title: "Resources", link: "/resources", dropdown: false },
  ];

  const handleMouseEnter = (title) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(title);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const toggleMobileDropdown = (title) => {
    setMobileDropdown(mobileDropdown === title ? null : title);
    setMobileCategory(null);
  };

  const toggleMobileCategory = (key) => {
    setMobileCategory(mobileCategory === key ? null : key);
  };

  return (
    <>
      <nav className="flex justify-between items-center px-6 lg:px-12 xl:px-16 py-4 relative">
        {/* Left Side */}
        <div className="flex items-center gap-8">
          <div className="w-16 h-16 overflow-hidden">
            <img
              src={companyLogo}
              alt="squarelabs-logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Desktop Menu — unchanged, hover-driven */}
          <div className="hidden lg:flex gap-10">
            {navItems.map((item) => (
              <Link
                key={item.title}
                to={item.link}
                style={{ position: "relative" }}
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.title)}
                onMouseLeave={() => item.dropdown && handleMouseLeave()}
              >
                <div className="group flex items-center gap-2">
                  <span className="text-text-quarternary-color group-hover:text-primary-color transition">
                    {item.title}
                  </span>

                  {item.dropdown && (
                    <MdKeyboardArrowDown
                      className={`transition duration-300 ${
                        openMenu === item.title
                          ? "rotate-180 text-primary-color"
                          : "text-text-quarternary-color"
                      }`}
                    />
                  )}
                </div>

                {item.dropdown && megaMenuData[item.title] && (
                  <MegaMenu
                    visible={openMenu === item.title}
                    categories={megaMenuData[item.title]}
                  />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link
            to="/start-a-project"
            className="hidden lg:flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-color to-secondary-color px-6 py-4"
          >
            <span className="text-white">Start a Project</span>
            <IoArrowForward className="text-white text-2xl" />
          </Link>

          <button
            className="lg:hidden text-black"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiOutlineX size={32} /> : <HiOutlineMenu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#F8F8F5] px-6 py-6 max-h-[calc(100vh-96px)] overflow-y-auto">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <div key={item.title} className="border-b border-gray-200 last:border-b-0">
                {item.dropdown ? (
                  <>
                    {/* Whole row is now a toggle button — clicking anywhere opens the dropdown */}
                    <button
                      onClick={() => toggleMobileDropdown(item.title)}
                      className="w-full flex items-center justify-between py-3"
                    >
                      <span
                        className={`transition ${
                          mobileDropdown === item.title ? "text-primary-color" : "text-gray-800"
                        }`}
                      >
                        {item.title}
                      </span>

                      <MdKeyboardArrowDown
                        className={`text-xl transition-transform duration-300 ${
                          mobileDropdown === item.title
                            ? "rotate-180 text-primary-color"
                            : "text-gray-800"
                        }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        mobileDropdown === item.title
                          ? "max-h-[2000px] opacity-100 pb-3"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="flex flex-col gap-1 pl-2">
                        {(megaMenuData[item.title] || []).map((category) => {
                          const categoryKey = `${item.title}-${category.id}`;
                          const isCategoryOpen = mobileCategory === categoryKey;

                          return (
                            <div key={category.id} className="border-l-2 border-gray-200 pl-3">
                              <button
                                onClick={() => toggleMobileCategory(categoryKey)}
                                className="w-full flex items-center justify-between py-2 text-left"
                              >
                                <span
                                  className={`font-semibold text-base font-outfit ${
                                    isCategoryOpen ? "text-primary-color" : "text-gray-800"
                                  }`}
                                >
                                  {category.label}
                                </span>
                                <MdKeyboardArrowDown
                                  className={`text-lg shrink-0 transition-transform duration-300 ${
                                    isCategoryOpen ? "rotate-180 text-primary-color" : "text-gray-500"
                                  }`}
                                />
                              </button>

                              <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                  isCategoryOpen
                                    ? "max-h-[1000px] opacity-100 pb-2"
                                    : "max-h-0 opacity-0"
                                }`}
                              >
                                <div className="flex flex-col gap-3 pl-2">
                                  {(category.items || []).map((sub) => (
                                    <Link
                                      key={sub.title}
                                      to={sub.href}
                                      onClick={() => setMenuOpen(false)}
                                      className="group flex flex-col gap-0.5"
                                    >
                                      <span className="flex items-center gap-1.5 font-semibold text-sm text-primary-color font-outfit">
                                        {sub.title}
                                        <IoArrowForward className="text-base transition-transform duration-200 group-hover:translate-x-1" />
                                      </span>
                                      <p className="m-0 text-xs text-text-secondary-color leading-relaxed font-outfit">
                                        {sub.description}
                                      </p>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    to={item.link}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-gray-800 hover:text-green-500"
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            ))}

            <Link
              to="/start-a-project"
              onClick={() => setMenuOpen(false)}
              className="bg-green-500 text-white rounded-full px-5 py-3 text-center mt-3"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;