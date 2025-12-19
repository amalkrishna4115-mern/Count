import React, { useEffect, useState } from "react";
import './Count.css'
const Count =() =>{
    let [value,setvalue]=useState(0)
 let [value1,setvalue1]=useState("a")

 let infun=()=>{
   if(value<10){
    setvalue(value+1)
   //  setvalue(perv=>prev+1)
   
   }
 }
 let infun1=()=>{
   if(value>1){
    setvalue(value-1)
   }
 }

function temp(){
   console.log("get data from backend");
   
}

  let clearValue = () => {
    setvalue(0);
  };
// function temp1(){
//    setvalue1("b")
// }
useEffect(()=>{
   console.log("get data from backend_______useeffect");
   
},[value1])
return(
    <div className="body">
     <div className="counter-box">
    <div className="val1">{value}</div>
    <button onClick={infun1}>dec</button>
    <button className="bt1" onClick={infun}>inc</button>
        {/* <button onClick={temp1}>change</button> */}
        
        <button className="btn-clear" onClick={clearValue}>clear</button>
        <br />
        <span>{value>5?"greater than 5":"less than 5"}</span>

    <div></div>
    </div>
    </div>
)

}
 export default Count