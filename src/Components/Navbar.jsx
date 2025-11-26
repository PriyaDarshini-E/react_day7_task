import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Left Section */}
          <h4 className="text-lg font-semibold">
            Priya Darshini Assignment
          </h4>

          {/* Right Nav Links */}
          <nav className="flex gap-6 text-white">
            <Link 
              to="/" 
              className="hover:text-yellow-300 transition font-medium"
            >
              useEffect Notes
            </Link>

            <Link 
              to="/Process" 
              className="hover:text-yellow-300 transition font-medium"
            >
              Process of useEffect
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;
