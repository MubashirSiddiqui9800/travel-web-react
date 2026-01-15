import Group48 from '../assets/Group 48.png';
import Group51 from '../assets/Group 51.png';
import Group49 from '../assets/Group 49.png';
import Group50 from '../assets/Group 50.png';
const Category = () => {
  return (
    <section className="py-16 bg-gray-50">
      {/* Header */}
      <div className="text-center mb-12 px-4">
        <h6 className="text-[#5e6282] font-bold">CATEGORY</h6>
        <h3 className="font-bold text-4xl mt-2">We Offer Best Services</h3>
      </div>

      {/* Cards Container */}
      <div className="container mx-auto px-4 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
          <img src={Group48} alt="satellite-dish" className="w-24 h-24 mb-4" />
          <h5 className="font-bold text-lg mb-2">Calculated Weather</h5>
          <p className="text-gray-500 text-sm">
            Build wicket longer <br />
            admire to barton <br />
            vanity itself do in it.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
          <img src={Group51} alt="satellite-dish" className="w-24 h-24 mb-4" />
          <h5 className="font-bold text-lg mb-2">Best Flights</h5>
          <p className="text-gray-500 text-sm">
          Engrossed listening. <br />
          Park gate sell they <br />
           west hard for the.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
          <img src={Group50} alt="satellite-dish" className="w-24 h-24 mb-4" />
          <h5 className="font-bold text-lg mb-2">Local Events</h5>
          <p className="text-gray-500 text-sm">
          Barton vanity itself do <br />
          in it. Preferd to men it <br />
          engrossed listening.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
          <img src={Group49} alt="satellite-dish" className="w-24 h-24 mb-4" />
          <h5 className="font-bold text-lg mb-2">Customization</h5>
          <p className="text-gray-500 text-sm">
          We deliver outsourced <br />
           aviation services for <br />
            military customers
          </p>
        </div>
      </div>
    </section>
  );
};

export default Category;
