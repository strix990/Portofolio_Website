import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import raingif from "@/assets/pixel-neon-rain.gif";
import desertgif from "@/assets/desert.gif";
import articgif from  "@/assets/artic.gif"

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [gifUrl, setGifUrl] = useState(desertgif);

  // Load saved theme on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      setGifUrl(raingif);
      document.documentElement.classList.add("dark");
    } else {
      setIsDarkMode(false);
      setGifUrl(desertgif);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      setGifUrl(articgif);
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    }else {
      document.documentElement.classList.add("dark");
      setGifUrl(raingif);
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden absolute inset-0">
      <div
        className="fixed inset-0 bg-cover bg-center -z-0 transition-opacity duration-700 bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${gifUrl})`,
        }}
      />
      <div className={cn("fixed inset-0", isDarkMode ? "bg-black/40" : "bg-white/40" )} />
      <button
        onClick={toggleTheme}
        className={cn(
          "fixed max-sm:hidden top-5 right-5 z-60"
        )}
      >
        {isDarkMode ? <Moon /> : <Sun />}
      </button>
    </div>
  );
};
