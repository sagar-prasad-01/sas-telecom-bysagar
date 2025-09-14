import heroimg from "./assets/images/HeroImg.jpeg";
const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto lg:my-8 lg:p-4 lg:p-2">
        <img src={heroimg} alt="img not found" className="  lg:rounded-2xl"/>
    </div>
  )
}

export default Hero