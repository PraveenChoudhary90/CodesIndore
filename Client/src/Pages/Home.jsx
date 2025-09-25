import axios from 'axios';
import React, { useEffect } from 'react'

function Home() {

 
 const userjwt=async()=>{

    const token=localStorage.getItem("token");
     if (token)
     {
         let api=`http://localhost:8000/user/userjwt`;

         const response =await axios.get(api, {
          headers: { Authorization: `Bearer ${token}` },
        })

        console.log(response.data);
        alert(response.data.msg);
  
     }
   }

   useEffect(()=>{
    userjwt();
   })

  return (
    <>
    <h1>Welcome to home page</h1>
    </>
  )
}

export default Home