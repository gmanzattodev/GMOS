import gsap from "gsap";
import { useRef } from "react";

export function useMagnetic(){
    const buttonRef = useRef(null)

    function moverMagnetic(e){
        const rect = buttonRef.current.getBoundingClientRect()
        const x = e.clientX - (rect.left + rect.width / 2)
        const y = e.clientY - (rect.top + rect.width / 2)

        gsap.to(buttonRef.current, {
            x: x * 0.8,
            y: y * 0.8,
            duration: 0.3,
            ease: "power3.out",
            overwrite: "auto"
        })
    }

    function resetMagnetic() {
        gsap.to(buttonRef.current, {
            x: 0,
            y: 0,
            ease: "elastic.out(1, 0.3)",
            duration: 1
        })
    }

    return {
        moverMagnetic,
        resetMagnetic,
        buttonRef
    }
    
}