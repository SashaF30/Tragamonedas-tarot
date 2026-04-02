import { useState } from "react";
import Reel from "./components/Reel";
import BotonGirar from "./components/BotonGirar";
import Resultado from "./components/Resultado";

import emperatriz from "./assets/emperatriz.png";
import enamorados from "./assets/enamorados.png";
import estrella from "./assets/estrella.png";

function App() {
  const simbolos = [emperatriz, enamorados, estrella];

  const [r1, setR1] = useState(emperatriz);
  const [r2, setR2] = useState(enamorados);
  const [r3, setR3] = useState(estrella);

  const [resultado, setResultado] = useState("");
  const [girando, setGirando] = useState(false);
  const [mostrarCartel, setMostrarCartel] = useState(false);

  function girar() {
    if (girando) return;

    setGirando(true);
    setResultado("");
    setMostrarCartel(false);

    const nuevo1 = simbolos[Math.floor(Math.random() * simbolos.length)];
    const nuevo2 = simbolos[Math.floor(Math.random() * simbolos.length)];
    const nuevo3 = simbolos[Math.floor(Math.random() * simbolos.length)];

    setTimeout(() => {
      setR1(nuevo1);
    }, 700);

    setTimeout(() => {
      setR2(nuevo2);
    }, 1000);

    setTimeout(() => {
      setR3(nuevo3);

      if (nuevo1 === nuevo2 && nuevo2 === nuevo3) {
        setResultado("¡GANASTE!");
        setMostrarCartel(true);

        setTimeout(() => {
          setMostrarCartel(false);
        }, 2000);
      } else {
        setResultado("Seguí intentando");
      }

      setGirando(false);
    }, 1300);
  }

  return (
    <div className="app">
      {mostrarCartel && (
        <div className="cartel-ganador">
          <div className="cartel-contenido">
            <h2> ¡GANASTE! </h2>
            <p>Te salió el trío perfecto</p>
          </div>
        </div>
      )}

      <div className="slot-wrapper">
        <div className={`palanca ${girando ? "palanca-activa" : ""}`}>
          <div className="palanca-barra"></div>
          <div className="palanca-bola"></div>
        </div>

        <div className="maquina">
          <div className="techo"></div>

          <div className="slot-header">
               <h1 className="titulo">Maquinita Tarot</h1>
          </div>
          <div className="pantalla">
            <Reel simbolo={r1} girando={girando} />
            <Reel simbolo={r2} girando={girando} />
            <Reel simbolo={r3} girando={girando} />
          </div>

          <div className="lucecitas">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <BotonGirar onGirar={girar} />

          <Resultado resultado={resultado} />

        </div>

        <div className="base"></div>
      </div>
    </div>
  );
}

export default App;