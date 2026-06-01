 
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaMapLocationDot, FaEnvelope } from 'react-icons/fa6';

const Footer = () => {
  const quickLinks = [
    { name: 'Dashboard', path: '/' },
    { name: 'Academic', path: '/academic' },
    { name: 'Play Material', path: '/play-material' },
    { name: 'Cultural Event', path: '/cultural-event' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Staff Details', path: '/students-staff' },
  ];

  const contactInfo = [
    { 
      icon: FaMapLocationDot, 
      url: 'https://www.google.com/maps/search/3%2F252+RadhaKrishnan+Street+Srinivasapuram+East+Mayiladuthurai+609001',
      label: 'View on Map'
    },
    { 
      icon: FaWhatsapp, 
      url: 'https://wa.me/917358231435',
      label: 'Message on WhatsApp'
    },
    { 
      icon: FaEnvelope, 
      url: 'mailto:mrcmsmohith04@gmail.com',
      label: 'Send Email'
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white mt-12">
      {/* Main Footer Content */}
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Simple Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-transparent bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-transparent bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text">
                Contact Us
              </h3>
              
              {/* Contact Details Text */}
              <div className="space-y-3 mb-4">
                <div className="flex gap-3">
                  <span className="text-pink-400 text-lg flex-shrink-0">📍</span>
                  <div>
                    <p className="text-pink-400 font-semibold text-sm">Address</p>
                    <p className="text-gray-300 text-sm">3/252 RadhaKrishnan Street, Srinivasapuram East, Mayiladuthurai, Pincode: 609001</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-pink-400 text-lg flex-shrink-0">📞</span>
                  <div>
                    <p className="text-pink-400 font-semibold text-sm">Phone</p>
                    <a href="tel:9003754100" className="text-gray-300 hover:text-pink-400 text-sm transition-colors">9003754100</a>
                  </div>
                </div>
              </div>

              {/* Contact Icons */}
              <div className="flex gap-3">
                {contactInfo.map((info, index) => (
                  <div key={index} className="relative group">
                    <a 
                      href={info.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-pink-500/50"
                      title={info.label}
                    >
                      <info.icon className="text-lg" />
                    </a>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap border border-pink-500">
                        {info.label}
                      </div>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-transparent bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text">
                Opening Hours
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                  <span className="text-gray-300 text-sm">Monday - Friday</span>
                  <span className="text-white text-sm">9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-white/5">
                  <span className="text-gray-300 text-sm">Saturday & Sunday</span>
                  <span className="text-white text-sm">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-4 mt-4 border-t border-white/10">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 text-center text-gray-400 text-xs">
              <Link to="/privacy" className="hover:text-white transition-colors duration-300">
                Privacy
              </Link>
              <span className="hidden sm:inline">•</span>
              <Link to="/terms" className="hover:text-white transition-colors duration-300">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;