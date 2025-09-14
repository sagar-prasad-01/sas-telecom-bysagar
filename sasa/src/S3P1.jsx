

let S3P1 = ({icon,text}) => {
  return (
    <div className="border border-gray-300 rounded-lg p-6 transition duration-300 ease-in hover:shadow-2xl hover:rotate-1">
        <div className="h-10 w-10 rounded-full flex items-center justify-center border border-gray-300 text-red-500 mb-5 font-semibold">
            {icon}

        </div>
        <p className="font-semibold text-xl">
            {text}

        </p>
    </div>
  )
}

export default S3P1