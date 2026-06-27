import { useParams, Link } from 'react-router'
import { Card, Button, Badge, Row, Col } from 'react-bootstrap'
import './index.css'

// Details page at '/toy/:id': one toy in full, plus its reviews.
function ToyDetails({ toys, cart, setCart }) {
  // URL id is a string; loose equality matches the numeric toy id.
  const { id } = useParams()
  const toy = toys.find((candidate) => candidate.id == id)

  // Unknown or not-yet-loaded id.
  if (!toy) {
    return (
      <div className="text-center my-5">
        <div style={{ fontSize: '4rem' }}>🔍</div>
        <h2 style={{ fontWeight: 900 }}>Toy not found</h2>
        <p>It may be sold out, or the page opened before the toys loaded.</p>
        <Button as={Link} to="/toys" className="pop-btn-outline">
          Back to all toys
        </Button>
      </div>
    )
  }

  const alreadyInCart = cart.includes(toy.id)

  function addToCart() {
    setCart([...cart, toy.id])
  }

  return (
    <div className="pop-detail">
      <Row className="align-items-center">
        <Col md={5} className="mb-3">
          <div
            className="pop-detail-photo"
            style={{ backgroundColor: toy.color }}
          >
            <span role="img" aria-label={toy.name}>
              {toy.emoji}
            </span>
          </div>
        </Col>

        <Col md={7}>
          <Badge className="pop-badge" style={{ '--badge-color': toy.color }}>
            {toy.category}
          </Badge>
          <h2 className="mt-2" style={{ fontWeight: 900 }}>
            {toy.name}
          </h2>
          <div className="pop-brandline">by {toy.brand}</div>

          <div className="my-2 pop-detail-stars">
            <span className="pop-stars">
              {'★'.repeat(Math.round(toy.rating))}
              {'☆'.repeat(5 - Math.round(toy.rating))}
            </span>{' '}
            <span className="pop-reviewcount">
              {toy.rating} / 5 · {toy.reviews.length} reviews
            </span>
          </div>

          <div className="pop-price pop-detail-price">
            ¥{toy.price.toLocaleString()}
            {toy.discountPercentage > 0 && (
              <span className="pop-discount"> ({toy.discountPercentage}% off)</span>
            )}
          </div>

          <p className="mt-2" style={{ fontWeight: 600 }}>
            {toy.description}
          </p>

          <div className="mb-3">
            <Badge className="pop-badge me-2" style={{ '--badge-color': 'var(--pop-mint)' }}>
              Ages {toy.ageRange}
            </Badge>
            <Badge className="pop-badge me-2" style={{ '--badge-color': 'var(--pop-cyan)' }}>
              {toy.shippingInfo}
            </Badge>
            <Badge className="pop-badge" style={{ '--badge-color': 'var(--pop-yellow)' }}>
              {toy.returnPolicy}
            </Badge>
          </div>

          <Button
            onClick={addToCart}
            disabled={alreadyInCart}
            className="pop-btn"
            size="lg"
          >
            {alreadyInCart ? '✓ In cart' : 'Add to cart'}
          </Button>
        </Col>
      </Row>

      {/* Customer reviews */}
      <div className="mt-5">
        <h3 style={{ fontWeight: 900 }}>What kids &amp; parents say 💬</h3>
        <Row>
          {toy.reviews.map((review, index) => (
            <Col md={6} key={index} className="mb-3">
              <Card className="pop-card h-100">
                <Card.Body>
                  <Badge className="pop-badge mb-2" style={{ '--badge-color': 'var(--pop-orange)' }}>
                    {review.rating} ★
                  </Badge>
                  <Card.Text style={{ fontWeight: 600 }}>
                    "{review.comment}"
                  </Card.Text>
                  <div className="pop-brandline">— {review.reviewerName}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <div className="mt-3">
        <Button as={Link} to="/toys" className="pop-btn-outline">
          ← Back to all toys
        </Button>
      </div>
    </div>
  )
}

export default ToyDetails
