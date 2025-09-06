import React, { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Setapi } from '../../../routes/Root';

 
const Navbar = () => {

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

const {bgchange,setbg}=useContext(Setapi)
  const links = (
    <>
      <li className='text-lg font-medium text-[#154D71] rounded-lg hover:border-1  border-b-1 border-red-500 ml-1 mr-1'><Link data-discover="false" onClick={()=>setbg(false)} to={`/`}>Home</Link></li>
      <li className='text-lg font-medium text-[#154D71] rounded-lg hover:border-1 border-b-1 border-red-500 ml-1 mr-1'><Link onClick={()=>setbg(true)} to={'/Applied'}>Applied Jobs</Link></li>
    </>
  );
    


    return (

      <div className={`navbar ${bgchange?' fixed top-0 left-0 duration-100' :'bg-[#F3F2EC] sticky'}   duration-500  p-0 z-10`}>
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow  ">
        {links}
      </ul>
    </div>
   <Link to={`/`}> <div onClick={()=>setbg(false)} className=" font-extrabold  text-xl">SkillMatch</div></Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end z-20">
    <a  className="btn rounded-lg text-lg bg-blue-950 text-white">DarkMode</a>
  </div>
</div>

    );
};

export default Navbar;