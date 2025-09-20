import React from 'react'
import "../Components/Navbar.css"
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';

// import Nav from 'react-bootstrap/Nav';

const Hero = () => {
  return (
    <>
    <div id='header'>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/">Responsive WebDesign</Navbar.Brand>
        <Nav className="justify-content-end">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="">Card</Nav.Link>
            <Nav.Link href="#pricing">Form</Nav.Link>
          </Nav>
      </Container>
    </Navbar>
    </div>
    
    </>
  )
}

export default Hero