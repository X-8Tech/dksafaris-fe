import {
  FaWhatsapp,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGlobe,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-700 to-blue-800 text-white mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-extrabold mb-3 tracking-wide text-orange-400">
            DK SAFARIS
          </h3>
          <p className="text-white/80 leading-relaxed">
            Your trusted ride & safari partner across Kenya. Book rides, plan
            trips, and explore the beauty of Africa with ease.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 uppercase tracking-wide text-orange-400">
            Quick Links
          </h4>
          <ul className="space-y-3">
            <li>
              <a
                href="/rider"
                className="hover:text-orange-300 transition duration-200"
              >
                Book a Ride
              </a>
            </li>
            <li>
              <a
                href="/safaris"
                className="hover:text-orange-300 transition duration-200"
              >
                Explore Safaris
              </a>
            </li>
            <li>
              <a
                href="/profile"
                className="hover:text-orange-300 transition duration-200"
              >
                My Profile
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h4 className="text-lg font-semibold mb-4 uppercase tracking-wide text-orange-400">
            Contact Us
          </h4>
          <p className="mb-2">
            WhatsApp:{" "}
            <a
              href="https://wa.me/254703904566"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-300 hover:underline"
            >
              0703 904 566
            </a>
          </p>
          <p>Phone: 0731 470 726 / 0720 534 888</p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="mailto:derickgachie97@gmail.com"
              className="text-orange-300 hover:underline"
            >
              derickgachie97@gmail.com
            </a>
          </p>

          {/* Social Media Icons */}
          <div className="flex space-x-4 mt-5 text-xl">
            <a
              href="https://wa.me/254703904566"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-transform hover:scale-110"
            >
              <FaWhatsapp />
            </a>
            <a
              href="#"
              className="hover:text-orange-400 transition-transform hover:scale-110"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="hover:text-orange-400 transition-transform hover:scale-110"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="hover:text-orange-400 transition-transform hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="hover:text-orange-400 transition-transform hover:scale-110"
            >
              <FaGlobe />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center bg-blue-900 py-4 text-white/80 text-sm border-t border-white/10">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-orange-400">DK SAFARIS</span>. All
        rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
