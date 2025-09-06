import { useContext, useState } from "react";
import { CiLocationOn } from "react-icons/ci";
import { TfiMoney } from "react-icons/tfi";
import { Link } from "react-router-dom";
import { Setapi } from "../../../routes/Root";
const Feature = ({job,idx,value}) => {

const {id,logo,title,company,jobType,salary,location}=job;
const [ids,setid]=useState();
const {bgchange,setbg}= useContext(Setapi);
    console.log(setbg,bgchange)
    return (
    <div>
      {
value ?
<div onPointerEnter={()=>{setbg(false)}}  onClick={()=>{setid(id)}} className={` ${ids==id? 'border-b-1' :'border-b-0'} nth-[3]:bg-red-200 shadow-lg py-3 px-3 md:px-5 rounded-lg    border-b-red-400  border-t-red-400  border-1 flex flex-col  md:grid grid-cols-3   `}>

<div className="md:col-span-2">
    <div className="md:grid grid-cols-3">
    <div className="flex justify-center md:block mb-3 md:w-1/2">
                <img src={logo} alt="" className=" w-20 md:w-full rounded-full object-cover"  />
</div>
<div className="flex-1 md:col-span-2 pb-5 md:pb-1 ">
    <div className=" block   justify-between space-y-1">
           <div className=" flex md:block gap-x-3 justify-between space-y-3">
             <div className="text-lg font-bold  w-full">{title}</div>
<div className="md:w-full ">
                <div className={`font-bold text-md inline-block  w-fit  ${id%2==0 ? 'border-red-400 text-red-400 ':'border-[#065084] text-[#320A6B]' } border-l-1  border-b-1 px-1 py-1  rounded-lg text-center  `}>{company}</div>
</div>
           </div>
<div className=" w-fit py-1">
                
            <div  className=" border-b-1 border-l-1 border-blue-300 rounded-lg flex items-center px-6 py-1 border-t-1 text-lg font-bold "><span className="text-shadow-indigo-700">{jobType}</span></div>
</div>
         </div>
          <div className=" flex  justify-between text-lg capitalize font-bold">

            <div className=" flex items-center mr-1"> 
                <div><CiLocationOn className="text-2xl  font-bold "></CiLocationOn> </div>
<div>  {location}</div>
                </div>
            <div className="flex  items-center"> <TfiMoney className="text-xl font-extrabold "></TfiMoney>salary 
                <div className="mr-1 ml-1">{(salary.min).toString().split("").slice(0,2)}K</div> to <div className="ml-1">
                    {(salary.max).toString().split("").slice(0,2)}K</div></div>
          </div>
</div>
</div>
</div>
<div className="flex justify-center md:justify-end items-center">
              <div onClick={()=>{setbg(true)}} className="btn rounded-lg  px-5 py-5 bg-red-500 text-white  "><Link to={`/details/${id}`}>View details</Link></div>
</div>
        </div> 
        :
        <div onClick={()=>{setid(id)}} className={` ${ids==id? 'border-b-1' :'border-b-0'}  shadow-lg py-3 px-3 md:px-5 rounded-lg flex flex-col   border-b-red-400  border-t-red-400  bg-white  md:h-[320px] lg:h-[350px]  border-[#BBDCE5] border-1 border-t-1`}>
<div className="flex justify-center md:block mb-3">
                <img src={logo} alt="" className="w-20 rounded-full object-cover"  />
</div>
<div className="flex-1 pb-5 md:pb-1">
    <div className=" block md:flex  justify-between space-y-1">
           <div className=" flex md:block gap-x-3 justify-between md:w-2/4 space-y-3">
             <div className="text-lg font-bold ">{title}</div>
<div className="md:w-full ">
                <div className={`font-bold text-md inline-block  w-full  ${id%2==0 ? 'border-red-400 text-red-400 ':'border-[#065084] text-[#320A6B]' } border-b-1 px-1 py-1  rounded-lg text-center `}>{company}</div>
</div>
           </div>
<div className=" w-fit py-1">
                
            <div  className=" border-b-1 border-r-1 border-blue-300 rounded-lg flex items-center px-6 py-1 text-lg font-bold "><span className="text-shadow-indigo-700">{jobType}</span></div>
</div>
         </div>
          <div className=" flex  justify-between text-lg capitalize font-bold">

            <div className=" flex items-center mr-1"> 
                <div><CiLocationOn className="text-2xl  font-bold "></CiLocationOn> </div>
<div>  {location}</div>
                </div>
            <div className="flex  items-center"> <TfiMoney className="text-xl font-extrabold "></TfiMoney>salary 
                <div className="mr-1 ml-1">{(salary.min).toString().split("").slice(0,2)}K</div> to <div className="ml-1">
                    {(salary.max).toString().split("").slice(0,2)}K</div></div>
          </div>
</div>

<div className="flex justify-center md:justify-end">
           <Link to={`/details/${id}`}>   <div onClick={()=>{setbg(true)}} className="btn rounded-lg text-lg font-bold  px-5 py-5 border-[#124170] text-black bg-white  ">View details</div></Link>
</div>
        </div>


      }  
        
        
        
        
        
   
        
        

        
    </div>
    
    );
};

export default Feature;