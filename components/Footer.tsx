import Image from 'next/image';
import Link from 'next/link';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-gradient text-gray-300">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-14 h-14 bg-white rounded-lg p-2.5 flex items-center justify-center shadow-md ring-2 ring-white/20">
                <Image
                  src="/publiclogo-arotech.png"
                  alt="ARO Technologies Inc. Logo"
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  ARO Technologies Inc.
                </h3>
                <p className="text-sm text-gray-400">Excellence Since 1990</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Delivering high-quality industrial automation solutions with over 30 years
              of proven expertise. From design to deployment, we're your trusted partner
              in automation excellence.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-accent-gold rounded-lg flex items-center justify-center transition-colors"
              >
                <FaLinkedin className="text-lg" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-accent-gold rounded-lg flex items-center justify-center transition-colors"
              >
                <FaTwitter className="text-lg" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-accent-gold rounded-lg flex items-center justify-center transition-colors"
              >
                <FaFacebook className="text-lg" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/#home" className="hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-primary-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="hover:text-primary-400 transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-primary-400 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-primary-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 text-lg">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p>35 Stewart Rd.</p>
                  <p>Collingwood, ON</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="text-primary-400 mt-1 flex-shrink-0" />
                <div>
                  <p>
                    <a href="tel:7054460648" className="hover:text-primary-400 transition-colors">
                      705.446.0648
                    </a>
                  </p>
                  <p className="text-sm text-gray-500">Fax: 705.446.1988</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary-400 mt-1 flex-shrink-0" />
                <a
                  href="mailto:aro@arotech.ca"
                  className="hover:text-primary-400 transition-colors"
                >
                  aro@arotech.ca
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} ARO Technologies Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <p className="text-gray-500">
                ECRA/ESA: 7005451
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


