import logo from "./assets/logo/logo.png";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
const Footer = () => {
  return (
    <div className=" bg-[#0b0d17]">
        <div className="grid sm:grid-cols-3  max-w-7xl mx-auto lg:p-6 p-12 text-white sm:items-start sm:justify-between gap-20 place-item-center">
        <div>
            <img src={logo} alt=""  className="w-40 gap-10 mb-2"/>
        <p className="text-[#9ca5ac]">
            Sas Telecom is a trusted ICT and telecommunications solutions provider, established in 2015. The company specializes in delivering reliable internet connectivity, structured networking, software development.
        </p>
        <div>
            <h2 className="md:text-2xl font-semibold my-2">Social Meadia</h2>
            <span><FacebookIcon/></span>
            <span className="mx-2"><InstagramIcon/></span>
            <span><XIcon/></span>
        </div>
        </div>
        <div className="md:ml-15 sm:ml-10">
            <h2 className="text-xl md:text-2xl font-semibold mb-2">Company</h2>
            <ul className="text-[#9ca5ac] md:text-xl ">
                <li><a href="#">Tariffs</a></li>
                <li><a href="#">Shop</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contacts</a></li>
               
            </ul>
        </div>

        <div className="lg:ml-5">
             <h2 className="text-xl md:text-2xl font-semibold mb-2">Terms & Conditions</h2>
            <ul className="text-[#9ca5ac]">
                <li><a href="#">Public offer agreement</a></li>
                <li><a href="#">Privacy Policy</a></li>
            </ul>
        </div>

    </div>
    </div>
  )
}

export default Footer