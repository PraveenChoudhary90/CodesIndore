import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from "axios";
function Signup() {
  

    const [input, setInput] = useState("");


    const handelInput = (e)=>{
        const name = e.target.name;
        const value  =e.target.value;
        setInput(values=>({...values, [name]:value}));
        console.log(input);
    }


    const handelSubmit = async(e)=>{
        e.preventDefault();

        const api = "http://localhost:8000/user/signup";
  try {
    const response = await axios.post(api, input);
    console.log(response.data);
    window.alert(response.data.msg);
  } catch (error) {
    console.log(error);
  }
    }


  return (
    <>
    <div id="from">
    <h4>SingUp Page</h4>
      <Form>

         <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Enter First Name </Form.Label>
        <Form.Control type="text" placeholder="Enter first name" name='firstname' value={input.firstname} onChange={handelInput} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmaila">
        <Form.Label>Enter Last Name</Form.Label>
        <Form.Control type="text" placeholder="Enter last name" name='lastname' value={input.lastname} onChange={handelInput} />
      </Form.Group>

       <Form.Group className="mb-3" controlId="formBasicEmaill">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email"name='email' value={input.email} onChange={handelInput} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" name='password' value={input.password} onChange={handelInput} />
      </Form.Group>
      <Button variant="primary" type="submit" onClick={handelSubmit}>
        Submit
      </Button>
    </Form>
    </div>
    </>
  )
}

export default Signup