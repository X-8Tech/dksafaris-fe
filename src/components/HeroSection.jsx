import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[3s]"
        style={{ backgroundImage: "url('/images/safari-bg.jpg')" }}
      ></div>

      {/* Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-blue-950/70"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/15 via-transparent to-blue-400/15 mix-blend-overlay"></div>

      {/* Ambient Light Blurs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-400/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-24 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-[140px]"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-center text-white px-4 sm:px-6 md:px-12 z-10"
      >
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] leading-tight max-w-4xl mx-auto"
        >
          <span className="bg-gradient-to-r from-orange-400 via-yellow-300 to-blue-400 bg-clip-text text-transparent">
            Discover Adventure with DK Safaris
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-4 sm:mt-6 text-base sm:text-lg md:text-2xl text-gray-100/90 max-w-2xl mx-auto leading-relaxed"
        >
          Book, travel, and explore Kenya’s wild beauty — one unforgettable journey at a time.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
        >
          <a
            href="/rider"
            className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 sm:px-10 sm:py-3.5 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-3/4 sm:w-auto text-center"
          >
            Book a Ride
          </a>
          <a
            href="/safaris"
            className="bg-white/90 hover:bg-white text-blue-700 px-8 py-3 sm:px-10 sm:py-3.5 rounded-full font-semibold shadow-lg hover:scale-105 transition-all duration-300 w-3/4 sm:w-auto text-center"
          >
            Explore Safaris
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 transform -translate-x-1/2 text-center z-10"
      >
        <p className="text-white/80 text-xs sm:text-sm mb-2 tracking-widest">
          SCROLL DOWN
        </p>
        <div className="w-6 h-10 border-2 border-white/70 rounded-full mx-auto flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 18, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-2 h-2 bg-white rounded-full"
          ></motion.div>
        </div>
      </motion.div>
    </section>
  );
}
