import { useEffect, useRef, useState } from "react";
import Perfil from "../assets/images/Login/perfil.jpeg";
import "../assets/css/Login.css";
import { useArraste } from "../hooks/useArraste";
import { useParallax } from "../hooks/useParallax";
import { useRelogio } from "../hooks/useRelogio";
import { useMagnetic } from "../hooks/useMagnetic";
import gsap from "gsap";
import Celular from "../assets/React-components/Celular";

export default function Login({
  setInputLogin,
  inputLogin,
  MostrarLogin,
  verificando,
  codigo,
  setLogado,
}) {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const arraste = useArraste();
  const parallax = useParallax();
  const relogio = useRelogio();
  const relogioRef = useRef(null);
  const magnetic = useMagnetic();
  const senha = "GiovaniDev";
  const [mostrarCelular, setMostrarCelular] = useState(false);

  const [digitos, setDigitos] = useState(Array(6).fill(""));
  const inputsRef = useRef([]);

  const codigoCorreto = "364932";
  const [erroCodigo, setErroCodigo] = useState(false);

  function verificarCodigo() {
    const codigoDigitado = digitos.join("");

    if (codigoDigitado === codigoCorreto) {
      setErroCodigo(false);
      console.log("Acesso permitido!");
      setLogado(true);
    } else {
      setErroCodigo(true);
      setDigitos(Array(6).fill(""));
      inputsRef.current[0]?.focus();
    }
  }
  function olharSenha() {
    setMostrarSenha((anterior) => !anterior);
  }

  useEffect(() => {
    gsap.fromTo(
      relogioRef.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 3,
        ease: "bounce.out",
        y: 0,
      },
    );
  }, []);
  useEffect(() => {
    if (codigo) {
      setMostrarCelular(true);
    } else {
      setMostrarCelular(false);
    }
  }, [codigo]);

  function alterarCodigo(valor, index) {
    if (!/^\d?$/.test(valor)) return;

    const novosDigitos = [...digitos];
    novosDigitos[index] = valor;

    setDigitos(novosDigitos);

    if (valor && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  }
  function preencherCodigo(valor) {
    setDigitos(valor.split(""));
  }

  function apagarCodigo(e, index) {
    if (e.key === "Backspace" && !digitos[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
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
          {!codigo ? (
            <>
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
            </>
          ) : (
            <>
              <div className="verificacao">
                <h3>Verificar código</h3>

                <p>Digite o código de 6 dígitos</p>

                <div className="codigo-inputs">
                  {digitos.map((digito, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        inputsRef.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digito}
                      aria-label={`Dígito ${index + 1}`}
                      onChange={(e) => alterarCodigo(e.target.value, index)}
                      onKeyDown={(e) => apagarCodigo(e, index)}
                      onFocus={(e) => e.target.select()}
                    />
                  ))}
                </div>

                <button
                  className="btn-verificar"
                  disabled={digitos.includes("")}
                  onClick={verificarCodigo}
                >
                  Verificar
                </button>
              </div>
            </>
          )}
        </div>
      </section>
      {mostrarCelular && (
        <Celular
          codigo={codigoCorreto}
          preencherCodigo={preencherCodigo}
          fechar={() => setMostrarCelular(false)}
        />
      )}
    </>
  );
}
