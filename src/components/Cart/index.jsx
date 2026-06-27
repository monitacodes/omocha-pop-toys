import { Link } from 'react-router'
import { Card, Button, Badge, Row, Col } from 'react-bootstrap'
import './index.css'

// Cart page at '/cart': item list, running total, and remove.
function Cart({ toys, cart, setCart }) {
  // The cart ids resolved to full toy records.
  const cartToys = toys.filter((toy) => cart.includes(toy.id))

  function calculateTotalPrice() {
    let total = 0
    cartToys.forEach((toy) => {
      total += toy.price
    })
    return total
  }

  function removeFromCart(toyId) {
    setCart(cart.filter((id) => id != toyId))
  }

  // Empty state.
  if (cartToys.length === 0) {
    return (
      <div className="text-center my-5">
        <div style={{ fontSize: '5rem' }}>🛒</div>
        <h2 style={{ fontWeight: 900 }}>Your cart is empty!</h2>
        <p style={{ fontWeight: 600 }}>There is nothing here yet — let's go find some toys.</p>
        <Button as={Link} to="/toys" className="pop-btn" size="lg">
          Shop all toys →
        </Button>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-center" style={{ fontWeight: 900 }}>
        🛒 Your Cart ({cartToys.length} {cartToys.length === 1 ? 'toy' : 'toys'})
      </h2>

      <Row className="mt-3">
        {/* Cart items */}
        <Col lg={8}>
          {cartToys.map((toy) => (
            <Card className="pop-card mb-3" key={toy.id}>
              <Card.Body>
                <Row className="align-items-center">
                  <Col xs={3} md={2}>
                    <div
                      className="pop-cart-photo"
                      style={{ backgroundColor: toy.color }}
                    >
                      <span role="img" aria-label={toy.name}>
                        {toy.emoji}
                      </span>
                    </div>
                  </Col>
                  <Col xs={9} md={6}>
                    <Card.Title className="mb-1">{toy.name}</Card.Title>
                    <div className="pop-brandline">by {toy.brand}</div>
                    <Badge className="pop-badge mt-1" style={{ '--badge-color': toy.color }}>
                      {toy.category}
                    </Badge>
                  </Col>
                  <Col xs={6} md={2} className="pop-price mt-2 mt-md-0">
                    ¥{toy.price.toLocaleString()}
                  </Col>
                  <Col xs={6} md={2} className="text-end mt-2 mt-md-0">
                    <Button
                      onClick={() => removeFromCart(toy.id)}
                      className="pop-btn-outline"
                      size="sm"
                    >
                      Remove
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>

        {/* Summary */}
        <Col lg={4}>
          <Card className="pop-card pop-summary">
            <Card.Body>
              <h4 style={{ fontWeight: 900 }}>Summary</h4>
              <div className="d-flex justify-content-between mt-2" style={{ fontWeight: 700 }}>
                <span>Toys</span>
                <span>{cartToys.length}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between pop-total">
                <span>Total</span>
                <span>¥{calculateTotalPrice().toLocaleString()}</span>
              </div>
              {/* Checkout not implemented */}
              <div className="d-grid mt-3">
                <Button className="pop-btn" size="lg">
                  Proceed to checkout 🎁
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Cart
