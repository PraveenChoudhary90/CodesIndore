
import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from "axios";
import Modal from 'react-bootstrap/Modal';

function Login() {
 const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

     const [input, setInput] = useState("");
    
    
        const handelInput = (e)=>{
            const name = e.target.name;
            const value  =e.target.value;
            setInput(values=>({...values, [name]:value}));
            console.log(input);
        }
    
    
        const handelSubmit = async(e)=>{
            e.preventDefault();
    
            const api = "http://localhost:8000/user/login";
      try {
        const response = await axios.post(api, input);
        console.log(response.data);
        window.alert(response.data.msg);
        localStorage.setItem("token", response.data.token);
      } catch (error) {
        console.log(error.response.data.msg);
      }
        }


        const HandelReset =()=>{
    setShow(true);
    }


          const [input1, setInput1] = useState("");
    
    
        const handelInput1 = (e)=>{
            const name = e.target.name;
            const value  =e.target.value;
            setInput1(values=>({...values, [name]:value}));
            console.log(input);
        }
    
    
        const handelSubmitreset = async(e)=>{
            e.preventDefault();
    
            const api = "http://localhost:8000/user/reset";
      try {
        const response = await axios.post(api, input1);
        console.log(response.data);
        window.alert(response.data.msg);
        setShow(false)
      } catch (error) {
        console.log(error);
      }
        }
    
    
  return (
    <>
     <div id="from">
        <h4>User login</h4>
          <Form>
    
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
          <br></br>
          <br></br>
          <p>If you forget the Password Reset it</p>
          <Button variant="success" onClick={HandelReset} >
            Reset Password
          </Button>
        </Form>
        </div>






      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Reset Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <Form>
           <Form.Group className="mb-3" controlId="formBasicEmaill">
            <Form.Label>New Password</Form.Label>
            <Form.Control type="password" name='npass' value={input1.npass} onChange={handelInput1} />
          </Form.Group>
    
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control type="password"  name='cpass' value={input1.cpass} onChange={handelInput1} />
          </Form.Group>
          <Button variant="primary" type="submit" onClick={handelSubmitreset}>
            Submit
          </Button>
          </Form>
          
          </Modal.Body>
      </Modal>

    </>
  )
}

export default Login