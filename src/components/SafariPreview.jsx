import SafariCard from "./SafariCard";

function SafariPreview() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white via-blue-50 to-orange-50">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-600 mb-4 animate-fadeInUp">
          Featured Safaris
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto animate-fadeInUp delay-200">
          Discover breathtaking destinations and thrilling safari experiences
          across Kenya. Your adventure begins here.
        </p>

        {/* Safari Cards */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 animate-fadeInUp delay-300">
          <SafariCard
            image="/images/safari-bg.jpg"
            title="Nairobi National Park"
            description="Experience wildlife right next to the city — where lions meet skyscrapers."
          />
          <SafariCard
            image="/images/safari-bg.jpg"
            title="Maasai Mara"
            description="Witness the great migration and the vast, untamed beauty of the savannah."
          />
          <SafariCard
            image="/images/safari-bg.jpg"
            title="Amboseli Safari"
            description="Journey among elephants with the majestic Mount Kilimanjaro as your backdrop."
          />
        </div>
      </div>
    </section>
  );
}

export default SafariPreview;
