import React, { createContext, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../assets/Components/Navbar/Navbar';
import Footer from '../assets/Components/Footer/Footer';

 export const Setapi=createContext(false);

const Root = () => {
    const [bgchange,setbg]=useState(false);

    return (
     <Setapi.Provider value={{bgchange,setbg}}>
            <div>
            <Navbar></Navbar>
       
            <Outlet></Outlet>
      
            <Footer></Footer>
        </div>
  
        </Setapi.Provider>

    );
};

export default Root;