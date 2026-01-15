const Footer = () => {
    return (
      <footer className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-[#181E4B] mb-4">
              Jadoo.
            </h2>
            <p className="text-[#5E6282] text-sm leading-relaxed">
              Book your trip in minute, get full <br />
              Control for much longer.
            </p>
          </div>
  
          {/* Company */}
          <div>
            <h4 className="font-bold text-lg text-[#080809] mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-[#5E6282] text-sm">
              <li className="hover:text-black cursor-pointer">About</li>
              <li className="hover:text-black cursor-pointer">Careers</li>
              <li className="hover:text-black cursor-pointer">Mobile</li>
            </ul>
          </div>
  
          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg text-[#080809] mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-[#5E6282] text-sm">
              <li className="hover:text-black cursor-pointer">Help / FAQ</li>
              <li className="hover:text-black cursor-pointer">Press</li>
              <li className="hover:text-black cursor-pointer">Affiliates</li>
            </ul>
          </div>
  
          {/* More */}
          <div>
            <h4 className="font-bold text-lg text-[#080809] mb-4">
              More
            </h4>
            <ul className="space-y-2 text-[#5E6282] text-sm">
              <li className="hover:text-black cursor-pointer">Airlinefees</li>
              <li className="hover:text-black cursor-pointer">Airline</li>
              <li className="hover:text-black cursor-pointer">Low fare tips</li>
            </ul>
          </div>
  
        </div>
  
        {/* Bottom text */}
        <div className="text-center mt-16 text-[#5E6282] text-sm">
          All rights reserved @jadoo.co
        </div>
      </footer>
    );
  };
  
  export default Footer;
  