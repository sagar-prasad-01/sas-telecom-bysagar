

let S4P1 = ({imgsrc,productName,sno,price}) => {
  return (
    <div className="p-7 font-semibold w-70 rounded-2xl border border-gray-400 ">
        <img src={imgsrc} alt="not found" />
        <p>{productName}</p>
        <p className="py-3 text-gray-500">{sno}</p>
        <h3 className="pb-3 font-bold text-2xl">{price}</h3>
        <button className="text-white bg-red-500 rounded-2xl pl-20 pr-20 p-2 transition duration-300  hover:bg-red-400">Order</button>
    </div>
  )
}

export default S4P1