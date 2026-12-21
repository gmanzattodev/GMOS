import { useState } from "react";
import "./App.css";
import Login from "./page/Login";
import Desktop from "./page/Desktop";

function App() {
  const [logado, setLogado] = useState(false);
  const [inputLogin, setInputLogin] = useState("");
  const [codigo, setCodigo] = useState(false)
  const [verificando, setVerificando] = useState(false)

  function MostrarLogin() {
    if (inputLogin === "GiovaniDev") {
      setVerificando(true)

      setInterval(() => {
        setCodigo(true)
      }, 2000);
    } else {
      setLogado(false);
    }
  }


  return <>{logado ? <Desktop /> : <Login setInputLogin={setInputLogin} inputLogin={inputLogin} MostrarLogin={MostrarLogin} verificando={verificando} codigo={codigo} setLogado={setLogado} />}</>;
}

export default App;
