import React, { useState } from 'react';

// {
//     "id": 1,
//     "title": "Frontend Developer",
//     "company": "TechNova Solutions",
//     "location": "Dhaka, Bangladesh",
//     "jobType": "Full-Time",
//     "category": "Software Development",
//     "salary": "45,000 - 70,000 BDT",
//     "posted": "2025-08-01",
//     "description": "Develop and maintain user-facing web applications using React.js.",
//     "requirements": [
//         "React.js",
//         "JavaScript",
//         "HTML/CSS"
//     ],
//     "email": "hr@technova.com",
//     "phone": "+8801712345678",
//     "experience": "2+ years",
//     "applyLink": "https://technova.com/careers/frontend-developer"
// }
const JObbycatagory = ({jobs,catagoryarray,idx}) => {
// console.log(job)

const {category,image}=jobs
const [color,setcolor]=useState(false);
// const [idtake,setid]=useState(-);
console.log(catagoryarray[0])
    return (
        <div onClick={()=>setcolor(!color)}  onPointerLeave={()=>setcolor(false)} className={` border-1 py-5 px-5      w-[100%] min-h-[100px] max-h-[190px] ${ idx%2!=0 && 'translate-y-5'  } last:hidden   space-y-1 rounded-md border-blue-300/50 shadow-md nth-[3]:bg-[#4D2D8C]  ${color ?('bg-[#4D2D8C] nth-[3]:bg-red-500' ): 'bg-white'   }`}>
          <div className='  flex  rounded-lg justify-center items-center w-fit py-1 px-2'>
<div>
                  <img src={image} alt=""  className='w-15  object-cover'/>
</div>
          </div>
            <div className={`text-md text-[#280A3E] font-bold ${ idx==2 && 'text-white'  }  ${color && 'text-white'} `}>{category}</div>
<p className={`text-md text-[#E43636] font-medium ${ idx==2 && 'text-white'  } ${color && 'text-white'}`}>{catagoryarray[idx] }  Jobs Available</p>
        </div>
    );
};

export default JObbycatagory;