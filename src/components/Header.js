import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaTicketAlt, FaFilm } from "react-icons/fa";
function Header() {
    return (
        <div>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="#home">    <FaFilm /> TuNM CINEMA</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#movies">Movies</Nav.Link>
                            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
                            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
                            <Navbar>My Tickets</Navbar>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}

export default Header
