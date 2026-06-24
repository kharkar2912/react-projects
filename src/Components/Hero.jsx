import Heroleft from "./Heroleft"
import Heroright from "./Heroright"

const Hero = () => {
  return (
    <div className="flex mt-10 p-5 ">
      <Heroleft />
      <Heroright />
    </div>
  )
}

export default Hero
