const Section2 = () => {
  return (
    <div className="bg-[#f4f7f9] pt-10 pb-10 p-4">
      <div className=" max-w-7xl mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-4 p-1">
        <div className="bg-white p-10 rounded-2xl text-center place-items-center  w-full">
          <div className="w-24 h-24 flex items-center justify-center  border border-gray-500 rounded-full">
            <i class="fa-solid  fa-money-bills text-red-600 text-5xl "></i>
          </div>
          <h3 className="text-2xl font-semibold mt-4">Top up balance</h3>
        </div>
        <div className="bg-white p-10 rounded-2xl text-center w-full place-items-center">
          <div className="w-24 h-24 flex items-center justify-center   border border-gray-500 rounded-full">
            <i class="fa-solid fa-check-to-slot text-red-600 text-5xl "></i>
          </div>
          <h3 className="text-2xl font-semibold mt-4 ">Select a tariff</h3>
        </div>
        <div className="bg-white p-10  rounded-2xl text-center w-full place-items-center">
          <div className="w-24 h-24 flex items-center justify-center   border border-gray-500 rounded-full">
            <i class="fa-regular fa-circle-question text-red-600 text-5xl "></i>
          </div>
          <h3 className="text-2xl font-semibold mt-4 ">Helpdesk</h3>
        </div>

        <div className="bg-white p-10  place-items-center text-center lg:col-span-2 rounded-2xl">
          <div className="w-24 h-24 flex items-center justify-center   border border-gray-500 rounded-full">
            <i class="fa-solid fa-user-secret text-red-600 text-5xl "></i>
          </div>
          <h3 className="text-2xl font-semibold my-4 ">Personal account</h3>
          <p className=" text-xl mb-4 p-4">
            Convenient way to manage your balance and tariffs, as well as access
            to payment history and support. Control services easily and
            effectively!
          </p>
          <button className="w-40 p-2  text-white rounded-3xl bg-red-500 cursor-pointer hover:bg-red-400">
            Login
          </button>
        </div>

        <div className="bg-white p-10 text-center place-items-center rounded-2xl w-full">
          <div className="w-24 h-24 flex items-center justify-center   border border-gray-500 rounded-full">
            <i class="fa-brands fa-servicestack text-red-600 text-5xl "></i>
          </div>
          <h3 className="text-2xl font-bold my-4">Products and services</h3>
          <p>
            Buy modems from our range, and we will provide setup and connection.
            Specialist services are available for any setup and other types of
            assistance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Section2;
