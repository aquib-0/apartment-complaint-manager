import { useState } from "react";
import { NavbarContext } from "./NavbarContext";

export function NavbarProvider({children}){
    const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(max-width: 768px)').matches;
  });
    return (
        <NavbarContext.Provider value={{isOpen, setIsOpen}}>
            {children}
        </NavbarContext.Provider>
    )
};