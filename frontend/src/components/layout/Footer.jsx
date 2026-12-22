import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import {
  InstagramIcon,
  YoutubeIcon,
  LinkedinIcon,
  BehanceIcon,
  XIcon,
} from "../ui/SocialIcons";

const Footer = () => {
  const socials = [
    { Icon: InstagramIcon, label: "Instagram" },
    { Icon: YoutubeIcon, label: "YouTube" },
    { Icon: BehanceIcon, label: "Behance" },
    { Icon: LinkedinIcon, label: "LinkedIn" },
    { Icon: XIcon, label: "X" },
  ];
  return (
    <footer className="bg-primary-secondary border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">MANOJ</span>
              <span className="text-accent-orange"> VISUALS</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Turning ideas into stunning visual experiences through 3D
              Animation, VFX, and Cinematic Storytelling.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-accent-orange transition-colors"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-accent-orange transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-accent-orange transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/reel"
                  className="hover:text-accent-orange transition-colors"
                >
                  Showreel
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>3D Animation</li>
              <li>VFX Compositing</li>
              <li>Film Editing</li>
              <li>Motion Graphics</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent-orange" />
                <span>hello@manojvisuals.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent-orange" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-gray-400 hover:text-accent-orange transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-center gap-2">
          <span>
            © {new Date().getFullYear()} Manoj Visuals. All rights reserved.
          </span>
          <Link
            to="/admin/login"
            className="text-gray-600 hover:text-accent-orange transition-colors flex items-center gap-1"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
