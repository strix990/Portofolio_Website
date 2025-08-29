import { useState, useEffect } from "react";


export const BackgroundAnimation = () => {
    var gifUrl;
    useEffect(() => {
        const storedTheme = localStorage.getItem("theme")
        if(storedTheme=="dark"){
            gifUrl = "src/assets/pixel-neon-rain.gif";
        }
        else{
            gifUrl = "src/assets/artic.gif";
        }
        console.log("teste2")
        })
    return (
    <div
        className="relative w-full h-screen bg-no-repeat"
        style={{
        backgroundImage: `url(${gifUrl})`,
        backgroundSize: "100% 100%"
        }}
    >
    </div>
    );
};
