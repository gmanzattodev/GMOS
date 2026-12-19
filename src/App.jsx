import { useState } from "react";
import "./App.css";
import Login from "./page/Login";
import Desktop from "./page/Desktop";

function App() {
  const [logado, setLogado] = useState(false);
  const [inputLogin, setInputLogin] = useState("");

  function MostrarLogin() {
    if (inputLogin === "GiovaniDev") {
      setLogado(true);

    } else {
      setLogado(false);
    }
  }


  return <>{logado ? <Desktop /> : <Login setInputLogin={setInputLogin} inputLogin={inputLogin} MostrarLogin ={MostrarLogin} />}</>;
}

export default App;
