import { useState } from 'react'
import { Link } from 'react-router'
import { Card, Button, Badge, Row, Col } from 'react-bootstrap'
import './index.css'

// Render a 5-star rating as filled/empty star characters.
function StarMarks({ rating }) {
  const fullStars = Math.round(rating)
  return (
    <span className="pop-stars" title={`${rating} out of 5`}>
      {'★'.repeat(fullStars)}
      {'☆'.repeat(5 - fullStars)}
    </span>
  )
}

// Catalogue at '/toys': toy cards with a category filter.
function Toys({ toys, cart, setCart }) {
  const [activeCategory, setActiveCategory] = useState('All')

  // Unique categories, with "All" first.
  const categories = ['All', ...new Set(toys.map((toy) => toy.category))]

  const visibleToys =
    activeCategory === 'All'
      ? toys
      : toys.filter((toy) => toy.category === activeCategory)

  function addToCart(toyId) {
    setCart([...cart, toyId])
  }

  return (
    <div>
      <h2 className="text-center" style={{ fontWeight: 900 }}>
        🧸 All Toys
      </h2>

      {/* Category filter */}
      <div className="pop-categories text-center my-3">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={
              category === activeCategory ? 'pop-btn' : 'pop-btn-outline'
            }
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Toy cards */}
      <Row>
        {visibleToys.map((toy) => {
          const alreadyInCart = cart.includes(toy.id)

          return (
            <Col sm={6} lg={4} key={toy.id} className="mb-4 d-flex">
              <Card className="pop-card w-100">
                <div
                  className="pop-toy-photo"
                  style={{ backgroundColor: toy.color }}
                >
                  <span role="img" aria-label={toy.name}>
                    {toy.emoji}
                  </span>
                </div>

                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start">
                    <Card.Title className="mb-1">{toy.name}</Card.Title>
                    <Badge
                      className="pop-badge"
                      style={{ '--badge-color': toy.color }}
                    >
                      {toy.category}
                    </Badge>
                  </div>
                  <div className="pop-brandline">by {toy.brand}</div>

                  <div className="my-1">
                    <StarMarks rating={toy.rating} />{' '}
                    <span className="pop-reviewcount">
                      ({toy.reviews.length} reviews)
                    </span>
                  </div>

                  <div className="pop-price">
                    ¥{toy.price.toLocaleString()}
                    {toy.discountPercentage > 0 && (
                      <span className="pop-discount">
                        {' '}
                        ({toy.discountPercentage}% off)
                      </span>
                    )}
                  </div>

                  <div className="mt-2">
                    <Badge
                      className="pop-badge"
                      style={{ '--badge-color': 'var(--pop-mint)' }}
                    >
                      Ages {toy.ageRange}
                    </Badge>
                  </div>

                  <div className="pop-fineprint mt-2">
                    {toy.shippingInfo} · {toy.returnPolicy}
                  </div>

                  <div className="mt-auto pt-3 d-grid gap-2">
                    <Button
                      as={Link}
                      to={`/toy/${toy.id}`}
                      className="pop-btn-outline"
                    >
                      View details
                    </Button>
                    <Button
                      onClick={() => addToCart(toy.id)}
                      disabled={alreadyInCart}
                      className="pop-btn"
                    >
                      {alreadyInCart ? '✓ In cart' : 'Add to cart'}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          )
        })}
      </Row>
    </div>
  )
}

export default Toys
