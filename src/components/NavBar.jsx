import {cn} from "@/lib/utils";
import { useEffect,useState } from "react";
import {X, Menu} from "lucide-react"

const navItems =[
    {name: "Home", href: "#hero"},
    {name: "About", href: "#about"},
    {name: "Skills", href: "#skills"},
    {name: "Project", href: "#projects"},
    {name: "Contact", href: "#contact"},
];

export const NavBar = () =>{
    const  [isScrolled, setIsScrolled] = useState(false)
    const  [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(windows.screenY > 10)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, []);
    return <nav className = {cn("fixed w-full z-50 transition-all duration-300 flex ",
        isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
    )}
    >
       <div className="flex items-center justify-between">
            <a className="font-bold text-primary flex">
                <span className="text-glow text-4xl relative left-[50px]">
                    Cool Logo
                </span>                
            </a>
        </div>
         {/* desktop nav */}

        <div className="hidden md:flex space-x-8 relative left-[900px] top-[10px] text-2xl ">
            {navItems.map((item, key) => (
                <a key={key}href={item.href} className="text-foreground/80 hover:text-primary transition-colors duration-200">{item.name}</a>
            ))}
        </div>

        {/* mobile nav */}
        
        <button onClick={() => setIsMenuOpen((prev) => !prev)} 
            className="md:hidden p-2 text-foreground z-50 relative left-[150px]"
            arua-label={isMenuOpen ? "CloseMenu" : "Open Menu"}
            >
            {isMenuOpen ? <X size ={24}/>: <Menu size ={24}/>}</button>

        <div className={cn("fixed inset-0 bg-background/95 backdroup-blur md z-40 flex flex-col items-center justify-center",
            isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}>

            <div className="flex flex-col space-y-8 text-xl">
                {navItems.map((item, key) => (
                    <a key={key}href={item.href} className="text-foreground/80 hover:text-primary transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>
                        {item.name}</a>
                ))}
            </div>
        </div>
    </nav>
}