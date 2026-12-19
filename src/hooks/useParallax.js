import { useState } from "react";

export function useParallax(){
    const [movimento, setMovimento] = useState({ x: 0, y: 0 })

    function Parallax(e){
        setMovimento({
            x: (e.clientX - window.innerWidth / 2) / 30,
            y: (e.clientY - window.innerHeight / 2) / 30
        })
    }

    return {
        movimento, Parallax
    }
}