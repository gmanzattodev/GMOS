import { useRef, useState } from "react";
import gsap from "gsap";

export function useArraste() {
  const [segurar, setSegurar] = useState(false);
  const posicaoInicialRef = useRef({ x: 0, y: 0 });
  const CardRef = useRef(null);

  function iniciarArraste(e) {
    if (e.target.closest("input, button, i")) return;
    setSegurar(true);
    e.currentTarget.setPointerCapture(e.pointerId);

    posicaoInicialRef.current = {
      x: e.clientX,
      y: e.clientY,
    };
  }
  function moverCard(e) {
    if (!segurar) return;

    const x = e.clientX - posicaoInicialRef.current.x;
    const y = e.clientY - posicaoInicialRef.current.y;

    const tl = gsap.timeline()
    tl.to(CardRef.current, {
      x: x,
      y: y,
      duration: 0.5,
      ease: "power2.out",
      scale: 1.15,
      overwrite: "auto",
    });
  }
  function soltarCard() {
    setSegurar(false);

    gsap.to(CardRef.current, {
      x: 0,
      y: 0,
      duration: 1.8,
      scale: 1,
      overwrite: "auto",
      ease: "elastic.out(0.5, 0.15)",
    });
  }

  return {
    CardRef,
    segurar,
    iniciarArraste,
    moverCard,
    soltarCard,
  };
}
