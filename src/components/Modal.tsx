import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useModalContext } from "../context/useModalContext";

interface Props{
    children: ReactNode;
}

export default function Modal ({children}: Props){

    const eventListener = "keydown"
    const { state, setState } = useModalContext(); 
    const modalRef = useRef<HTMLDivElement>(null);
    const closeModal = () => {setState(false)}

    const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) =>{
        e.stopPropagation();
    }

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if(event.key === 'Escape')
                setState(false)
        }
        if(state)
          document.addEventListener(eventListener, handleEsc)
        return () => {
            document.removeEventListener(eventListener, handleEsc)
        }
    }, [state, setState]);
    const modalRoot = document.getElementById('modal')
    if(!state || !modalRoot){
        return null
    }

    return createPortal(
        <div className="overlay" onClick={closeModal}>
            <div className="modal" onClick={handleContentClick} ref={modalRef}>
                {children}
                <button className="close-button" onClick={closeModal}>Cerrar</button>
            </div>
        </div>
    , modalRoot)
}