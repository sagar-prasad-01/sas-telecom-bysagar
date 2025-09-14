import { useState, useEffect } from "react";
import logo from "./assets/logo/logo.png";
import { motion } from "motion/react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className={`sticky top-0 z-[999] transition-all duration-500 ${
        scrolled
          ? "bg-white/70 backdrop-blur-md shadow-md"
          : "bg-white"
      } border-b border-black/10`}
    >
      <div className="flex justify-between lg:p-3 p-2 pl-5 items-center max-w-7xl mx-auto">
      
        <motion.img
          src={logo}
          alt="Logo"
          className="h-7 cursor-pointer"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        />

       
        <nav className="hidden lg:flex gap-6">
          {["Home", "Tariffs", "Goods", "Services", "News", "About Us", "Contacts"].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="relative w-fit text-gray-700 font-medium transition-colors duration-300 hover:text-red-600
                  after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-red-600
                  after:transition-all after:duration-500 hover:after:w-full"
              >
                {item}
              </a>
            )
          )}
        </nav>

     
        <div className="hidden lg:flex gap-3">
          <button className="p-1.5 px-5 text-red-600 border-2 border-red-600 rounded-2xl hover:bg-red-50 transition">
            Login
          </button>
          <button className="p-2 px-7 text-white bg-red-600 rounded-2xl hover:bg-red-700 transition">
            Submit an application
          </button>
        </div>

       
        <button
          className="lg:hidden p-3 mr-2 text-2xl text-gray-600 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <motion.i
            className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}
            whileTap={{ scale: 0.9, rotate: -10 }}
            transition={{ type: "spring", stiffness: 300 }}
          ></motion.i>
        </button>
      </div>

    
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:hidden bg-white shadow-md p-5 space-y-4"
        >
          <nav className="flex flex-col gap-4">
            {["Home", "Tariffs", "Goods", "Services", "News", "About Us", "Contacts"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="relative w-fit text-gray-700 transition-colors duration-300 hover:text-red-600
                    after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-red-600
                    after:transition-all after:duration-500 hover:after:w-full"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          <div className="grid gap-3">
            <button className="p-2 w-20 text-red-600 border-2 border-red-600 rounded-2xl hover:bg-red-50 transition">
              Login
            </button>
            <button className="p-2 w-60 text-white bg-red-600 rounded-2xl hover:bg-red-700 transition">
              Submit an application
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
