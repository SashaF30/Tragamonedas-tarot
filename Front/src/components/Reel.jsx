function Reel({ simbolo, girando }) {
  return (
    <div className={`reel ${girando ? "spinning" : ""}`}>
      <img src={simbolo} alt="simbolo" className="reel-img" />
      <div className="reel-motion"></div>
    </div>
  );
}

export default Reel;