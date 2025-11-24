import React from 'react'
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

const AppNavbar = () => {
    return (
        <>
            <Navbar expand="lg" bg="light" variant="light" className="shadow-sm py-3">
                <Container>
                    <Navbar.Brand href="/" className="fw-bold fs-4 text-success">
                        Vardhaman<span className="text-dark">Travels</span>
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="basic-navbar-nav" />

                    <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                        <Nav className="me-3">
                            <LinkContainer to="/">
                                <Nav.Link className="fw-medium mx-2">Home</Nav.Link>
                            </LinkContainer>
                            <LinkContainer to="/about">
                                <Nav.Link className="fw-medium mx-2">About</Nav.Link>
                            </LinkContainer>
                            <LinkContainer to="/ahmednagar-to-pune-taxi">
                                <Nav.Link className="fw-medium mx-2">Ahmednagar To Aurangabad</Nav.Link>
                            </LinkContainer>
                            <LinkContainer to="/services">
                                <Nav.Link className="fw-medium mx-2">Services</Nav.Link>
                            </LinkContainer>
                            <LinkContainer to="/contact">
                                <Nav.Link className="fw-medium mx-2">Contact</Nav.Link>
                            </LinkContainer>
                        </Nav>

                        <Button href='tel:+917277290290' variant="success" className="px-4 rounded-pill">
                            Book Now
                        </Button>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}

export default AppNavbar