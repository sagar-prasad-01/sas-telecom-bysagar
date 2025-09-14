import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
let SecTop = ({h3,h4}) => {
  return (
    <div className="flex justify-between items-center font-bold p-6 mb-4">
            <h3 className="sm:text-3xl text-xl lg:text-5xl">{h3}</h3>
            <h4 className="sm:text-xl text-blue-500">{h4}
                <span><KeyboardArrowRightIcon/></span>
            </h4>
        </div>
  )
}

export default SecTop