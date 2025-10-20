import HeroSection from "../components/HeroSection";
import SafariPreview from "../components/SafariPreview";
import Footer from "../components/Footer";
import InstallAppButton from '../components/InstallAppButton';


export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50 via-white to-blue-50 text-gray-800">
      {/* 🏞️ Hero Section */}
      <section className="relative">
        <HeroSection />

        {/* Ambient Overlay Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-100/30 via-transparent to-blue-100/30 pointer-events-none"></div>
      </section>

      {/* 🐘 Safari Preview */}
      <section className="flex-1 py-20 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-white via-orange-50/30 to-blue-50/30">
        <SafariPreview />
      </section>

      {/* 🚙 Call to Action */}
      <section className="relative bg-gradient-to-r from-orange-500 to-blue-600 text-white py-20 px-8 mt-10 rounded-t-[2.5rem] shadow-2xl overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute -top-10 -right-10 w-56 h-56 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 animate-fadeInUp">
            Ready to Start Your Adventure?
          </h3>
          <p className="text-white/90 text-lg mb-8 animate-fadeInUp delay-100">
            Book a ride to your dream destination or become a trusted DK Safaris driver today.
          </p>

          <div className="flex justify-center flex-wrap gap-5 animate-fadeInUp delay-200">
            <a
              href="/rider"
              className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Book a Ride
            </a>
            <a
              href="/login"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Driver Login
            </a>
          </div>
           {/* Install App button */}
        <div className="w-full">
          <InstallAppButton />
        </div>
        </div>

        {/* Subtle gradient overlay at top */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>
      </section>

      {/* 🌍 Footer */}
      <Footer />
    </div>
  );
}
