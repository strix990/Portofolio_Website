import { ArrowDown } from "lucide-react"

export const HeroSection = () => {
    return <section 
    id = "hero"
    className = "relative min-h-screen flex flex-col items-center justify-center px-4"
    >
    <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                <span >TEST 1</span>
                <span className="text-primary"> VROOM VROOM MOTHERFUCKERS</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto">
               "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eget ligula eu lectus 
               lobortis condimentum. Aliquam nonummy auctor massa. Pellentesque habitant morbi tristique 
               senectus et netus et malesuada fames ac turpis egestas. Nulla at risus. Quisque purus magna, 
               auctor et, sagittis ac, posuere eu, lectus. Nam mattis, felis ut adipiscing 
            </p>
            <div>
                <a href="#projects" className="work-button">
                    View My work
                </a>
            </div>
        </div>
    </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-cok items-center animate-bounce">
            <span className="text-sm text-muted-foreground">
                SCROLL BITCH
            </span>
            <ArrowDown className="h-5 w-5 text-primary"></ArrowDown>
        </div>
    </section>
}