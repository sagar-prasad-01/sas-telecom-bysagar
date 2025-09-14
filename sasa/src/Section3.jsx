import S3P1 from "./S3P1"
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import WifiTetheringIcon from '@mui/icons-material/WifiTethering';
import ReplayIcon from '@mui/icons-material/Replay';
import LockClockIcon from '@mui/icons-material/LockClock';
import PowerIcon from '@mui/icons-material/Power';
import SecTop from "./SecTop";
let Section3 = () => {
  return (
    <div className="border-b-20 border-[#f4f7f9]">
      <div className="max-w-7xl mx-auto p-4 my-10">
        <SecTop h3="Services" h4="See all"/>


        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            <S3P1 icon={<WifiTetheringIcon/>} text="Replacement of optical WI-FI router 5 GHz"/>
            <S3P1 icon={<WorkspacePremiumIcon/>} text="False call"/>
            <S3P1 icon={<ReplayIcon/>} text="Activation of subscriber's personal account"/>
            <S3P1 icon={<LockClockIcon/>} text="change password"/>
            <S3P1 icon={< PowerIcon/>} text="Replacing the Ethernet cable"/>
         
        </div>

    </div></div>
  )
}

export default Section3


