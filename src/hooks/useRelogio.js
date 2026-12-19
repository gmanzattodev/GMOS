import { useEffect, useState } from "react";

export function useRelogio() {
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setAgora(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  const hora = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  

  return {
    hora,
  };
}
