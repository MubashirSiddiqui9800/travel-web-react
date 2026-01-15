import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <header className="container mx-auto px-6 py-6">
      <nav className="flex justify-between items-center">
        
        {/* LOGO */}
        <img src={logo} alt="Logo" />

        {/* LINKS */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700">
          <li><Link to="/">Destinations</Link></li>
          <li><Link to="/">Hotels</Link></li>
          <li><Link to="/">Flights</Link></li>
          <li><Link to="/">Bookings</Link></li>
          <li><Link to="/">Login</Link></li>

          <li>
            <Link
              to="/signup"
              className="border px-4 py-2 rounded-md"
            >
              Sign up
            </Link>
          </li>

          <li>
            <select className="bg-transparent">
              <option>EN</option>
            </select>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
