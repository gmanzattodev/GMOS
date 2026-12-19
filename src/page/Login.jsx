import { useState } from "react";
import Perfil from "../assets/images/Login/perfil.jpeg";
import "../assets/css/Login.css";
import { useArraste } from "../hooks/useArraste";
import { useParallax } from "../hooks/useParallax";

export default function Login({ setInputLogin, inputLogin, MostrarLogin }) {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const arraste = useArraste();
  const parallax = useParallax();

  const senha = "GiovaniDev"
  function olharSenha() {
    setMostrarSenha((anterior) => !anterior);
  }

  return (
    <>
      <section className="login" onPointerMove={parallax.Parallax}>
        <div
          className="fundo"
          style={{
            transform: `translate(${parallax.movimento.x}px, ${parallax.movimento.y}px)`,
          }}
        ></div>
        <h2>GMOS</h2>
        <div
          className="card"
          ref={arraste.CardRef}
          onPointerDown={arraste.iniciarArraste}
          onPointerUp={arraste.soltarCard}
          onPointerMove={arraste.moverCard}
          onPointerCancel={arraste.soltarCard}
        >
          <img src={Perfil} alt="" />
          <h4>Giovani</h4>
          <p>Creative Front end</p>
          {inputLogin === "GiovaniDev" && <span>Senha incorreta</span>}
          <div className="input-box">
            <i className="ri-lock-line"></i>
            <input
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite a senha..."
              onChange={(e) => setInputLogin(e.target.value)}
              value={inputLogin}
            />
            <i
              className={mostrarSenha ? "ri-eye-line" : "ri-eye-close-line"}
              onClick={olharSenha}
            ></i>
          </div>
          <a href="#">Entrar como visitante</a>
          <button
            onClick={MostrarLogin}
            className={inputLogin ? "button ativo" : "button"}
          >
            {inputLogin ? "Entrar" : "Entrar"}
          </button>
        </div>
      </section>
    </>
  );
}
