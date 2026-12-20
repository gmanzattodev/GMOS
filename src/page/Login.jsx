import { useEffect, useRef, useState } from "react";
import Perfil from "../assets/images/Login/perfil.jpeg";
import "../assets/css/Login.css";
import { useArraste } from "../hooks/useArraste";
import { useParallax } from "../hooks/useParallax";
import { useRelogio } from "../hooks/useRelogio";
import { useMagnetic } from "../hooks/useMagnetic";
import gsap from "gsap";

export default function Login({ setInputLogin, inputLogin, MostrarLogin, verificando, codigo }) {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const arraste = useArraste();
  const parallax = useParallax();
  const relogio = useRelogio()
  const relogioRef = useRef(null)
  const magnetic = useMagnetic()
  const senha = "GiovaniDev"
  function olharSenha() {
    setMostrarSenha((anterior) => !anterior);
  }

  useEffect(() => {
    gsap.fromTo(relogioRef.current, {
      y: 100,
      opacity: 0
    }, {
      opacity: 1,
      duration: 3,
      ease: "bounce.out",
      y: 0
    })
  }, [])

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
        <h1 ref={relogioRef}>{relogio.hora}</h1>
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
            ref={magnetic.buttonRef}
            onPointerLeave={magnetic.resetMagnetic}
            onPointerMove={magnetic.moverMagnetic}
          >
            {verificando ? "Verificando..." : "Entrar"}
          </button>
        </div>
        {codigo && (
          <section className="verificarCodigo">

          </section>
        )}
      </section>
    </>
  );
}
