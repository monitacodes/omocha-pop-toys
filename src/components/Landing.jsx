import { Link } from 'react-router'
import { Button, Row, Col } from 'react-bootstrap'
import HeroBanner from './HeroBanner'

// Home page at '/': hero banner, welcome, and category shortcuts.
function Landing({ toys }) {
  const categoryHighlights = ['Plush', 'Gachapon', 'Robots', 'Dolls', 'Games']

  return (
    <div>
      <HeroBanner toys={toys} />

      <div className="text-center my-4">
        <h1 style={{ fontWeight: 900 }}>
          ようこそ！ Welcome to Omocha Pop 🎉
        </h1>
        <p className="lead" style={{ fontWeight: 600, maxWidth: '40rem', margin: '0 auto' }}>
          The brightest little toy shop in town — plushies, gachapon, robots and
          more, straight from Japan. Pick your favourites and fill your cart!
        </p>
        <Button as={Link} to="/toys" className="pop-btn mt-2" size="lg">
          Shop all toys →
        </Button>
      </div>

      <Row className="justify-content-center text-center g-3">
        {categoryHighlights.map((category) => (
          <Col xs={6} sm={4} md={2} key={category}>
            <Button
              as={Link}
              to="/toys"
              className="pop-btn-outline w-100"
            >
              {category}
            </Button>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Landing
