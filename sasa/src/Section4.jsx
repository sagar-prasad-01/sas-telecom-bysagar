import S4P1 from "./S4P1"
import SecTop from "./SecTop"
import myimage from "./assets/images/pro1.png";


const Section4 = () => {
  return (
    <div className=" p-5 max-w-7xl mx-auto mb-20">
        <SecTop h3="Goods" h4="See all"/>

        <div className="flex gap-4 flex-wrap item-center justify-center lg:justify-normal">
            <S4P1 imgsrc={myimage} productName="Wi-Fi router Tenda AC23 AC2100" sno="01" price="2500" />
            <S4P1 imgsrc={myimage} productName="Wi-Fi router Tenda AC8 AC1200" sno="02" price="1500" />
        </div>

    </div>
  )
}

export default Section4