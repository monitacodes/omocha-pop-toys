import { Navbar, Nav, Container, Badge } from 'react-bootstrap'
import { NavLink } from 'react-router'

// Top navigation bar with the live cart count.
function AppNavbar({ cart }) {
  return (
    <Navbar expand="md" className="pop-navbar" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="pop-brand">
          <span className="pop-brand-emoji">🧸</span> おもちゃポップ
          <span className="pop-brand-sub">Omocha Pop</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="pop-nav" />
        <Navbar.Collapse id="pop-nav" className="justify-content-end">
          <Nav className="pop-nav-links align-items-md-center">
            <Nav.Link as={NavLink} to="/toys">
              All Toys
            </Nav.Link>

            {/* Placeholder links — routes not implemented. */}
            <Nav.Link as={NavLink} to="/gachapon">
              Gachapon
            </Nav.Link>
            <Nav.Link as={NavLink} to="/account">
              My Account
            </Nav.Link>

            <Nav.Link as={NavLink} to="/cart" className="pop-cart-link">
              🛒 Cart{' '}
              <Badge className="pop-badge" style={{ '--badge-color': '#ffd23f' }}>
                {cart.length}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
