import italy from '../assets/Rectangle 14 (2).png';
import uk from '../assets/Rectangle 14 (1).jpg';
import europe from '../assets/Rectangle 14 (3).png';
import location from '../assets/location.png';

const TopSelling = () => {
  return (
    <section className="py-20 bg-gray-50">
      {/* Header */}
      <div className="text-center mb-14 px-4">
        <h6 className="text-[#5e6282] font-bold uppercase tracking-widest">
          Top Selling
        </h6>
        <h3 className="font-bold text-4xl mt-2 text-[#14183E]">
          Top Destinations
        </h3>
      </div>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto px-4 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* Card 1 */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300">
          <img src={italy} alt="Italy" className="w-full h-64 object-cover" />

          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <h6 className="font-semibold text-lg text-[#14183E]">
                Rome, Italy
              </h6>
              <span className="font-bold text-gray-700">$5.42k</span>
            </div>

            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <img src={location} alt="location" className="w-4 h-4" />
              <span>10 Days Trip</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300">
          <img src={uk} alt="UK" className="w-full h-64 object-cover" />

          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <h6 className="font-semibold text-lg text-[#14183E]">
                London, UK
              </h6>
              <span className="font-bold text-gray-700">$4.2k</span>
            </div>

            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <img src={location} alt="location" className="w-4 h-4" />
              <span>12 Days Trip</span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 transition duration-300">
          <img src={europe} alt="Europe" className="w-full h-64 object-cover" />

          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <h6 className="font-semibold text-lg text-[#14183E]">
                Full Europe
              </h6>
              <span className="font-bold text-gray-700">$15k</span>
            </div>

            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <img src={location} alt="location" className="w-4 h-4" />
              <span>28 Days Trip</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TopSelling;
