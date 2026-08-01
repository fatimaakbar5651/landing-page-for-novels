<section className="hero" id="home"></section>


import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Welcome to Novel World</h1>

        <p>
          Discover the best Urdu and English novels from your
          favorite authors. Start your reading journey today.
        </p>

        <button>Explore Novels</button>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Novel Collection" />
      </div>
    </section>
  );
}

export default Hero;