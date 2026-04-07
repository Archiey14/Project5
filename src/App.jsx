import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Container, Row, Col, Form, Button,Table } from "react-bootstrap";

function App() {

  const [info,setInfo] = useState({
    name:"",
    password:"",
    city:"",
    role:""
  })

  // handleChange(){
  //   const { name,value } = e.target();

  //   setInfo((prev) => ({
  //     ...prev,
  //     [name]: value
  //   }));
    
  // }

  //  const handleSubmit = (e) => {
  //   e.preventDefault();

  //   setInfo(info.role);
  //   localStorage.setItem("role",info.role);
  //   if (info.role === "admin") {
  //   navigate("/profile");
  // } else {
  //   navigate("/about");
  // }
  // }
  
  return (
    <>
      <Container fluid>
        <Row style = {{ height: "100vh" }}>

          {/* //Left side(form) */}
          <Col md={6} className="p-5 bg-light">
      

      <h2 className="text-2xl mb-5 font-bold">Form</h2>
      <Form>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="Name" />
      </Form.Group>

      <Form.Label htmlFor="inputPassword5">Password</Form.Label>
      <Form.Control
        type="password"
        id="inputPassword5" className="mt-4 mb-4"
        aria-describedby="passwordHelpBlock"
        placeholder="Password"
      />

    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Select City</Form.Label>
          <Form.Select>
        <option>Jabalpur</option>
        <option value="1">Gwalior</option>
        <option value="2">Indore</option>
        <option value="3">Bhopal</option>
      </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Select Role</Form.Label>
        <Form.Check
  type="radio"
  label="Admin"
  name="group"
/>

<Form.Check
  type="radio"
  label="User"
  name="group"
/>
      </Form.Group>




       {/* <Form.Label htmlFor="inputPassword5">Password</Form.Label>
      <Form.Control
        type="password"
        id="inputPassword5"
        aria-describedby="passwordHelpBlock"
      /> */}

      </Form>

      </Col>

      {/* //Right side -Table */}

      <Col md={6} className="p-5">

      <h2 className="text-2xl mb-5 font-bold">Data Table</h2>

<Table striped bordered hover>
  <thead>
    <tr>
      <th>#</th>
      <th>Name</th>
      <th>Email</th>
      <th>Password</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>1</td>
      <td>Archie</td>
      <td>archie@gmail.com</td>
      <td>1234</td>
    </tr>

    <tr>
      <td>2</td>
      <td>John</td>
      <td>john@gmail.com</td>
      <td>5678</td>
    </tr>
  </tbody>
</Table>

      </Col>


    </Row>
    </Container>
    </>
  )
}

export default App
