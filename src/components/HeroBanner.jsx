import { Link } from 'react-router'
import { Carousel, Button } from 'react-bootstrap'
import './HeroBanner.css'

// Auto-advancing carousel of the featured toys, shown atop the home page.
function HeroBanner({ toys }) {
  const featuredToys = toys.filter((toy) => toy.featured)

  if (featuredToys.length === 0) {
    return null
  }

  return (
    <Carousel className="pop-hero mb-4" interval={3500} indicators={true}>
      {featuredToys.map((toy) => (
        <Carousel.Item key={toy.id}>
          <div
            className="pop-hero-slide"
            style={{ '--slide-color': toy.color }}
          >
            <div className="pop-hero-emoji" role="img" aria-label={toy.name}>
              {toy.emoji}
            </div>
            <div className="pop-hero-text">
              <span className="pop-hero-tag">⭐ Featured Toy</span>
              <h2 className="pop-hero-title">{toy.name}</h2>
              <p className="pop-hero-desc">{toy.description}</p>
              <div className="pop-hero-price">
                ¥{toy.price.toLocaleString()}
              </div>
              <Button as={Link} to={`/toy/${toy.id}`} className="pop-btn mt-2">
                See this toy →
              </Button>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  )
}

export default HeroBanner
