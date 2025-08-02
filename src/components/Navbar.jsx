import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

export default function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
            setShowNavbar(false); // Hide navbar on scroll down
          } else {
            setShowNavbar(true); // Show on scroll up
          }

          setIsScrolled(currentScrollY > 100);
          lastScrollY.current = currentScrollY;
          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 
        ${showNavbar ? "translate-y-0" : "-translate-y-full"}
        ${
          isScrolled
            ? "bg-white shadow-md text-black"
            : "bg-transparent text-white"
        }
      `}
    >
      <div className="px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <img
          src="/assets/bistro.svg"
          alt="Bistro Logo"
          className="w-24 h-auto"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-lg font-semibold">
          <li className="cursor-pointer hover:text-rose-700">About us</li>
          <li className="cursor-pointer hover:text-rose-700">Menus</li>
          <li className="cursor-pointer hover:text-rose-700">Contact us</li>
          <li className="cursor-pointer hover:text-rose-700">Order online</li>
        </ul>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex space-x-4 text-xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-700"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-700"
          >
            <FaInstagram />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {/* Mobile Sliding Menu */}
      {/* Mobile Sliding Menu */}
      <div
        className={`fixed top-0 right-0 w-[60%] h-screen transform transition-transform duration-300 z-50 md:hidden 
    ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"} 
    bg-rose-700 text-white`}>
        <div className="relative flex flex-col h-full w-full p-6 pt-20 bg-rose-700">
          {/* Close Button inside menu */}
          <button
            className="absolute top-4 right-4 text-white text-3xl"
            onClick={() => setMobileMenuOpen(false)}
          >
            <IoClose />
          </button>

          {/* Navigation Links */}
          <ul className="flex flex-col space-y-6 text-lg font-semibold mt-6">
            <li className="cursor-pointer hover:text-yellow-300">About us</li>
            <li className="cursor-pointer hover:text-yellow-300">Menus</li>
            <li className="cursor-pointer hover:text-yellow-300">Contact us</li>
            <li className="cursor-pointer hover:text-yellow-300">
              Order online
            </li>
          </ul>

          {/* Spacer to push icons to the bottom */}
          <div className="flex-grow" />

          {/* Social Icons */}
          <div className="flex flex-col items-start space-y-4 pt-8 text-2xl">
            <span className="font-semibold text-white text-sm tracking-wide">
              Follow us
            </span>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
