
const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-10">
        <div><img src="/images/icons8-nike.svg" alt="" /></div>
        <ul className="flex gap-10 font-bold font-popppins">
            <li><a href="#">MENU</a></li>
            <li><a href="#">LOCATION</a></li>
            <li><a href="#">ABOUT</a></li>
            <li><a href="#">CONTACT</a></li>
        </ul>
        <button className="px-4 py-1 bg-red-700  text-white">Login</button>
   </div>
  )
}

export default Navbar
