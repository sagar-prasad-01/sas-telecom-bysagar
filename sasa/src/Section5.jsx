import S5P1 from "./S5P1"
import SecTop from "./SecTop"
import image1 from "./assets/images/s5img1.png";
import image2 from "./assets/images/s5img2.jpeg";
import image3 from "./assets/images/s5img3.jpeg";
import image4 from "./assets/images/s5img4.jpeg";
import image5 from "./assets/images/s5img5.png";
import image6 from "./assets/images/s5img6.png";
import image7 from "./assets/images/s5img7.png";
import image8 from "./assets/images/s5img8.png";
import image9 from "./assets/images/s5img9.png";
import image10 from "./assets/images/s5img10.png";
import image11 from "./assets/images/s5img11.jpeg";
import image12 from "./assets/images/s5img12.png";
import image13 from "./assets/images/s5img13.png";

const Section5 = () => {
  return (
   <div className="bg-[#f4f7f9] pt-10">
     <div className=" max-w-7xl mx-auto p-4">
        <SecTop h3="News" h4="See all" />
        <div className="grid gap-10  place-items-center  sm:grid-cols-2 lg:grid-cols-3 p-4 my-10">
            <S5P1 s5img={image1} s5imgname="Our WhatsApp channel (Notifications about technical work and possible interruptions in the SAS TELECOM network)" s5date="11 . 6 . 2025"/>
            <S5P1 s5img={image2} s5imgname="Vacancy of SMM specialist (Uralsk)" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image3} s5imgname="Vacancy for an optical cable installer in Uralsk!" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image4} s5imgname="Special offer for connection in Shymkent!" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image5} s5imgname="Working hours during holidays" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image6} s5imgname="Vacancy of SMM specialist (Uralsk)" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image7} s5imgname="Notification!" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image8} s5imgname="New tariff plans with STATIC IP address!" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image9} s5imgname="Basic promotion: 2nd tag Internet!" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image10} s5imgname="Change of tariff plans for subscribers of the southern part of Shymkent from December 15, 2024" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image11} s5imgname="Digitalization and Information Technology Day of Kazakhstan!" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image12} s5imgname="Vacancy Cable network installer in the city of Uralsk" s5date="28 . 6 . 2025"/>
            <S5P1 s5img={image13} s5imgname="Vacancy of SMM specialist (Uralsk)" s5date="28 . 6 . 2025"/>
        </div>

    </div>
   </div>
  )
}

export default Section5