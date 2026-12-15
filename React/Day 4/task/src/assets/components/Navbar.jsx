import { NavLink } from "react-router-dom"

const Navbar = () => {
    const navLinkStyles = ({ isActive }) => {
    return isActive 
      ? "text-yellow-400 font-bold border-b-2 border-yellow-400 pb-1" 
      : "text-gray-300 hover:text-white transition-colors";
  };
  return (
    <>
    <div className="bg-black text-white flex items-center justify-between p-3">
        <div>
            MyAPP
        </div>
        <div className="flex space-x-5 p-3"><NavLink to="/" className={navLinkStyles}>Home</NavLink>
      <NavLink to="/about" className={navLinkStyles}>About</NavLink>
      <NavLink to="/student" className={navLinkStyles}>Students</NavLink>
      <NavLink to="/contact" className={navLinkStyles}>Contact</NavLink></div>
    </div>
      
    </>
  )
}

export default Navbar