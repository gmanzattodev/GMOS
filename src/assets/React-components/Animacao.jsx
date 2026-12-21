import { useEffect, useRef } from "react";
import gsap from "gsap";
import Imagem from "../images/Desktop/FundoDesktop.png";

export function Animacao() {
  const containerRef = useRef(null);

  useEffect(() => {
    const animacao = gsap.to(containerRef.current.children, {
      yPercent: -100,
      duration: 1.5,
      ease: "power4.inOut",
      stagger: {
        each: 0.12,
        from: "start",
      },
    });

    return () => animacao.revert();
  }, []);

  return (
    <div className="imagem-container" ref={containerRef}>
      {Array.from({ length: 8 }, (_, index) => (
        <img
          key={index}
          src={Imagem}
          alt=""
          style={{
            clipPath: `inset(0 ${100 - (index + 1) * 12.5}% 0 ${index * 12.5}%)`,
          }}
        />
      ))}
    </div>
  );
}