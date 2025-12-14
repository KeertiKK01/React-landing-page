function Hero() {
  const handleClick = () => {
    alert("Thanks for getting started!");
  };

  return (
    <section className="hero" id="home">
      <h1>Build Your Future With Us</h1>
      <p>Modern & interactive React landing page</p>
      <button onClick={handleClick}>Get Started</button>
    </section>
  );
}
export default Hero;
