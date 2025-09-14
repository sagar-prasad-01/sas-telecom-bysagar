

let S5P1 = ({s5img,s5imgname,s5date }) => {
  return (
    <div className=" p-4 w-full  h-105 lg:w-full bg-white rounded-2xl grid place-items-center md:text-xl  shadow-lg transform transition duration-500 
                hover:rotate-x-6 hover:rotate-y-6 hover:scale-105 ">
        <img className="sm:w-50 w-40" src={s5img} alt="not found" />
        <p className="my-3 font-bold">{s5imgname}</p>
        <p className="text-gray-500">{s5date}</p>
    </div>
  )
}

export default S5P1