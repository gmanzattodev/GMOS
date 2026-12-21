import { useEffect, useRef, useState } from "react";
import { useRelogio } from "../../hooks/useRelogio.js";
import gsap from "gsap";
import "../css/Celular.css";

export default function Celular({ codigo, preencherCodigo, fechar }) {
  const celularRef = useRef(null);
  const mensagemRef = useRef(null);
  const relogio = useRelogio();

  const [recebido, setRecebido] = useState(false);

  useEffect(() => {
    const animacao = gsap.fromTo(
      celularRef.current,
      {
        x: 400,
        opacity: 0,
        rotate: 15,
      },
      {
        x: 0,
        opacity: 1,
        rotate: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.7)",
      },
    );

    const tempo = setTimeout(() => {
      setRecebido(true);
    }, 2000);

    return () => {
      clearTimeout(tempo);
      animacao.kill();
    };
  }, []);

  useEffect(() => {
    if (!recebido) return;

    const animacao = gsap.fromTo(
      mensagemRef.current,
      {
        opacity: 0,
        y: 30,
        scale: 0.7,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)",
      },
    );

    return () => animacao.kill();
  }, [recebido]);

  function fecharCelular() {
    gsap.to(celularRef.current, {
      x: 400,
      opacity: 0,
      rotate: 15,
      duration: 0.5,
      ease: "power3.in",
      onComplete: fechar,
    });
  }

  return (
    <div className="celular" ref={celularRef}>
      <div className="celular-tela">
        <div className="celular-camera"></div>

        <div className="celular-status">
          <span>{relogio.hora}</span>

          <div>
            <i className="ri-signal-tower-line"></i>
            <i className="ri-wifi-line"></i>
            <i className="ri-battery-fill"></i>
          </div>
        </div>

        <header className="chat-header">
          <button onClick={fecharCelular}>
            <i className="ri-arrow-left-line"></i>
          </button>

          <div className="chat-avatar">
            <i className="ri-shield-keyhole-fill"></i>
          </div>

          <div className="chat-contato">
            <strong>
              GMOS
              <i className="ri-verified-badge-fill"></i>
            </strong>

            <span>{recebido ? "online" : "digitando..."}</span>
          </div>

          <i className="ri-phone-line"></i>
          <i className="ri-more-2-fill"></i>
        </header>

        <div className="chat-conversa">
          <span className="chat-data">Hoje</span>

          <div className="chat-aviso">
            <i className="ri-lock-fill"></i>
            Conversa de demonstração do GMOS.
          </div>

          {!recebido ? (
            <div className="chat-digitando">
              <span></span>
              <span></span>
              <span></span>
            </div>
          ) : (
            <div className="chat-mensagem" ref={mensagemRef}>
              <p>Olá, Giovani! 👋</p>

              <p>Seu código de verificação do GMOS é</p>

              <strong className="chat-codigo">{codigo}</strong>

              <p>Não compartilhe este código com ninguém.</p>

              <span className="chat-hora">{relogio.hora}</span>

              <button
                className="chat-preencher"
                onClick={() => {
                  preencherCodigo(codigo);
                  fecharCelular();
                }}
              >
                <i className="ri-file-copy-line"></i>
                Preencher código
              </button>
            </div>
          )}
        </div>

        <div className="chat-footer">
          <div className="chat-input">
            <i className="ri-emotion-happy-line"></i>
            <span>Mensagem</span>
            <i className="ri-attachment-2"></i>
            <i className="ri-camera-line"></i>
          </div>

          <div className="chat-microfone">
            <i className="ri-mic-fill"></i>
          </div>
        </div>

        <div className="celular-home"></div>
      </div>
    </div>
  );
}
