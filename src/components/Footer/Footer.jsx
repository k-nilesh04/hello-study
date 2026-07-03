import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Globe2, Users } from "lucide-react";


const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-16">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div >
              <img src="./public/logo1.png" alt="Hello Study Logo" className="h-20 w-20" />
            </div>

            <div>
              <h2 className="text-white text-xl font-bold">
                Hello Study Global
              </h2>
            </div>
          </div>

          <p className="text-sm leading-7">
            Helping students achieve their dream of studying abroad through
            personalized counselling, university selection, visa guidance,
            scholarships, and complete admission support.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="bg-slate-800 hover:bg-cyan-600 p-2 rounded-lg transition"
            >
              <Globe2 size={20} />
            </a>

            <a href="#" className="bg-slate-800 hover:bg-gray-600 p-2 rounded-lg transition">
              <Users size={20} />
            </a>

            <a href="#" className="bg-slate-800 hover:bg-amber-600 p-2 rounded-lg transition">
              <Mail size={20} />
            </a>

            <a href="#" className="bg-slate-800 hover:bg-green-600 p-2 rounded-lg transition">
              <Phone size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-blue-400 transition">
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/book-session"
                className="hover:text-blue-400 transition"
              >
                Book Session
              </Link>
            </li>

            <li>
              <Link to="/blog" className="hover:text-blue-400 transition">
                Blog
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-blue-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-5">
            Our Services
          </h3>

          <ul className="space-y-3">
            <li>Admission Guidance</li>
            <li>University Selection</li>
            <li>Scholarship Assistance</li>
            <li>Visa Support</li>
            <li>Career Counselling</li>
            <li>Education Loan Guidance</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-5">
            Contact Us
          </h3>

          <div className="space-y-5">

            <div className="flex gap-3">
              <MapPin className="text-blue-500 mt-1" size={20} />
              <p className="text-sm leading-6">
                New Delhi, India
              </p>
            </div>

            <div className="flex gap-3">
              <Phone className="text-blue-500" size={20} />
              <p>+91 XXXXX XXXXX</p>
            </div>

            <div className="flex gap-3">
              <Mail className="text-blue-500" size={20} />
              <p>info@hellostudy.org</p>
            </div>

          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-6">

          <div>
            <h3 className="text-white text-xl font-semibold">
              Subscribe to our Newsletter
            </h3>

            <p className="text-sm mt-2 text-gray-400">
              Get study abroad updates, scholarships, and university news.
            </p>
          </div>

          <form className="flex w-full lg:w-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-slate-800 px-4 py-3 rounded-lg outline-none w-full lg:w-80"
            />

            <button className="bg-blue-600 hover:bg-blue-700 px-6 rounded-lg text-white font-semibold transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          <p>
            © {new Date().getFullYear()} Hello Study. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <Link
              to="/"
              className="hover:text-blue-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/"
              className="hover:text-blue-400 transition"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;