export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <p className="eyebrow">The New Season Edit</p>
        <h1>
          Nazaakat — <br /> Elegance Worn <br /> Quietly
        </h1>
        <p>
          Hand-finished abayas, hijabs and quilted accessories, cut from soft
          textured fabric in a palette drawn from sun-warmed clay, olive groves
          and desert dusk.
        </p>
        <div className="hero-cta">
          <a href="#categories" className="btn">
            Discover the Collection
          </a>
          <a href="#story" className="btn">
            Our Story
          </a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>Scroll</span>
        <span className="line"></span>
      </div>
    </section>
  );
}
