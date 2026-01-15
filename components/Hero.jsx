import travller from "../assets/Traveller 1.png";

const Hero = () => {
  return (
    <section className="container mx-auto px-6 min-h-screen flex items-center">
      
      <div className="grid grid-cols-1 md:grid-cols-2 items-center w-full">
        
        {/* LEFT TEXT */}
        <div>
          <h5 className="font-bold text-[#df6951] mb-4">
            BEST DESTINATIONS AROUND THE WORLD
          </h5>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-[#181E4B]">
            Travel, enjoy <br />
            and live a new <br />
            and full life
          </h1>

          <p className="mt-6 text-gray-500 max-w-md">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening.
          </p>

          <div className="flex items-center gap-6 mt-8">
            <button className="bg-[#F1A501] text-white px-6 py-3 rounded-lg">
              Find out more
            </button>

            <button className="flex items-center gap-2 text-gray-600">
              ▶ Play Demo
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center mt-16 md:mt-0">
          <img
            src={travller}
            alt="Traveller"
            className="w-[380px] md:w-[450px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
