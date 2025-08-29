import { ThemeToggle } from "../components/ThemeToggle";
import { BackgroundAnimation } from "../components/BackGroundAnimation";
import { NavBar } from "../components/NavBar";
import {Logo} from "../components/Logo";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";

export const Home = () => {
    return <div className="min-h-screen text-foreground overflow-x-hidden bg-fixed">
        {/* Theme toggle */} 
            <ThemeToggle/>
        {/* NavBar */}
            <NavBar/>
        {/* Main Content */}
            <HeroSection/>
            <AboutSection/>
        {/* Footer */}

    </div>;
}