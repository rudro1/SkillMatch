const getdata=()=>{
let data=localStorage.getItem("applieditem")
if(data)
{
let newdata=JSON.parse(data);
return newdata;
}
else
{
return [];
}

}

const setdata=(id)=>{

    const data=getdata();
    
  !data.includes(id) && data.push(id);
    const makeitjson= JSON.stringify(data);
    localStorage.setItem("applieditem",makeitjson)

}
// const x="[1,2,3]";
// let y=JSON.parse(x);
// y.push(5)
// y=JSON.stringify(y)
// console.log( y);
export {setdata,getdata};