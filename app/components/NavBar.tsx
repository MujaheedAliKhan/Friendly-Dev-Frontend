import { useState } from "react";
import { NavLink } from "react-router";
import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa";
const NavBar = () => {
    const base = 'transition hover:text-blue-400';
    const active = 'text-blue-400 font-semibold'
    const [menuOpen, setmenuOpen] = useState(false);
    return ( 
        <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <NavLink 
                to={'/'}
                className='flex items-center gap-2 text-2xl font-bold text-blue-300'>
                    <FaLaptopCode className="text-blue-300"/>
                    <span>Portfolio</span>
                </NavLink>

                {/* Desktop View */}
                <div className="hidden md:flex items-center gap-6">
                    <div className="space-x-4 text-md text-gary-300">
                        {/* Here [IsAcitve behave if it true do this if false do that] */}
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/'}>Home</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/projects'}>Projects</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/blog'}>Blog</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/about'}>About</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/contact'}>Contact</NavLink>
                    </div>
                </div>

                <div className="md:hidden flex items-center gap-6">
                    <button 
                    className="text-blue-400 text-xl cursor-pointer" 
                    title="Menu"
                    onClick={() => setmenuOpen(!menuOpen)}>
                        {menuOpen ? <FaTimes/> : <FaBars/>}
                    </button>
                </div>
            </div>

            {/* Mobile View */}
            {menuOpen && (<div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-6 space-y-2 space-x-2 text-center">
                <div className="space-x-4 text-md text-gary-300">
                        {/* Here [IsAcitve behave if it true do this if false do that] */}
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/'} onClick={() => setmenuOpen(false)}>Home</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/projects'} onClick={() => setmenuOpen(false)}>Projects</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/blog'} onClick={() => setmenuOpen(false)}>Blog</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/about'} onClick={() => setmenuOpen(false)}>About</NavLink>
                        <NavLink className={({isActive}) => isActive ? active : base } to={'/contact'} onClick={() => setmenuOpen(false)}>Contact</NavLink>
                </div>
            </div> )}
        </nav>
     );
}
 
export default NavBar;