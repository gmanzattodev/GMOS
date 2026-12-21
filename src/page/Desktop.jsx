import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Terra from "../assets/images/Desktop/FundoDesktop.png";
import "../assets/css/Desktop.css";

export default function Desktop() {
  const fundoRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faixa",
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          duration: 1.5,
          ease: "expo.inOut",
          stagger: {
            each: 0.1,
            from: "start",
          },
        }
      );
    }, fundoRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="desktop">
      <div className="desktop-fundo" ref={fundoRef}>
        {Array.from({ length: 8 }, (_, index) => (
          <div className="faixa" key={index}>
            <img
              src={Terra}
              alt=""
              style={{
                left: `${-index * 100}%`,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}