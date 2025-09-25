

import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import Table from 'react-bootstrap/Table';

function DisplayUser() {
  const [mydata, setMydata] = useState([]);

  const LoadData = async()=>{

    const api = "http://localhost:8000/user/display";
    const response = await axios.get(api);
    console.log(response.data)
    setMydata(response.data);
  }


  useEffect(()=>{
    LoadData();
  },[]);


const ans= mydata.map(key=>{
    return(
        <>
        <tr>
            <td>{key.firstname}</td>
            <td>{key.lastname}</td>
            <td>{key.email}</td>
            <td>check email</td>
        </tr>
        </>
    )
})


  return (
    <>
     <Table striped bordered hover>
      <thead>
        <tr>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Password</th>
        </tr>
      </thead>
      <tbody>
        {ans}
      </tbody>
      </Table>
    </>
  )
}

export default DisplayUser