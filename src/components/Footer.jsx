import React from "react";
import { Facebook, Twitter, Instagram } from "lucide-react"; // Use relevant icons
import bistroLogo from "../assets/bistro-white.png"; // Ensure this path is correct

const Footer = () => {
  return (
    <footer className="bg-[#bd3e4c] text-white py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        
        {/* Logo + Address + Social Media */}
        <div>
          <img src={bistroLogo} alt="Bistro Logo" className="h-12 mb-4" />
          <p className="leading-relaxed">
            2 Lord Edward St,<br />
            Temple Bar,<br />
            D02 P634,<br />
            US
          </p>
          <h3 className="mt-6 font-semibold">Follow us</h3>
          <div className="flex gap-4 mt-2">
            <Facebook className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
            <Twitter className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
            <Instagram className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Menu</h3>
          <ul className="space-y-1">
            <li>Breakfast Menu</li>
            <li>Lunch Menu</li>
            <li>Dessert Menu</li>
            <li>Drinks Menu</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Resources</h3>
          <ul className="space-y-1">
            <li>About Us</li>
            <li>FAQ</li>
            <li>Contact Us</li>
            <li>Locations</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-xs mt-10 text-gray-200">
        © {new Date().getFullYear()} Bistro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
