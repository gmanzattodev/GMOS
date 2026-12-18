import { useState } from "react"
import Perfil from "../assets/images/Login/perfil.jpeg";
import "../assets/css/Login.css";
import { useArraste } from "../hooks/useArraste";




export default function Login({ setInputLogin, inputLogin, MostrarLogin }){
    const [mostrarSenha, setMostrarSenha] = useState(false)
    const [mouseMove, setMouseMove] = useState(false)
    const [habilitado, setHabilitado] = useState(false)
    const arraste = useArraste()

    function olharSenha(){
        setMostrarSenha(anterior => !anterior)
    }

    if(inputLogin === "GiovaniDev"){
        setHabilitado(true)
    } 
    
    
    return (
        <>
            <section className="login">
                    <div className={mouseMove ? "card ativo" : "card"} onMouseEnter={() => setMouseMove(true)} onMouseLeave={() => setMouseMove(false)} ref={arraste.CardRef} onPointerDown={arraste.iniciarArraste} onPointerUp={arraste.soltarCard} onPointerMove={arraste.moverCard} onPointerCancel={arraste.soltarCard}>
                        <img src={Perfil} alt=""  />
                        <div className="input-box">
                            <i className="ri-lock-line"></i>
                            <input type={mostrarSenha ? "text" : "password"}  placeholder="Digite a senha..." onChange={(e) => setInputLogin(e.target.value)} value={inputLogin}/>
                            <i className={mostrarSenha ? "ri-eye-line" : "ri-eye-close-line"} onClick={olharSenha}></i>
                        </div>
                        <button onClick={MostrarLogin} className={inputLogin ? "button ativo" : "button"}>{inputLogin ? "Entrar" : "Entrar"}</button>
                    </div>
            </section>
        
        </>
    )
}